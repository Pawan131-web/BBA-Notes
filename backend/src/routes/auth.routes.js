// routes/auth.routes.js
// URL bindings for /api/auth — login, 2FA verification, logout, me, and forgot/reset password.

import { Router } from 'express'
import { validate, validateQuery } from '../middleware/validate.js'
import {
  loginSchema,
  verify2faSchema,
  resend2faSchema,
  emptyBodySchema,
} from '../middleware/schemas/auth.schema.js'
import {
  forgotPasswordSchema,
  resetVerifyStep1Schema,
  resetVerifyStep2Schema,
  resetPasswordSchema,
  resetResendSchema,
} from '../middleware/schemas/forgot-password.schema.js'
import { emptyStrictQuerySchema } from '../middleware/schemas/admin.common.schema.js'
import { loginLimiter } from '../middleware/loginLimiter.js'
import { requireAdmin } from '../middleware/requireAdmin.js'
import { checkOrigin } from '../middleware/checkOrigin.js'
import { login, verify2fa, resend2fa, logout, me } from '../controllers/auth.controller.js'
import {
  forgotPassword,
  resetVerifyStep1,
  resetVerifyStep2,
  resetPassword,
  resetResend,
} from '../controllers/forgot-password.controller.js'

const router = Router()

// Apply origin check to all state-modifying verbs on this router
router.use(checkOrigin)

// POST /api/auth/login (initiates credentials check and sends 2FA code)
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

// POST /api/auth/forgot-password (initiates reset: code to account email + alert to secondary)
router.post(
  '/forgot-password',
  loginLimiter,
  validateQuery(emptyStrictQuerySchema),
  validate(forgotPasswordSchema),
  forgotPassword,
)

// POST /api/auth/reset-verify-step1 (verifies step 1 code, dispatches step 2 to secondary)
router.post(
  '/reset-verify-step1',
  loginLimiter,
  validateQuery(emptyStrictQuerySchema),
  validate(resetVerifyStep1Schema),
  resetVerifyStep1,
)

// POST /api/auth/reset-verify-step2 (verifies step 2 master code, unlocks password change)
router.post(
  '/reset-verify-step2',
  loginLimiter,
  validateQuery(emptyStrictQuerySchema),
  validate(resetVerifyStep2Schema),
  resetVerifyStep2,
)

// POST /api/auth/reset-password (sets the new password after both steps verified)
router.post(
  '/reset-password',
  loginLimiter,
  validateQuery(emptyStrictQuerySchema),
  validate(resetPasswordSchema),
  resetPassword,
)

// POST /api/auth/reset-resend (resends current active reset step code)
router.post(
  '/reset-resend',
  loginLimiter,
  validateQuery(emptyStrictQuerySchema),
  validate(resetResendSchema),
  resetResend,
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
