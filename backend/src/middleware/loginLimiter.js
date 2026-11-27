// middleware/loginLimiter.js
// Rate limiter for POST /api/auth/login.
// Caps at 5 FAILED attempts per 15 minutes per IP.
// Successful logins do not count toward the limit (skipSuccessfulRequests: true).
// Uses the default key (req.ip), which respects app.set('trust proxy', n).

import { rateLimit } from 'express-rate-limit'

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,

  // Only count failed (non-2xx) responses — successful logins are exempt
  skipSuccessfulRequests: true,

  handler: (_req, res) => {
    res.status(429).json({
      error: 'Too many failed login attempts. Please try again in 15 minutes.',
    })
  },
})
