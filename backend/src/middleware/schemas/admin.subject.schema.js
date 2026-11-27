// middleware/schemas/admin.subject.schema.js
// Zod schemas for /api/admin/subjects endpoints.

import { z } from 'zod'
import {
  positiveIntString,
  positiveIntBody,
  slugSchema,
  httpUrlSchema,
  paginationQueryFields,
} from './admin.common.schema.js'

const semesterBodySchema = z
  .number({ error: 'semester must be an integer between 1 and 8' })
  .int('semester must be an integer')
  .min(1, 'semester must be between 1 and 8')
  .max(8, 'semester must be between 1 and 8')

const semesterQuerySchema = z
  .string()
  .trim()
  .regex(/^[1-8]$/, 'semester must be an integer between 1 and 8')
  .transform(Number)

const booleanQuerySchema = z
  .string()
  .trim()
  .refine(
    (val) => val === 'true' || val === 'false',
    'isPublished must be "true" or "false"',
  )
  .transform((val) => val === 'true')

const noHtmlRegex = /<[^>]*>/

export const subjectDescriptionSchema = z
  .string({ error: 'description must be a string' })
  .trim()
  .max(300, 'description must be 300 characters or fewer')
  .refine((val) => !noHtmlRegex.test(val), {
    message: 'description must be plain text without HTML',
  })

export const outlineItemSchema = z.strictObject({
  unitNumber: z
    .number({ error: 'unitNumber must be a positive integer' })
    .int('unitNumber must be an integer')
    .positive('unitNumber must be a positive integer'),
  title: z
    .string({ error: 'title must be a string' })
    .trim()
    .min(1, 'title must be between 1 and 200 characters')
    .max(200, 'title must be 200 characters or fewer')
    .refine((val) => !noHtmlRegex.test(val), {
      message: 'title must be plain text without HTML',
    }),
  blurb: z
    .string({ error: 'blurb must be a string' })
    .trim()
    .max(200, 'blurb must be 200 characters or fewer')
    .refine((val) => !noHtmlRegex.test(val), {
      message: 'blurb must be plain text without HTML',
    })
    .default(''),
})

export const outlineSchema = z
  .array(outlineItemSchema, { error: 'outline must be an array' })
  .max(30, 'outline must contain at most 30 items')
  .refine(
    (items) => {
      const unitNumbers = items.map((i) => i.unitNumber)
      return new Set(unitNumbers).size === unitNumbers.length
    },
    { message: 'unitNumbers in outline must be unique' },
  )

export const listAdminSubjectsQuerySchema = z.strictObject({
  ...paginationQueryFields,
  universityId: positiveIntString('universityId').optional(),
  semester: semesterQuerySchema.optional(),
  isPublished: booleanQuerySchema.optional(),
  search: z
    .string()
    .trim()
    .max(100, 'search must be 100 characters or fewer')
    .optional(),
})

export const createSubjectSchema = z.strictObject({
  universityId: positiveIntBody('universityId'),

  semester: semesterBodySchema,

  name: z
    .string({ error: 'name is required' })
    .trim()
    .min(1, 'name is required')
    .max(200, 'name must be 200 characters or fewer'),

  slug: slugSchema,

  courseCode: z
    .string({ error: 'courseCode must be a string' })
    .trim()
    .max(50, 'courseCode must be 50 characters or fewer')
    .nullable()
    .optional(),

  creditHours: z
    .number({ error: 'creditHours must be an integer' })
    .int('creditHours must be an integer')
    .min(1, 'creditHours must be at least 1')
    .max(20, 'creditHours must be 20 or fewer')
    .nullable()
    .optional(),

  internalMarks: z
    .number({ error: 'internalMarks must be an integer' })
    .int('internalMarks must be an integer')
    .min(0, 'internalMarks must be 0 or greater')
    .max(500, 'internalMarks must be 500 or fewer')
    .nullable()
    .optional(),

  boardMarks: z
    .number({ error: 'boardMarks must be an integer' })
    .int('boardMarks must be an integer')
    .min(0, 'boardMarks must be 0 or greater')
    .max(500, 'boardMarks must be 500 or fewer')
    .nullable()
    .optional(),

  domain: z
    .string({ error: 'domain must be a string' })
    .trim()
    .max(100, 'domain must be 100 characters or fewer')
    .nullable()
    .optional(),

  description: subjectDescriptionSchema.nullable().optional(),

  outline: outlineSchema.nullable().optional(),

  coverImageUrl: httpUrlSchema.nullable().optional(),

  coverStyle: z
    .string({ error: 'coverStyle must be a string' })
    .trim()
    .max(40, 'coverStyle must be 40 characters or fewer')
    .nullable()
    .optional(),

  sortOrder: z
    .number({ error: 'sortOrder must be an integer between 0 and 999' })
    .int('sortOrder must be an integer')
    .min(0, 'sortOrder must be 0 or greater')
    .max(999, 'sortOrder must be 999 or fewer')
    .optional()
    .default(0),

  isPublished: z
    .boolean({ error: 'isPublished must be a boolean' })
    .optional()
    .default(false),
})

export const updateSubjectSchema = z
  .strictObject({
    universityId: positiveIntBody('universityId').optional(),

    semester: semesterBodySchema.optional(),

    name: z
      .string({ error: 'name must be a string' })
      .trim()
      .min(1, 'name cannot be empty')
      .max(200, 'name must be 200 characters or fewer')
      .optional(),

    slug: slugSchema.optional(),

    courseCode: z
      .string({ error: 'courseCode must be a string' })
      .trim()
      .max(50, 'courseCode must be 50 characters or fewer')
      .nullable()
      .optional(),

    creditHours: z
      .number({ error: 'creditHours must be an integer' })
      .int('creditHours must be an integer')
      .min(1, 'creditHours must be at least 1')
      .max(20, 'creditHours must be 20 or fewer')
      .nullable()
      .optional(),

    internalMarks: z
      .number({ error: 'internalMarks must be an integer' })
      .int('internalMarks must be an integer')
      .min(0, 'internalMarks must be 0 or greater')
      .max(500, 'internalMarks must be 500 or fewer')
      .nullable()
      .optional(),

    boardMarks: z
      .number({ error: 'boardMarks must be an integer' })
      .int('boardMarks must be an integer')
      .min(0, 'boardMarks must be 0 or greater')
      .max(500, 'boardMarks must be 500 or fewer')
      .nullable()
      .optional(),

    domain: z
      .string({ error: 'domain must be a string' })
      .trim()
      .max(100, 'domain must be 100 characters or fewer')
      .nullable()
      .optional(),

    description: subjectDescriptionSchema.nullable().optional(),

    outline: outlineSchema.nullable().optional(),

    coverImageUrl: httpUrlSchema.nullable().optional(),

    coverStyle: z
      .string({ error: 'coverStyle must be a string' })
      .trim()
      .max(40, 'coverStyle must be 40 characters or fewer')
      .nullable()
      .optional(),

    sortOrder: z
      .number({ error: 'sortOrder must be an integer between 0 and 999' })
      .int('sortOrder must be an integer')
      .min(0, 'sortOrder must be 0 or greater')
      .max(999, 'sortOrder must be 999 or fewer')
      .optional(),

    isPublished: z
      .boolean({ error: 'isPublished must be a boolean' })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  })
