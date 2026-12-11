// middleware/requireAdmin.js
// Verifies the httpOnly "token" cookie, loads the user from the database on
// every request (so revoked or demoted users lose access immediately), and
// requires the user to have role "admin".
//
// 401 — missing/invalid/expired token
// 403 — authenticated but not admin

import jwt from 'jsonwebtoken'
import prisma from '../lib/prisma.js'

export async function requireAdmin(req, _res, next) {
  try {
    const token = req.cookies?.token

    if (!token) {
      const err = new Error('Authentication required')
      err.status = 401
      return next(err)
    }

    let payload
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET)
    } catch {
      const err = new Error('Invalid or expired token')
      err.status = 401
      return next(err)
    }

    if (!payload || !Number.isSafeInteger(payload.id) || payload.id < 1) {
      const err = new Error('Invalid or expired token')
      err.status = 401
      return next(err)
    }

    // Load user fresh from DB every request — catches deletions and demotions
    const user = await prisma.user.findUnique({
      where: { id: payload.id },
      select: { id: true, name: true, email: true, role: true, tokenVersion: true },
    })

    if (!user) {
      const err = new Error('Invalid or expired token')
      err.status = 401
      return next(err)
    }

    // Require tokenVersion in JWT payload and ensure it matches the database
    if (typeof payload.tokenVersion !== 'number' || payload.tokenVersion !== user.tokenVersion) {
      const err = new Error('Invalid or expired token')
      err.status = 401
      return next(err)
    }

    if (user.role !== 'admin') {
      const err = new Error('Forbidden')
      err.status = 403
      return next(err)
    }

    req.user = user
    next()
  } catch (err) {
    next(err)
  }
}
