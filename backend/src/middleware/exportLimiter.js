// middleware/exportLimiter.js
// Rate limiter for GET /api/admin/export/content.
// Caps at 5 exports per hour per IP.

import { rateLimit } from 'express-rate-limit'

export const exportLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      error: 'Too many content export requests. Please try again in an hour.',
    })
  },
})
