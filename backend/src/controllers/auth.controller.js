// controllers/auth.controller.js
// Handles all /api/auth endpoints with sequential two-tier verification:
// Step 1: Code to account's own email.
// Step 2: Code to master security email (5@ if account is 4@; 4@ for all other accounts).
// Session cookies are strictly session-only (no maxAge), terminating on browser exit.

import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'
import { sendAdminLoginOtp } from '../lib/email.js'

// Generated once at module load at cost 12 (same cost as real admin passwords)
// so a missing email runs the full bcrypt compare and takes the same time as a wrong password.
const DUMMY_HASH = bcrypt.hashSync(crypto.randomBytes(32).toString('hex'), 12)

// In-memory store for active two-tier challenges (expires in 10 minutes)
const pendingChallenges = new Map()

// Clean up expired challenges every 5 minutes
setInterval(() => {
  const now = Date.now()
  for (const [token, data] of pendingChallenges.entries()) {
    if (now > data.expiresAt) {
      pendingChallenges.delete(token)
    }
  }
}, 5 * 60 * 1000).unref()

/**
 * Returns the secondary master authorization recipient based on the login account:
 * - If logging into rimalpawan4@gmail.com -> secondary code is sent to rimalpawan5@gmail.com
 * - If logging into any other account (e.g. 5@, bbaeasynotess@) -> secondary code is sent to rimalpawan4@gmail.com
 */
function getSecondaryAlertEmail(accountEmail) {
  const normalized = (accountEmail || '').trim().toLowerCase()
  if (normalized === 'rimalpawan4@gmail.com') {
    return 'rimalpawan5@gmail.com'
  }
  return 'rimalpawan4@gmail.com'
}

/**
 * Session cookie options:
 * By deliberately omitting maxAge and expires, the cookie becomes a true SESSION COOKIE.
 * When the administrator exits or closes their browser/tab session, the cookie is deleted.
 */
function buildSessionCookieOptions() {
  const isProduction = process.env.NODE_ENV === 'production'
  const sameSite = process.env.COOKIE_SAMESITE || 'lax'

  return {
    httpOnly: true,
    path: '/',
    sameSite,
    // Always set Secure in production or whenever SameSite is "none"
    secure: isProduction || sameSite === 'none',
  }
}

// POST /api/auth/login
// Step 0 of Authentication: Verifies ID/password credentials and dispatches Step 1 code
export async function login(req, res, next) {
  try {
    const { email, password } = req.body // already validated and lowercased by schema

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, name: true, email: true, role: true, passwordHash: true, tokenVersion: true },
    })

    // Always run compare to avoid timing attacks that reveal email existence
    const hashToCheck = user?.passwordHash ?? DUMMY_HASH
    const matches = await bcrypt.compare(password, hashToCheck)

    if (!matches || !user) {
      const err = new Error('Invalid email or password')
      err.status = 401
      return next(err)
    }

    if (user.role !== 'admin') {
      const err = new Error('Access denied. Administrator privileges required.')
      err.status = 403
      return next(err)
    }

    // Credentials verified! Generate cryptographically random 6-digit Step 1 code
    const code1 = String(crypto.randomInt(100000, 1000000))
    const challengeToken = crypto.randomBytes(32).toString('hex')
    const expiresAt = Date.now() + 10 * 60 * 1000 // 10 minutes

    const primaryEmail = user.email
    const secondaryEmail = getSecondaryAlertEmail(user.email)

    pendingChallenges.set(challengeToken, {
      userId: user.id,
      userEmail: user.email,
      primaryEmail,
      secondaryEmail,
      step: 1, // Currently waiting for Step 1 code
      code1,
      code2: null,
      expiresAt,
      attempts: 0,
    })

    // Dispatch Step 1 code to the account's connected email
    try {
      await sendAdminLoginOtp({
        recipientEmail: primaryEmail,
        accountEmail: user.email,
        code: code1,
        step: 1,
        ip: req.ip || req.socket.remoteAddress,
        userAgent: req.headers['user-agent'] || 'Unknown Browser',
      })
    } catch (emailErr) {
      console.error('Failed to dispatch Step 1 2FA email:', emailErr)
      const err = new Error('Could not send verification code email. Please check SMTP configuration.')
      err.status = 503
      return next(err)
    }

    await recordAudit(req, {
      action: 'login_step1_dispatched',
      entity: 'auth',
      entityId: user.id,
      summary: `Admin Step 1 verification code sent to ${primaryEmail}`,
    })

    return res.status(200).json({
      data: {
        requires2FA: true,
        step: 1,
        totalSteps: 2,
        challengeToken,
        targetEmail: primaryEmail,
        message: `Step 1 of 2: A 6-digit verification code has been dispatched to ${primaryEmail}.`,
      },
    })
  } catch (err) {
    next(err)
  }
}

// POST /api/auth/verify-2fa
// Sequential Two-Tier Verification:
// - If at Step 1: validates code1, generates code2, sends to secondary email, moves to Step 2.
// - If at Step 2: validates code2, completes sign-in, issues session cookie.
export async function verify2fa(req, res, next) {
  try {
    const { challengeToken, code } = req.body

    const challenge = pendingChallenges.get(challengeToken)
    if (!challenge) {
      const err = new Error('Verification session has expired. Please sign in again.')
      err.status = 401
      return next(err)
    }

    if (Date.now() > challenge.expiresAt) {
      pendingChallenges.delete(challengeToken)
      const err = new Error('Verification code has expired. Please sign in again.')
      err.status = 401
      return next(err)
    }

    // =========================================================================
    // STEP 1 VERIFICATION
    // =========================================================================
    if (challenge.step === 1) {
      if (challenge.code1 !== code.trim()) {
        challenge.attempts += 1
        if (challenge.attempts >= 5) {
          pendingChallenges.delete(challengeToken)
          const err = new Error('Too many invalid attempts. Verification session terminated.')
          err.status = 401
          return next(err)
        }
        const err = new Error('Invalid Step 1 verification code. Please check your email.')
        err.status = 401
        return next(err)
      }

      // Step 1 verified! Generate Step 2 code and dispatch to secondary master email
      const code2 = String(crypto.randomInt(100000, 1000000))
      challenge.step = 2
      challenge.code2 = code2
      challenge.attempts = 0
      challenge.expiresAt = Date.now() + 10 * 60 * 1000 // fresh 10 minutes for step 2

      try {
        await sendAdminLoginOtp({
          recipientEmail: challenge.secondaryEmail,
          accountEmail: challenge.userEmail,
          code: code2,
          step: 2,
          ip: req.ip || req.socket.remoteAddress,
          userAgent: req.headers['user-agent'] || 'Unknown Browser',
        })
      } catch (emailErr) {
        console.error('Failed to dispatch Step 2 authorization email:', emailErr)
        const err = new Error('Could not send Step 2 authorization code. Please try again.')
        err.status = 503
        return next(err)
      }

      await recordAudit(req, {
        action: 'login_step1_approved_step2_dispatched',
        entity: 'auth',
        entityId: challenge.userId,
        summary: `Admin Step 1 approved; Step 2 master code sent to ${challenge.secondaryEmail}`,
      })

      return res.status(200).json({
        data: {
          requires2FA: true,
          step: 2,
          totalSteps: 2,
          challengeToken,
          targetEmail: challenge.secondaryEmail,
          message: `Step 1 verified! Step 2 of 2: Master authorization code dispatched to ${challenge.secondaryEmail}.`,
        },
      })
    }

    // =========================================================================
    // STEP 2 VERIFICATION (MASTER AUTHORIZATION)
    // =========================================================================
    if (challenge.step === 2) {
      if (challenge.code2 !== code.trim()) {
        challenge.attempts += 1
        if (challenge.attempts >= 5) {
          pendingChallenges.delete(challengeToken)
          const err = new Error('Too many invalid attempts. Verification session terminated.')
          err.status = 401
          return next(err)
        }
        const err = new Error('Invalid master authorization code. Please check your inbox.')
        err.status = 401
        return next(err)
      }

      // Both Step 1 and Step 2 verified! Clear the challenge
      pendingChallenges.delete(challengeToken)

      const user = await prisma.user.findUnique({
        where: { id: challenge.userId },
        select: { id: true, name: true, email: true, role: true, tokenVersion: true },
      })

      if (!user || user.role !== 'admin') {
        const err = new Error('Authentication required')
        err.status = 401
        return next(err)
      }

      const expiresIn = process.env.JWT_EXPIRES_IN ?? '8h'
      const token = jwt.sign(
        { id: user.id, role: user.role, tokenVersion: user.tokenVersion },
        process.env.JWT_SECRET,
        { expiresIn },
      )

      // Set strictly as a session cookie (omitting maxAge)
      res.cookie('token', token, buildSessionCookieOptions())

      await recordAudit(req, {
        action: 'login',
        entity: 'auth',
        entityId: user.id,
        summary: 'Admin two-tier verification completed successfully',
      })

      return res.status(200).json({
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      })
    }

    const err = new Error('Invalid verification state.')
    err.status = 400
    return next(err)
  } catch (err) {
    next(err)
  }
}

// POST /api/auth/resend-2fa
// Resends a fresh 6-digit code for the current active step (Step 1 or Step 2)
export async function resend2fa(req, res, next) {
  try {
    const { challengeToken } = req.body

    const challenge = pendingChallenges.get(challengeToken)
    if (!challenge) {
      const err = new Error('Verification session expired. Please sign in again.')
      err.status = 401
      return next(err)
    }

    const newCode = String(crypto.randomInt(100000, 1000000))
    challenge.expiresAt = Date.now() + 10 * 60 * 1000 // Reset 10 minutes
    challenge.attempts = 0

    if (challenge.step === 1) {
      challenge.code1 = newCode
      await sendAdminLoginOtp({
        recipientEmail: challenge.primaryEmail,
        accountEmail: challenge.userEmail,
        code: newCode,
        step: 1,
        ip: req.ip || req.socket.remoteAddress,
        userAgent: req.headers['user-agent'] || 'Unknown Browser',
      })

      return res.status(200).json({
        data: {
          step: 1,
          targetEmail: challenge.primaryEmail,
          message: `A fresh Step 1 verification code has been dispatched to ${challenge.primaryEmail}.`,
        },
      })
    }

    if (challenge.step === 2) {
      challenge.code2 = newCode
      await sendAdminLoginOtp({
        recipientEmail: challenge.secondaryEmail,
        accountEmail: challenge.userEmail,
        code: newCode,
        step: 2,
        ip: req.ip || req.socket.remoteAddress,
        userAgent: req.headers['user-agent'] || 'Unknown Browser',
      })

      return res.status(200).json({
        data: {
          step: 2,
          targetEmail: challenge.secondaryEmail,
          message: `A fresh Step 2 master authorization code has been dispatched to ${challenge.secondaryEmail}.`,
        },
      })
    }

    const err = new Error('Invalid verification step.')
    err.status = 400
    return next(err)
  } catch (err) {
    next(err)
  }
}

// POST /api/auth/logout
export function logout(_req, res) {
  const sameSite = process.env.COOKIE_SAMESITE || 'lax'
  res.clearCookie('token', {
    httpOnly: true,
    path: '/',
    sameSite,
    secure: process.env.NODE_ENV === 'production' || sameSite === 'none',
  })
  return res.status(200).json({ data: { message: 'Logged out' } })
}

// GET /api/auth/me
// requireAdmin middleware must run before this — req.user is already set.
export function me(req, res) {
  return res.status(200).json({ data: req.user })
}
