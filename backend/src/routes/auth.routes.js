// routes/auth.routes.js
// URL bindings for /api/auth — email-only login, 2FA verification, logout, and me.

import { Router } from 'express'
import { validate, validateQuery } from '../middleware/validate.js'
import {
  loginSchema,
  verify2faSchema,
  resend2faSchema,
  emptyBodySchema,
} from '../middleware/schemas/auth.schema.js'
import { emptyStrictQuerySchema } from '../middleware/schemas/admin.common.schema.js'
import { loginLimiter } from '../middleware/loginLimiter.js'
import { requireAdmin } from '../middleware/requireAdmin.js'
import { checkOrigin } from '../middleware/checkOrigin.js'
import { login, verify2fa, resend2fa, logout, me } from '../controllers/auth.controller.js'

const router = Router()

// Apply origin check to all state-modifying verbs on this router
router.use(checkOrigin)

// POST /api/auth/login (verifies admin email exists and sends Step 1 2FA code)
router.post(
  '/login',
  loginLimiter,
  validateQuery(emptyStrictQuerySchema),
  validate(loginSchema),
  login,
)

// POST /api/auth/verify-2fa (verifies 6-digit OTP code and creates session)
router.post(
  '/verify-2fa',
  loginLimiter,
  validateQuery(emptyStrictQuerySchema),
  validate(verify2faSchema),
  verify2fa,
)

// POST /api/auth/resend-2fa (resends 6-digit OTP code)
router.post(
  '/resend-2fa',
  loginLimiter,
  validateQuery(emptyStrictQuerySchema),
  validate(resend2faSchema),
  resend2fa,
)

// POST /api/auth/logout (clears session cookie)
router.post(
  '/logout',
  validateQuery(emptyStrictQuerySchema),
  validate(emptyBodySchema),
  logout,
)

// GET /api/auth/me (requires valid admin session)
router.get('/me', requireAdmin, validateQuery(emptyStrictQuerySchema), me)

export default router
