// lib/cookies.js
// Shared session cookie helpers for admin authentication.
// Ensures cookies are scoped to the shared root domain (e.g. .bbaeasynotes.com)
// when frontend and API live on sibling subdomains, while staying host-only on localhost.

/**
 * Derives the shared cookie domain from COOKIE_DOMAIN or FRONTEND_URL.
 * Returns undefined for localhost / IP addresses so browsers accept the cookie locally.
 */
export function getCookieDomain() {
  if (process.env.COOKIE_DOMAIN) {
    return process.env.COOKIE_DOMAIN.trim() || undefined
  }

  const raw = process.env.FRONTEND_URL || ''
  try {
    const { hostname } = new URL(raw)
    if (
      !hostname ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '::1' ||
      /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)
    ) {
      return undefined
    }
    const root = hostname.replace(/^www\./i, '')
    return `.${root}`
  } catch {
    return undefined
  }
}

/**
 * Session cookie options:
 * By deliberately omitting maxAge and expires, the cookie becomes a true SESSION COOKIE.
 * When the administrator exits or closes their browser/tab session, the cookie is deleted.
 */
export function buildSessionCookieOptions() {
  const isProduction = process.env.NODE_ENV === 'production'
  const sameSite = process.env.COOKIE_SAMESITE || 'lax'
  const domain = getCookieDomain()

  return {
    httpOnly: true,
    path: '/',
    sameSite,
    // Always set Secure in production or whenever SameSite is "none"
    secure: isProduction || sameSite === 'none',
    ...(domain ? { domain } : {}),
  }
}

/**
 * Clears the admin session cookie across both the shared domain and host-only scope.
 */
export function clearSessionCookie(res) {
  const options = buildSessionCookieOptions()
  res.clearCookie('token', options)

  if (options.domain) {
    const { domain: _domain, ...hostOnlyOptions } = options
    res.clearCookie('token', hostOnlyOptions)
  }
}
