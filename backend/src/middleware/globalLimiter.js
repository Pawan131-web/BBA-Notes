// middleware/globalLimiter.js
// Global rate limiter for the Express app.
// Caps at 300 requests per 15 minutes per IP, excluding /api/health.
// Uses the default key (req.ip), which respects app.set('trust proxy', n).

import { rateLimit } from 'express-rate-limit'

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'test' ? 5000 : 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,

  // Never rate-limit the health-check endpoint
  skip: (req) => req.path === '/api/health' || req.path === '/api/health/',

  handler: (_req, res) => {
    res.status(429).json({
      error: 'Too many requests. Please try again later.',
    })
  },
})
