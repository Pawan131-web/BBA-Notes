// middleware/notFound.js
// Catches any request that did not match a registered route and returns 404.

export function notFound(_req, res) {
  res.status(404).json({ error: 'Route not found' })
}
