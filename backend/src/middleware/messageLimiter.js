// middleware/messageLimiter.js
// Rate limiter for POST /api/messages.
// Caps at 10 requests per hour per IP.
// Uses the default key (req.ip), which respects app.set('trust proxy', n).

import { rateLimit } from 'express-rate-limit'

export const messageLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  standardHeaders: 'draft-7', // Return RateLimit-* headers per RFC draft
  legacyHeaders: false,

  handler: (_req, res) => {
    res.status(429).json({ error: 'Too many messages. Please try again later.' })
  },
})
