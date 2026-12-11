// middleware/schemas/admin.common.schema.js
// Shared Zod validation primitives for all /api/admin endpoints.

import { z } from 'zod'

/** Strict positive integer coming from a URL param or query string. */
export const positiveIntString = (label = 'id') =>
  z
    .string({ error: `${label} must be a positive integer` })
    .trim()
    .regex(/^[1-9]\d*$/, `${label} must be a positive integer`)
    .transform(Number)
    .refine(
      (n) => Number.isSafeInteger(n) && n >= 1,
      `${label} must be a positive integer`,
    )

/** Positive integer coming from a JSON body. */
export const positiveIntBody = (label = 'id') =>
  z
    .number({ error: `${label} must be a positive integer` })
    .int(`${label} must be an integer`)
    .min(1, `${label} must be a positive integer`)

/** Route param schema for /:id */
export const idParamSchema = z.strictObject({
  id: positiveIntString('id'),
})

/** Route param schema for /:subjectId */
export const subjectIdParamSchema = z.strictObject({
  subjectId: positiveIntString('subjectId'),
})

/** Slug: lowercase letters, digits, and hyphens only, 2 to 80 characters. */
export const slugSchema = z
  .string({ error: 'slug is required' })
  .trim()
  .min(2, 'slug must be at least 2 characters')
  .max(80, 'slug must be 80 characters or fewer')
  .regex(
    /^[a-z0-9-]+$/,
    'slug may only contain lowercase letters, digits, and hyphens',
  )

/** Rejects control characters, backslashes, and protocol-relative // paths. */
export function isSafeRelativeOrHttpsUrl(val) {
  if (typeof val !== 'string') return false
  const trimmed = val.trim()
  if (!trimmed) return false
  if (/[\r\n\t\\]/.test(trimmed)) return false
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//')
  }
  if (trimmed.startsWith('https://')) {
    try {
      const u = new URL(trimmed)
      return u.protocol === 'https:'
    } catch {
      return false
    }
  }
  return false
}

/** URL: must start with http:// or https://, valid URL, max 500 characters. */
export const httpUrlSchema = z
  .string({ error: 'URL must be a string' })
  .trim()
  .max(500, 'URL must be 500 characters or fewer')
  .refine((val) => {
    if (!val.startsWith('http://') && !val.startsWith('https://')) {
      return false
    }
    try {
      const parsed = new URL(val)
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
    } catch {
      return false
    }
  }, 'URL must start with http:// or https:// and be a valid URL')

/** Shared pagination query fields: page (default 1), limit (default 20, max 100). */
export const paginationQueryFields = {
  page: z
    .string()
    .trim()
    .regex(/^[1-9]\d*$/, 'page must be a positive integer')
    .transform(Number)
    .refine(
      (n) => Number.isSafeInteger(n) && n >= 1,
      'page must be a positive integer',
    )
    .optional()
    .default(1),

  limit: z
    .string()
    .trim()
    .regex(/^[1-9]\d*$/, 'limit must be an integer between 1 and 100')
    .transform(Number)
    .refine(
      (n) => Number.isSafeInteger(n) && n >= 1 && n <= 100,
      'limit must be between 1 and 100',
    )
    .optional()
    .default(20),
}

export const paginationQuerySchema = z.strictObject(paginationQueryFields)

export const emptyStrictQuerySchema = z.strictObject({})
