// middleware/validate.js
// Reusable Zod validation middleware factories for body, params, and query.
// On failure, replies 400 with { error, fields } — or { error: "Invalid query parameter" }
// when a query parameter is repeated (an array) or non-string.

function formatIssues(issues) {
  return issues.reduce((acc, issue) => {
    const key = issue.path.join('.') || '_root'
    acc[key] = issue.message
    return acc
  }, {})
}

/**
 * Validates req.body against a Zod schema and replaces req.body with parsed data.
 * @param {import('zod').ZodTypeAny} schema
 */
export function validate(schema) {
  return (req, res, next) => {
    const input = req.body === undefined ? {} : req.body
    const result = schema.safeParse(input)

    if (!result.success) {
      return res.status(400).json({
        error: 'Validation failed',
        fields: formatIssues(result.error.issues),
      })
    }

    req.body = result.data
    next()
  }
}

/**
 * Validates req.params against a Zod schema and stores parsed params on req.params.
 * @param {import('zod').ZodTypeAny} schema
 */
export function validateParams(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.params)

    if (!result.success) {
      return res.status(400).json({
        error: 'Validation failed',
        fields: formatIssues(result.error.issues),
      })
    }

    req.params = result.data
    next()
  }
}

/**
 * Validates req.query against a Zod schema and stores parsed query on req.validatedQuery.
 * Rejects repeated (array) or non-string query parameters with 400 { error: "Invalid query parameter" }.
 * (Express 5 makes req.query a read-only getter, so we never reassign req.query.)
 * @param {import('zod').ZodTypeAny} schema
 */
export function validateQuery(schema) {
  return (req, res, next) => {
    for (const value of Object.values(req.query)) {
      if (Array.isArray(value) || typeof value !== 'string') {
        return res.status(400).json({ error: 'Invalid query parameter' })
      }
    }

    const result = schema.safeParse(req.query)

    if (!result.success) {
      return res.status(400).json({
        error: 'Validation failed',
        fields: formatIssues(result.error.issues),
      })
    }

    req.validatedQuery = result.data
    next()
  }
}
