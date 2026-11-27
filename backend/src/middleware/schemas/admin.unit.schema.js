// middleware/schemas/admin.unit.schema.js
// Zod schemas for /api/admin/subjects/:subjectId/units, /api/admin/units/:id,
// and /api/admin/subjects/:subjectId/units/publish endpoints.

import { z } from 'zod'
import { positiveIntBody } from './admin.common.schema.js'

const contentSchema = z
  .string({ error: 'content is required' })
  .min(1, 'content is required')
  .max(200000, 'content must be 200000 characters or fewer')
  .refine((val) => val.trim().length > 0, 'content cannot be blank')

const publishAtSchema = z
  .string({ error: 'publishAt must be a valid ISO date string' })
  .datetime({ offset: true, message: 'publishAt must be a valid ISO date' })
  .refine((val) => new Date(val).getTime() > Date.now(), {
    message: 'publishAt must be a future date',
  })
  .nullable()
  .optional()

export const createUnitSchema = z.strictObject({
  unitNumber: positiveIntBody('unitNumber'),

  title: z
    .string({ error: 'title is required' })
    .trim()
    .min(1, 'title is required')
    .max(200, 'title must be 200 characters or fewer'),

  summary: z
    .string({ error: 'summary must be a string' })
    .trim()
    .max(1000, 'summary must be 1000 characters or fewer')
    .nullable()
    .optional(),

  // Markdown text stored as-is (not trimmed)
  content: contentSchema,

  isPublished: z.boolean({ error: 'isPublished must be a boolean' }).optional(),
  publishAt: publishAtSchema,
  force: z.boolean({ error: 'force must be a boolean' }).optional(),
})

export const updateUnitSchema = z
  .strictObject({
    unitNumber: positiveIntBody('unitNumber').optional(),

    title: z
      .string({ error: 'title must be a string' })
      .trim()
      .min(1, 'title cannot be empty')
      .max(200, 'title must be 200 characters or fewer')
      .optional(),

    summary: z
      .string({ error: 'summary must be a string' })
      .trim()
      .max(1000, 'summary must be 1000 characters or fewer')
      .nullable()
      .optional(),

    // Markdown text stored as-is (not trimmed)
    content: contentSchema.optional(),

    isPublished: z.boolean({ error: 'isPublished must be a boolean' }).optional(),
    publishAt: publishAtSchema,
    force: z.boolean({ error: 'force must be a boolean' }).optional(),
  })
  .refine(
    (data) => {
      const updatableKeys = ['unitNumber', 'title', 'summary', 'content', 'isPublished', 'publishAt']
      return updatableKeys.some((k) => data[k] !== undefined)
    },
    { message: 'At least one field must be provided for update' }
  )

export const publishUnitsSchema = z
  .strictObject({
    publish: z.boolean({ error: 'publish is required and must be a boolean' }),
    force: z.boolean({ error: 'force must be a boolean' }).optional(),
    all: z.literal(true, { error: 'all must be true' }).optional(),
    unitNumbers: z
      .array(
        z
          .number({ error: 'unitNumbers elements must be positive integers' })
          .int('unitNumbers elements must be integers')
          .positive('unitNumbers elements must be positive')
      )
      .min(1, 'unitNumbers must contain at least 1 unit number')
      .max(100, 'unitNumbers cannot contain more than 100 unit numbers')
      .optional(),
  })
  .refine(
    (data) =>
      (data.all === true && data.unitNumbers === undefined) ||
      (data.unitNumbers !== undefined && data.all === undefined),
    {
      message: 'Either all: true or unitNumbers must be provided, but not both',
    }
  )
