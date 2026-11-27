// middleware/analyticsLimiter.js
// Rate limiter for POST /api/analytics/collect.
// Caps at 120 requests per minute per IP.

import { rateLimit } from 'express-rate-limit'

export const analyticsLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({ error: 'Too many requests. Please try again later.' })
  },
})
