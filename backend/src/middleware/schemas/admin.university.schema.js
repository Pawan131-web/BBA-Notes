// middleware/schemas/admin.university.schema.js
// Zod schemas for /api/admin/universities endpoints.

import { z } from 'zod'
import { slugSchema, httpUrlSchema } from './admin.common.schema.js'

const universityTypeSchema = z.enum(['university', 'autonomous_college'], {
  error: 'type must be "university" or "autonomous_college"',
})

export const createUniversitySchema = z.strictObject({
  name: z
    .string({ error: 'name is required' })
    .trim()
    .min(1, 'name is required')
    .max(200, 'name must be 200 characters or fewer'),

  shortName: z
    .string({ error: 'shortName is required' })
    .trim()
    .min(1, 'shortName is required')
    .max(50, 'shortName must be 50 characters or fewer'),

  slug: slugSchema,

  logoUrl: httpUrlSchema.nullable().optional(),

  description: z
    .string({ error: 'description must be a string' })
    .trim()
    .max(2000, 'description must be 2000 characters or fewer')
    .nullable()
    .optional(),

  type: universityTypeSchema.optional().default('university'),
})

export const updateUniversitySchema = z
  .strictObject({
    name: z
      .string({ error: 'name must be a string' })
      .trim()
      .min(1, 'name cannot be empty')
      .max(200, 'name must be 200 characters or fewer')
      .optional(),

    shortName: z
      .string({ error: 'shortName must be a string' })
      .trim()
      .min(1, 'shortName cannot be empty')
      .max(50, 'shortName must be 50 characters or fewer')
      .optional(),

    slug: slugSchema.optional(),

    logoUrl: httpUrlSchema.nullable().optional(),

    description: z
      .string({ error: 'description must be a string' })
      .trim()
      .max(2000, 'description must be 2000 characters or fewer')
      .nullable()
      .optional(),

    type: universityTypeSchema.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  })
