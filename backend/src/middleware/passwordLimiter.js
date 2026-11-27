// middleware/passwordLimiter.js
// Strict rate limiter for POST /api/admin/account/password.
// Caps at 5 attempts per 15 minutes per IP.

import { rateLimit } from 'express-rate-limit'

export const passwordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      error: 'Too many password update attempts. Please try again in 15 minutes.',
    })
  },
})
