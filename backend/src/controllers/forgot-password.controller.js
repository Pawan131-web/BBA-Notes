// controllers/forgot-password.controller.js
// Two-tier password reset flow:
// Step 0: Verify email exists → send Step 1 code to that account's email + alert to secondary email (no code yet)
// Step 1: Verify Step 1 code → then send Step 2 code to secondary email
// Step 2: Verify Step 2 code → allow password change

import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'
import { sendPasswordResetOtp, sendPasswordResetAlert } from '../lib/email.js'

// In-memory store for active reset challenges (expires in 15 minutes)
const pendingResets = new Map()

// Clean up expired challenges every 5 minutes
setInterval(() => {
  const now = Date.now()
  for (const [token, data] of pendingResets.entries()) {
    if (now > data.expiresAt) {
      pendingResets.delete(token)
    }
  }
}, 5 * 60 * 1000).unref()

/**
 * Returns the secondary master email based on the account email:
 * - rimalpawan4@gmail.com → rimalpawan5@gmail.com
 * - any other account     → rimalpawan4@gmail.com
 */
function getSecondaryEmail(accountEmail) {
  const normalized = (accountEmail || '').trim().toLowerCase()
  if (normalized === 'rimalpawan4@gmail.com') {
    return 'rimalpawan5@gmail.com'
  }
  return 'rimalpawan4@gmail.com'
}

// POST /api/auth/forgot-password
// Step 0: Verify the email exists as an admin, send Step 1 code to that email,
//         send an alert (no code) to the secondary email.
export async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body

    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
      select: { id: true, name: true, email: true, role: true },
    })

    // Always respond the same way to avoid leaking whether the email exists
    if (!user || user.role !== 'admin') {
      // Fake delay to match bcrypt timing (security: don't reveal email existence)
      await new Promise((r) => setTimeout(r, 400 + Math.random() * 200))
      return res.status(200).json({
        data: {
          step: 1,
          message: 'If that email belongs to an admin account, a verification code has been sent.',
        },
      })
    }

    const primaryEmail = user.email
    const secondaryEmail = getSecondaryEmail(user.email)

    const code1 = String(crypto.randomInt(100000, 1000000))
    const resetToken = crypto.randomBytes(32).toString('hex')
    const expiresAt = Date.now() + 15 * 60 * 1000 // 15 minutes

    pendingResets.set(resetToken, {
      userId: user.id,
      userEmail: user.email,
      primaryEmail,
      secondaryEmail,
      step: 1,
      code1,
      code2: null,
      expiresAt,
      attempts: 0,
    })

    const ip = req.ip || req.socket?.remoteAddress || 'Unknown'
    const userAgent = req.headers['user-agent'] || 'Unknown Browser'

    // Send Step 1 code to the account's own email
    try {
      await sendPasswordResetOtp({
        recipientEmail: primaryEmail,
        accountEmail: user.email,
        code: code1,
        step: 1,
        ip,
        userAgent,
      })
    } catch (emailErr) {
      console.error('Failed to dispatch password reset Step 1 email:', emailErr)
      const err = new Error('Could not send verification code. Please check SMTP configuration.')
      err.status = 503
      return next(err)
    }

    // Send alert (no code) to the secondary email
    try {
      await sendPasswordResetAlert({
        alertEmail: secondaryEmail,
        accountEmail: user.email,
        ip,
        userAgent,
      })
    } catch (alertErr) {
      // Non-fatal — don't block the flow if alert fails
      console.error('Failed to dispatch password reset alert email:', alertErr)
    }

    await recordAudit(req, {
      action: 'password_reset_step1_dispatched',
      entity: 'auth',
      entityId: user.id,
      summary: `Password reset Step 1 code sent to ${primaryEmail}; alert sent to ${secondaryEmail}`,
    })

    return res.status(200).json({
      data: {
        resetToken,
        step: 1,
        targetEmail: primaryEmail,
        message: `Step 1 of 2: A 6-digit verification code has been sent to ${primaryEmail}.`,
      },
    })
  } catch (err) {
    next(err)
  }
}

// POST /api/auth/reset-verify-step1
// Verify Step 1 code → dispatch Step 2 code to secondary email
export async function resetVerifyStep1(req, res, next) {
  try {
    const { resetToken, code } = req.body

    const challenge = pendingResets.get(resetToken)
    if (!challenge) {
      const err = new Error('Reset session has expired. Please start over.')
      err.status = 401
      return next(err)
    }

    if (Date.now() > challenge.expiresAt) {
      pendingResets.delete(resetToken)
      const err = new Error('Verification code has expired. Please start over.')
      err.status = 401
      return next(err)
    }

    if (challenge.step !== 1) {
      const err = new Error('Invalid reset state. Please start over.')
      err.status = 400
      return next(err)
    }

    if (challenge.code1 !== code.trim()) {
      challenge.attempts += 1
      if (challenge.attempts >= 5) {
        pendingResets.delete(resetToken)
        const err = new Error('Too many invalid attempts. Reset session terminated. Please start over.')
        err.status = 401
        return next(err)
      }
      const err = new Error('Invalid Step 1 code. Please check your email.')
      err.status = 401
      return next(err)
    }

    // Step 1 verified — generate Step 2 code and send to secondary email
    const code2 = String(crypto.randomInt(100000, 1000000))
    challenge.step = 2
    challenge.code2 = code2
    challenge.attempts = 0
    challenge.expiresAt = Date.now() + 15 * 60 * 1000 // fresh 15 min for step 2

    const ip = req.ip || req.socket?.remoteAddress || 'Unknown'
    const userAgent = req.headers['user-agent'] || 'Unknown Browser'

    try {
      await sendPasswordResetOtp({
        recipientEmail: challenge.secondaryEmail,
        accountEmail: challenge.userEmail,
        code: code2,
        step: 2,
        ip,
        userAgent,
      })
    } catch (emailErr) {
      console.error('Failed to dispatch password reset Step 2 email:', emailErr)
      const err = new Error('Could not send Step 2 authorization code. Please try again.')
      err.status = 503
      return next(err)
    }

    await recordAudit(req, {
      action: 'password_reset_step1_approved_step2_dispatched',
      entity: 'auth',
      entityId: challenge.userId,
      summary: `Password reset Step 1 approved; Step 2 master code sent to ${challenge.secondaryEmail}`,
    })

    return res.status(200).json({
      data: {
        resetToken,
        step: 2,
        targetEmail: challenge.secondaryEmail,
        message: `Step 1 verified! Step 2 of 2: Master authorization code sent to ${challenge.secondaryEmail}.`,
      },
    })
  } catch (err) {
    next(err)
  }
}

// POST /api/auth/reset-verify-step2
// Verify Step 2 code → allow password change (returns a one-time reset key)
export async function resetVerifyStep2(req, res, next) {
  try {
    const { resetToken, code } = req.body

    const challenge = pendingResets.get(resetToken)
    if (!challenge) {
      const err = new Error('Reset session has expired. Please start over.')
      err.status = 401
      return next(err)
    }

    if (Date.now() > challenge.expiresAt) {
      pendingResets.delete(resetToken)
      const err = new Error('Verification code has expired. Please start over.')
      err.status = 401
      return next(err)
    }

    if (challenge.step !== 2) {
      const err = new Error('Invalid reset state. Please start over.')
      err.status = 400
      return next(err)
    }

    if (challenge.code2 !== code.trim()) {
      challenge.attempts += 1
      if (challenge.attempts >= 5) {
        pendingResets.delete(resetToken)
        const err = new Error('Too many invalid attempts. Reset session terminated. Please start over.')
        err.status = 401
        return next(err)
      }
      const err = new Error('Invalid Step 2 master code. Please check your inbox.')
      err.status = 401
      return next(err)
    }

    // Both steps verified! Move to password entry stage
    // Generate a one-time key for the final password change — same resetToken, now marked step: 3
    challenge.step = 3
    challenge.expiresAt = Date.now() + 10 * 60 * 1000 // 10 min to set new password

    await recordAudit(req, {
      action: 'password_reset_step2_approved',
      entity: 'auth',
      entityId: challenge.userId,
      summary: 'Password reset two-tier verification completed; awaiting new password submission',
    })

    return res.status(200).json({
      data: {
        resetToken,
        step: 3,
        message: 'Both steps verified. You may now set your new password.',
      },
    })
  } catch (err) {
    next(err)
  }
}

// POST /api/auth/reset-password
// Final step: set the new password (requires step 3 token)
export async function resetPassword(req, res, next) {
  try {
    const { resetToken, newPassword } = req.body

    const challenge = pendingResets.get(resetToken)
    if (!challenge || challenge.step !== 3) {
      const err = new Error('Invalid or expired reset session. Please start over.')
      err.status = 401
      return next(err)
    }

    if (Date.now() > challenge.expiresAt) {
      pendingResets.delete(resetToken)
      const err = new Error('Reset session expired. Please start over.')
      err.status = 401
      return next(err)
    }

    // Hash and save the new password
    const hash = await bcrypt.hash(newPassword, 12)
    await prisma.user.update({
      where: { id: challenge.userId },
      data: {
        passwordHash: hash,
        tokenVersion: { increment: 1 }, // invalidates all existing sessions
      },
    })

    // Consume the token
    pendingResets.delete(resetToken)

    await recordAudit(req, {
      action: 'password_reset_completed',
      entity: 'auth',
      entityId: challenge.userId,
      summary: `Password successfully reset for ${challenge.userEmail}`,
    })

    return res.status(200).json({
      data: { message: 'Password reset successfully. You can now sign in with your new password.' },
    })
  } catch (err) {
    next(err)
  }
}

// POST /api/auth/reset-resend
// Resend the current active step code
export async function resetResend(req, res, next) {
  try {
    const { resetToken } = req.body

    const challenge = pendingResets.get(resetToken)
    if (!challenge || challenge.step > 2) {
      const err = new Error('Reset session expired or already completed. Please start over.')
      err.status = 401
      return next(err)
    }

    if (Date.now() > challenge.expiresAt) {
      pendingResets.delete(resetToken)
      const err = new Error('Reset session expired. Please start over.')
      err.status = 401
      return next(err)
    }

    const newCode = String(crypto.randomInt(100000, 1000000))
    challenge.expiresAt = Date.now() + 15 * 60 * 1000
    challenge.attempts = 0

    const ip = req.ip || req.socket?.remoteAddress || 'Unknown'
    const userAgent = req.headers['user-agent'] || 'Unknown Browser'

    if (challenge.step === 1) {
      challenge.code1 = newCode
      await sendPasswordResetOtp({
        recipientEmail: challenge.primaryEmail,
        accountEmail: challenge.userEmail,
        code: newCode,
        step: 1,
        ip,
        userAgent,
      })
      return res.status(200).json({
        data: {
          step: 1,
          targetEmail: challenge.primaryEmail,
          message: `A fresh Step 1 code has been sent to ${challenge.primaryEmail}.`,
        },
      })
    }

    if (challenge.step === 2) {
      challenge.code2 = newCode
      await sendPasswordResetOtp({
        recipientEmail: challenge.secondaryEmail,
        accountEmail: challenge.userEmail,
        code: newCode,
        step: 2,
        ip,
        userAgent,
      })
      return res.status(200).json({
        data: {
          step: 2,
          targetEmail: challenge.secondaryEmail,
          message: `A fresh Step 2 master code has been sent to ${challenge.secondaryEmail}.`,
        },
      })
    }

    const err = new Error('Invalid reset step.')
    err.status = 400
    return next(err)
  } catch (err) {
    next(err)
  }
}
