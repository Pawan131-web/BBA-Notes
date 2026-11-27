// controllers/analytics.controller.js
// Handles POST /api/analytics/collect.
// Always returns 204 No Content. Never stores or logs IP addresses, User-Agents, or request bodies.

import crypto from 'node:crypto'
import prisma from '../lib/prisma.js'
import { getSettingsCached } from '../lib/settings.js'

const BOT_PATTERN = /bot|crawler|spider|headless|preview|monitoring/i
const VALID_TYPES = ['pageview', 'resource_click', 'search']

export function isBot(userAgent) {
  if (!userAgent || typeof userAgent !== 'string') return true
  return BOT_PATTERN.test(userAgent)
}

export function deriveDevice(userAgent) {
  if (!userAgent || typeof userAgent !== 'string') return 'unknown'
  const ua = userAgent.toLowerCase()
  if (/ipad|tablet|playbook|silk/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua))) {
    return 'tablet'
  }
  if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile|wpdesktop/i.test(ua)) {
    return 'mobile'
  }
  if (/windows|macintosh|mac os x|linux|cros/i.test(ua)) {
    return 'desktop'
  }
  return 'unknown'
}

export function getKathmanduDateString(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kathmandu',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

export function reduceReferrerHost(referrer) {
  if (!referrer || typeof referrer !== 'string') return null
  let hostname = ''
  try {
    if (referrer.startsWith('http://') || referrer.startsWith('https://')) {
      hostname = new URL(referrer).hostname
    } else {
      hostname = new URL(`https://${referrer}`).hostname
    }
  } catch {
    return null
  }
  if (!hostname) return null
  hostname = hostname.toLowerCase().trim()
  if (hostname.length > 100) hostname = hostname.slice(0, 100)

  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000'
  try {
    const frontendHost = new URL(frontendUrl).hostname.toLowerCase()
    if (hostname === frontendHost) {
      return null
    }
  } catch {
    // Ignore invalid frontend URL parsing
  }

  return hostname
}

export function validateAndSanitizeEvent(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null

  const { type, refId, resultCount } = body
  let { path, label, referrer } = body

  // Type validation: pageview, resource_click, search
  if (!VALID_TYPES.includes(type)) return null

  // Path validation: string, starts with "/", max 200 chars, query string & hash stripped
  if (typeof path !== 'string' || !path.startsWith('/')) return null
  path = path.split('?')[0].split('#')[0].trim()
  if (!path.startsWith('/') || path.length > 200) return null

  // Paths starting with /admin are ignored
  if (path === '/admin' || path.startsWith('/admin/')) return null

  // Label validation (for search: trimmed, lowercased, max 80)
  let cleanLabel = null
  if (label !== undefined && label !== null) {
    if (typeof label !== 'string') return null
    cleanLabel = label.trim().toLowerCase().slice(0, 80)
    if (cleanLabel.length === 0) cleanLabel = null
  }

  // RefId validation:
  // for pageviews: unit number on reader pages (integer 1 to 500)
  // for resource_click: positive integer resource id
  let cleanRefId = null
  if (refId !== undefined && refId !== null) {
    if (type === 'pageview') {
      if (typeof refId !== 'number' || !Number.isInteger(refId) || refId < 1 || refId > 500) {
        return null
      }
    } else if (type === 'resource_click') {
      if (typeof refId !== 'number' || !Number.isInteger(refId) || refId <= 0) {
        return null
      }
    } else {
      return null
    }
    cleanRefId = refId
  }

  // ResultCount validation (for searches: integer 0 to 10000)
  let cleanResultCount = null
  if (resultCount !== undefined && resultCount !== null) {
    if (type === 'search') {
      if (
        typeof resultCount !== 'number' ||
        !Number.isInteger(resultCount) ||
        resultCount < 0 ||
        resultCount > 10000
      ) {
        return null
      }
      cleanResultCount = resultCount
    } else {
      return null
    }
  }

  // Referrer reduced to hostname only
  const referrerHost = reduceReferrerHost(referrer)

  return {
    type,
    path,
    refId: cleanRefId,
    label: cleanLabel,
    referrerHost,
    resultCount: cleanResultCount,
  }
}

export async function collectAnalytics(req, res) {
  try {
    const settings = await getSettingsCached()
    if (!settings.featureFlags.analyticsEnabled) {
      return res.status(204).end()
    }

    const userAgent = req.get('user-agent')
    if (isBot(userAgent)) {
      return res.status(204).end()
    }

    const event = validateAndSanitizeEvent(req.body)
    if (!event) {
      return res.status(204).end()
    }

    const ip = req.ip || req.socket?.remoteAddress || ''
    const dateStr = getKathmanduDateString()
    const secret =
      process.env.ANALYTICS_SECRET ||
      process.env.JWT_SECRET ||
      'dev-fallback-analytics-secret-at-least-32-chars'

    const visitorHash = crypto
      .createHmac('sha256', secret)
      .update(`${dateStr}${ip}${userAgent}`)
      .digest('hex')

    const device = deriveDevice(userAgent)

    await prisma.analyticsEvent.create({
      data: {
        type: event.type,
        path: event.path,
        refId: event.refId,
        label: event.label,
        referrerHost: event.referrerHost,
        device,
        visitorHash,
        resultCount: event.resultCount,
      },
    })

    return res.status(204).end()
  } catch {
    // ALWAYS reply 204 with no body, even when an error occurs
    return res.status(204).end()
  }
}
