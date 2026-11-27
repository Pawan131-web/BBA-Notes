// middleware/checkOrigin.js
// For POST, PATCH, PUT, and DELETE requests under /api/auth and /api/admin:
// if an Origin header is present it must equal FRONTEND_URL exactly, else 403.
// A missing Origin header is allowed (e.g. curl, server-to-server).

export function checkOrigin(req, _res, next) {
  const modifyingMethods = ['POST', 'PATCH', 'PUT', 'DELETE']

  if (!modifyingMethods.includes(req.method)) {
    return next()
  }

  const origin = req.headers.origin

  if (!origin) {
    // No Origin header — allow (e.g. same-origin, curl, server)
    return next()
  }

  const allowed = process.env.FRONTEND_URL ?? 'http://localhost:3000'

  if (origin !== allowed) {
    const err = new Error('Forbidden: origin not allowed')
    err.status = 403
    return next(err)
  }

  next()
}
