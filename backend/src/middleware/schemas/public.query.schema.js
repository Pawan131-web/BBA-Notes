// middleware/schemas/public.query.schema.js
// Shared single-string Zod query and route-param schemas for public endpoints.

import { z } from 'zod'
import { positiveIntString, slugSchema } from './admin.common.schema.js'

const boundedIntString = (label, min, max) =>
  z
    .string({ error: `${label} must be an integer between ${min} and ${max}` })
    .trim()
    .regex(/^[1-9]\d*$/, `${label} must be an integer between ${min} and ${max}`)
    .transform(Number)
    .refine(
      (n) => Number.isSafeInteger(n) && n >= min && n <= max,
      `${label} must be an integer between ${min} and ${max}`,
    )

export const subjectSlugParamSchema = z.strictObject({
  slug: slugSchema,
})

export const subjectUnitParamSchema = z.strictObject({
  slug: slugSchema,
  unitNumber: positiveIntString('unitNumber'),
})

export const listPublicSubjectsQuerySchema = z.object({
  university: slugSchema.optional(),

  semester: boundedIntString('semester', 1, 8).optional(),

  domain: z
    .string({ error: 'domain must be a string' })
    .trim()
    .max(100, 'domain must be 100 characters or fewer')
    .optional(),

  program: z
    .string({ error: 'program must be a string' })
    .trim()
    .max(50, 'program must be 50 characters or fewer')
    .optional(),

  search: z
    .string({ error: 'search must be a string' })
    .max(100, 'search must be 100 characters or fewer')
    .optional(),

  sort: z
    .enum(['recommended', 'files', 'title'], {
      error: 'sort must be "recommended", "files", or "title"',
    })
    .optional()
    .default('recommended'),

  page: positiveIntString('page').optional().default(1),

  limit: boundedIntString('limit', 1, 50).optional().default(20),
})

export const listPublicNoticesQuerySchema = z.object({
  limit: boundedIntString('limit', 1, 30).optional().default(10),

  type: z
    .enum(['notice', 'story'], {
      error: 'type must be "notice" or "story"',
    })
    .optional(),
})

export const listPublicResourcesQuerySchema = z.object({
  type: z
    .enum(['syllabus', 'past_paper', 'model_paper', 'student_note'], {
      error: 'type must be "syllabus", "past_paper", "model_paper", or "student_note"',
    })
    .optional(),

  university: slugSchema.optional(),

  semester: boundedIntString('semester', 1, 8).optional(),

  search: z
    .string({ error: 'search must be a string' })
    .trim()
    .max(100, 'search must be 100 characters or fewer')
    .optional(),

  page: positiveIntString('page').optional().default(1),

  limit: boundedIntString('limit', 1, 50).optional().default(20),
})

export const emptyPublicQuerySchema = z.object({})
