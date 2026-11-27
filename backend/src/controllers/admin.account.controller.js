// controllers/admin.account.controller.js
// Handles POST /api/admin/account/password and POST /api/admin/account/logout-all.

import bcrypt from 'bcryptjs'
import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'

function clearAuthCookie(res) {
  const sameSite = process.env.COOKIE_SAMESITE || 'lax'
  res.clearCookie('token', {
    httpOnly: true,
    path: '/',
    sameSite,
    secure: process.env.NODE_ENV === 'production' || sameSite === 'none',
  })
}

// POST /api/admin/account/password
export async function updatePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, passwordHash: true, tokenVersion: true },
    })

    if (!user) {
      const err = new Error('Authentication required')
      err.status = 401
      return next(err)
    }

    // Verify current password with bcryptjs
    const matches = await bcrypt.compare(currentPassword, user.passwordHash)
    if (!matches) {
      return res.status(401).json({ error: 'Invalid current password' })
    }

    // New password must differ from current password
    const isSamePassword = await bcrypt.compare(newPassword, user.passwordHash)
    if (isSamePassword) {
      return res.status(400).json({ error: 'newPassword must differ from currentPassword' })
    }

    // Hash new password at cost 12
    const newHash = await bcrypt.hash(newPassword, 12)

    // Increment tokenVersion in database
    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash: newHash,
        tokenVersion: { increment: 1 },
      },
    })

    // Clear the auth cookie
    clearAuthCookie(res)

    await recordAudit(req, {
      action: 'password_change',
      entity: 'account',
      entityId: user.id,
      summary: 'Updated admin password',
    })

    return res.status(200).json({ data: { message: 'Password updated successfully' } })
  } catch (err) {
    next(err)
  }
}

// POST /api/admin/account/logout-all
export async function logoutAll(req, res, next) {
  try {
    // Increment tokenVersion in database to invalidate all active tokens
    await prisma.user.update({
      where: { id: req.user.id },
      data: {
        tokenVersion: { increment: 1 },
      },
    })

    // Clear the auth cookie
    clearAuthCookie(res)

    await recordAudit(req, {
      action: 'logout_all',
      entity: 'account',
      entityId: req.user.id,
      summary: 'Logged out all admin sessions',
    })

    return res.status(200).json({ data: { message: 'Logged out from all sessions' } })
  } catch (err) {
    next(err)
  }
}
