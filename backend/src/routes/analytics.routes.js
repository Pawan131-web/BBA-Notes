// routes/analytics.routes.js
// Public analytics collection route: POST /api/analytics/collect.

import { Router } from 'express'
import express from 'express'
import { collectAnalytics } from '../controllers/analytics.controller.js'
import { analyticsLimiter } from '../middleware/analyticsLimiter.js'

const router = Router()

const parse2kb = express.json({ limit: '2kb' })

export function parseAnalyticsBody(req, res, next) {
  parse2kb(req, res, (err) => {
    if (err) {
      // Silently ignore bodies > 2 KB or invalid JSON and reply 204
      return res.status(204).end()
    }
    next()
  })
}

// POST /api/analytics/collect
router.post('/collect', analyticsLimiter, parseAnalyticsBody, collectAnalytics)

export default router
