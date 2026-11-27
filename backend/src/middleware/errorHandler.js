// middleware/errorHandler.js
// Central error handler — must be registered last (four-argument signature).
// Maps Prisma errors via the shared helper, logs ONLY safe metadata
// (timestamp, HTTP method, path without query string, status code, short error
// name or Prisma error code), and never exposes stack traces, Prisma details,
// or internal messages in production.

import { mapPrismaError } from '../lib/prismaError.js'

function isPrismaError(err) {
  if (!err || typeof err !== 'object') return false
  if (typeof err.code === 'string' && /^P\d{4}$/.test(err.code)) return true
  if (typeof err.name === 'string' && err.name.startsWith('PrismaClient')) return true
  if (err.meta?.driverAdapterError) return true
  return false
}

function getSafeErrorLabel(err) {
  if (typeof err?.code === 'string' && /^P\d{4}$/.test(err.code)) {
    return err.code
  }
  return typeof err?.name === 'string' && err.name ? err.name : 'Error'
}

export function errorHandler(err, req, res, _next) {
  const mapped = mapPrismaError(err)
  const unmappedPrisma = mapped === err && isPrismaError(err)
  const rawStatus = unmappedPrisma ? 500 : (mapped?.status ?? mapped?.statusCode ?? 500)
  const statusCode = Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus <= 599
    ? rawStatus
    : 500

  // Log ONLY timestamp, HTTP method, route path without query string, status code,
  // and short error name or Prisma error code. Never log err.message, bodies, headers,
  // cookies, or query strings.
  const timestamp = new Date().toISOString()
  const method = req?.method ?? 'UNKNOWN'
  const routePath = String(req?.originalUrl || req?.url || '/').split('?')[0]
  const errorLabel = getSafeErrorLabel(err)

  console.error(`[${timestamp}] ${method} ${routePath} ${statusCode} ${errorLabel}`)

  const isProduction = process.env.NODE_ENV === 'production'

  if (statusCode >= 500 || unmappedPrisma) {
    return res.status(statusCode >= 500 ? statusCode : 500).json({
      error: isProduction || unmappedPrisma
        ? 'Something went wrong'
        : (mapped?.message ?? 'Something went wrong'),
    })
  }

  // Avoid echoing raw body snippets from JSON parse errors
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body' })
  }

  return res.status(statusCode).json({
    error: mapped?.message ?? 'Something went wrong',
  })
}
