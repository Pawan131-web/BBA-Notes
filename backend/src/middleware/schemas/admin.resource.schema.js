// middleware/schemas/admin.resource.schema.js
// Zod schemas for /api/admin/subjects/:subjectId/resources and /api/admin/resources/:id.

import { z } from 'zod'
import {
  httpUrlSchema,
  paginationQueryFields,
  positiveIntString,
} from './admin.common.schema.js'

const resourceTypeSchema = z.enum(
  ['syllabus', 'past_paper', 'model_paper', 'student_note'],
  {
    error: 'type must be "syllabus", "past_paper", "model_paper", or "student_note"',
  },
)

const booleanQuerySchema = z
  .string()
  .trim()
  .refine(
    (val) => val === 'true' || val === 'false',
    'isApproved must be "true" or "false"',
  )
  .transform((val) => val === 'true')

export const listAdminResourcesGlobalQuerySchema = z.strictObject({
  ...paginationQueryFields,
  type: resourceTypeSchema.optional(),
  isApproved: booleanQuerySchema.optional(),
  subjectId: positiveIntString('subjectId').optional(),
  search: z
    .string()
    .trim()
    .max(100, 'search must be 100 characters or fewer')
    .optional(),
})

const yearSchema = z
  .number({ error: 'year must be an integer between 1900 and 2200' })
  .int('year must be an integer')
  .min(1900, 'year must be between 1900 and 2200')
  .max(2200, 'year must be between 1900 and 2200')

export const createResourceSchema = z.strictObject({
  type: resourceTypeSchema,

  title: z
    .string({ error: 'title is required' })
    .trim()
    .min(3, 'title must be at least 3 characters')
    .max(200, 'title must be 200 characters or fewer'),

  url: httpUrlSchema,

  year: yearSchema.nullable().optional(),

  sharedBy: z
    .string({ error: 'sharedBy must be a string' })
    .trim()
    .max(100, 'sharedBy must be 100 characters or fewer')
    .nullable()
    .optional(),

  isApproved: z
    .boolean({ error: 'isApproved must be a boolean' })
    .optional()
    .default(false),
})

export const updateResourceSchema = z
  .strictObject({
    type: resourceTypeSchema.optional(),

    title: z
      .string({ error: 'title must be a string' })
      .trim()
      .min(3, 'title must be at least 3 characters')
      .max(200, 'title must be 200 characters or fewer')
      .optional(),

    url: httpUrlSchema.optional(),

    year: yearSchema.nullable().optional(),

    sharedBy: z
      .string({ error: 'sharedBy must be a string' })
      .trim()
      .max(100, 'sharedBy must be 100 characters or fewer')
      .nullable()
      .optional(),

    isApproved: z
      .boolean({ error: 'isApproved must be a boolean' })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  })
