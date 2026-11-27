// app.js
// Builds and exports the Express application.
// Middleware is applied in order: security → logging → CORS → global limiter → parsing → cookies → routes → errors.

import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import compression from 'compression'

import { getTrustProxy, getUploadDir } from './lib/env.js'
import { initStorage } from './lib/storage.js'
import apiRouter from './routes/index.js'
import { parseAnalyticsBody } from './routes/analytics.routes.js'
import { globalLimiter } from './middleware/globalLimiter.js'
import { notFound } from './middleware/notFound.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()

// Trust the configured number of reverse-proxy hops (0 locally, usually 1 in hosting)
app.set('trust proxy', getTrustProxy())

// Security headers
app.use(helmet())

// HTTP response compression
app.use(compression())

// HTTP request logging — custom :path token strips query strings so sensitive
// query parameters are never logged. Compact 'tiny'-style in production, dev-style otherwise.
morgan.token('path', (req) => (req.originalUrl || req.url || '/').split('?')[0])
const logFormat =
  process.env.NODE_ENV === 'production'
    ? ':method :path :status :res[content-length] - :response-time ms'
    : ':method :path :status :response-time ms - :res[content-length]'
app.use(morgan(logFormat))

// CORS — only allow requests from the configured frontend origin, with credentials
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000'
app.use(cors({
  origin: frontendUrl,
  credentials: true,
}))

// Global rate limit (300 requests / 15 min / IP, excluding /api/health)
app.use(globalLimiter)

// Parse JSON bodies: allow up to 512 kb for /api/admin (for large Markdown unit notes),
// cap /api/analytics/collect at 2 kb, and keep all other routes capped at 100 kb.
app.use('/api/admin', express.json({ limit: '512kb' }))
app.use('/api/analytics/collect', parseAnalyticsBody)
app.use(express.json({ limit: '100kb' }))

// Parse cookies (needed by requireAdmin to read the httpOnly "token" cookie)
app.use(cookieParser())

// Initialize upload directory and quota cache
initStorage()
const uploadDir = getUploadDir()

// Serve UPLOAD_DIR read-only at /media
app.use(
  '/media',
  (req, res, next) => {
    // Reject dotfiles, traversal tokens, or root directory requests directly with 404
    if (/(^|\/)\./.test(req.path) || req.path === '/' || req.path === '') {
      return res.status(404).json({ error: 'Not found' })
    }
    next()
  },
  express.static(uploadDir, {
    dotfiles: 'deny',
    index: false,
    redirect: false,
    setHeaders: (res) => {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
      res.setHeader('X-Content-Type-Options', 'nosniff')
    },
  }),
)

// API routes
app.use('/api', apiRouter)

// 404 handler — must come after all routes
app.use(notFound)

// Global error handler — must be last and must have four arguments
app.use(errorHandler)

export default app
