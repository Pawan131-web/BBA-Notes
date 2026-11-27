// middleware/publicCache.js
// Sets Cache-Control: public, max-age=30, stale-while-revalidate=120 on public GET requests.

export function publicCacheControl(req, res, next) {
  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=120')
  }
  next()
}
