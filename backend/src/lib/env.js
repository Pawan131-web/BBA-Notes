// lib/env.js
// Validates required environment variables at startup and exports parsed helpers.
// Called from server.js BEFORE app.js and prisma.js are loaded.
// Never prints secret values.

import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const BACKEND_ROOT = path.resolve(__dirname, '../..')
const PROJECT_ROOT = path.resolve(BACKEND_ROOT, '..')

const EXPIRES_IN_REGEX = /^([1-9]\d*)([smhd])$/
const NON_NEG_INT_REGEX = /^(0|[1-9]\d*)$/

const EXPIRES_MULTIPLIERS_MS = {
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000,
}

function isValidFrontendUrl(value) {
  if (typeof value !== 'string' || value.length === 0) return false
  if (value.endsWith('/')) return false
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

/**
 * Parses a validated TRUST_PROXY env value into a non-negative integer.
 * Defaults to 0 when unset or empty.
 */
export function getTrustProxy() {
  const raw = process.env.TRUST_PROXY
  if (raw === undefined || raw === '') return 1
  return Number(raw)
}

/**
 * Parses a validated JWT_EXPIRES_IN string (e.g. "8h") into milliseconds.
 */
export function parseExpiresInMs(value = process.env.JWT_EXPIRES_IN ?? '8h') {
  const match = EXPIRES_IN_REGEX.exec(value)
  if (!match) {
    throw new Error('JWT_EXPIRES_IN must be a positive integer followed by s, m, h, or d')
  }
  return Number(match[1]) * EXPIRES_MULTIPLIERS_MS[match[2]]
}

/**
 * Validates all startup environment variables.
 * Exits the process with code 1 if any variable is missing or invalid.
 */
export function validateEnv() {
  const errors = []
  const isProduction = process.env.NODE_ENV === 'production'

  // DATABASE_URL: required in production
  if (isProduction && !process.env.DATABASE_URL?.trim()) {
    errors.push('DATABASE_URL is required in production')
  }

  // JWT_SECRET: always required, minimum 32 characters (never print value)
  const secret = process.env.JWT_SECRET
  if (!secret) {
    errors.push('JWT_SECRET is required')
  } else if (secret.length < 32) {
    errors.push('JWT_SECRET must be at least 32 characters')
  }

  // ANALYTICS_SECRET: required in production, at least 32 characters (never print value)
  const analyticsSecret = process.env.ANALYTICS_SECRET
  if (isProduction) {
    if (!analyticsSecret) {
      errors.push('ANALYTICS_SECRET is required in production')
    } else if (analyticsSecret.length < 32) {
      errors.push('ANALYTICS_SECRET must be at least 32 characters')
    }
  } else if (analyticsSecret && analyticsSecret.length < 32) {
    errors.push('ANALYTICS_SECRET must be at least 32 characters')
  }

  // FRONTEND_URL: required in production; when set, must be a valid URL with no trailing slash
  const frontendUrl = process.env.FRONTEND_URL
  if (isProduction) {
    if (!frontendUrl) {
      errors.push('FRONTEND_URL is required in production')
    } else if (!isValidFrontendUrl(frontendUrl)) {
      errors.push('FRONTEND_URL must be a valid http:// or https:// URL with no trailing slash')
    }
  } else if (frontendUrl !== undefined && frontendUrl !== '' && !isValidFrontendUrl(frontendUrl)) {
    errors.push('FRONTEND_URL must be a valid http:// or https:// URL with no trailing slash')
  }

  // TRUST_PROXY: optional, defaults to 0; must be a non-negative integer
  const rawTrustProxy = process.env.TRUST_PROXY
  if (rawTrustProxy !== undefined && rawTrustProxy !== '') {
    if (!NON_NEG_INT_REGEX.test(rawTrustProxy) || !Number.isSafeInteger(Number(rawTrustProxy))) {
      errors.push('TRUST_PROXY must be a non-negative integer (e.g. 0 or 1)')
    }
  }

  // JWT_EXPIRES_IN: optional, defaults to "8h"; must match <positive-int><s|m|h|d>
  const expiresIn = process.env.JWT_EXPIRES_IN ?? '8h'
  if (!EXPIRES_IN_REGEX.test(expiresIn)) {
    errors.push('JWT_EXPIRES_IN must be a positive integer followed by s, m, h, or d (e.g. 8h)')
  }

  // COOKIE_SAMESITE: optional, defaults to "lax"; allowed: "lax" or "none"
  const sameSite = process.env.COOKIE_SAMESITE
  if (sameSite !== undefined && sameSite !== '' && sameSite !== 'lax' && sameSite !== 'none') {
    errors.push('COOKIE_SAMESITE must be "lax" or "none"')
  }

  // UPLOAD_DIR: required in production; an absolute path OUTSIDE the app folder; refuse to start otherwise
  const uploadDir = process.env.UPLOAD_DIR
  if (isProduction) {
    if (!uploadDir || !uploadDir.trim()) {
      errors.push('UPLOAD_DIR is required in production')
    } else {
      const trimmed = uploadDir.trim()
      if (!path.isAbsolute(trimmed)) {
        errors.push('UPLOAD_DIR must be an absolute path in production')
      } else {
        const resolved = path.resolve(trimmed)
        if (resolved.startsWith(BACKEND_ROOT) || resolved.startsWith(PROJECT_ROOT)) {
          errors.push('UPLOAD_DIR must be an absolute path outside the application directory in production')
        }
      }
    }
  }

  // MEDIA_BASE_URL: optional, default http://localhost:4000/media; must be valid URL when set
  const mediaUrl = process.env.MEDIA_BASE_URL
  if (mediaUrl !== undefined && mediaUrl !== '') {
    try {
      const parsed = new URL(mediaUrl)
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.push('MEDIA_BASE_URL must be a valid http:// or https:// URL')
      }
    } catch {
      errors.push('MEDIA_BASE_URL must be a valid http:// or https:// URL')
    }
  }

  // MAX_UPLOAD_TOTAL_MB: optional, default 2000; must be positive integer when set
  const maxMb = process.env.MAX_UPLOAD_TOTAL_MB
  if (maxMb !== undefined && maxMb !== '') {
    const num = Number(maxMb)
    if (!Number.isSafeInteger(num) || num <= 0) {
      errors.push('MAX_UPLOAD_TOTAL_MB must be a positive integer')
    }
  }

  if (errors.length > 0) {
    for (const msg of errors) {
      console.error(`[config] ERROR: ${msg}`)
    }
    process.exit(1)
  }

  // Startup warning when COOKIE_SAMESITE=none is used outside production
  if (sameSite === 'none' && !isProduction) {
    console.warn(
      '[config] WARNING: COOKIE_SAMESITE="none" is set outside production. Cookies will be marked Secure (requires HTTPS).',
    )
  }
}

/**
 * Returns the resolved UPLOAD_DIR.
 * In development, defaults to ../uploads relative to backend.
 */
export function getUploadDir() {
  if (process.env.UPLOAD_DIR && process.env.UPLOAD_DIR.trim()) {
    return path.resolve(process.env.UPLOAD_DIR.trim())
  }
  return path.resolve(PROJECT_ROOT, 'uploads')
}

/**
 * Returns the MEDIA_BASE_URL (trimmed of any trailing slash).
 */
export function getMediaBaseUrl() {
  return (process.env.MEDIA_BASE_URL || 'http://localhost:4000/media').replace(/\/+$/, '')
}

/**
 * Returns MAX_UPLOAD_TOTAL_MB as a number (default 2000).
 */
export function getMaxUploadTotalMb() {
  const val = Number(process.env.MAX_UPLOAD_TOTAL_MB)
  return Number.isSafeInteger(val) && val > 0 ? val : 2000
}
