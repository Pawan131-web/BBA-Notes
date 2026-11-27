// backend/src/middleware/schemas/admin.paper.schema.js
// Zod schemas for question papers admin routes.

import { z } from 'zod'

export const listAdminPapersQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  university: z.string().trim().min(1).max(100).optional(),
  semester: z.coerce.number().int().min(1).max(8).optional(),
  category: z.enum(['past', 'model']).optional(),
  subjectId: z.coerce.number().int().positive().optional(),
  isPublished: z
    .enum(['true', 'false'])
    .transform((val) => val === 'true')
    .optional(),
  search: z.string().trim().max(100).optional(),
})

export const createPaperSchema = z.object({
  subjectId: z.coerce.number().int().positive({ message: 'Subject ID is required' }),
  category: z.enum(['past', 'model'], { message: 'Category must be "past" or "model"' }),
  label: z
    .string()
    .trim()
    .min(1, { message: 'Label must be 1 to 60 characters' })
    .max(60, { message: 'Label must be 1 to 60 characters' }),
  year: z
    .coerce
    .number()
    .int()
    .min(1900, { message: 'Year must be between 1900 and 2200' })
    .max(2200, { message: 'Year must be between 1900 and 2200' })
    .nullable()
    .optional(),
  isPublished: z.boolean().default(false),
})

export const updatePaperSchema = z.object({
  label: z
    .string()
    .trim()
    .min(1, { message: 'Label must be 1 to 60 characters' })
    .max(60, { message: 'Label must be 1 to 60 characters' })
    .optional(),
  year: z
    .coerce
    .number()
    .int()
    .min(1900, { message: 'Year must be between 1900 and 2200' })
    .max(2200, { message: 'Year must be between 1900 and 2200' })
    .nullable()
    .optional(),
  category: z.enum(['past', 'model']).optional(),
  isPublished: z.boolean().optional(),
})

export const paperIdParamSchema = z.object({
  id: z.coerce.number().int().positive({ message: 'Valid paper ID is required' }),
})

export const paperPageParamSchema = z.object({
  id: z.coerce.number().int().positive({ message: 'Valid paper ID is required' }),
  pageId: z.coerce.number().int().positive({ message: 'Valid page ID is required' }),
})

export const reorderPagesSchema = z.object({
  pageIds: z
    .array(z.coerce.number().int().positive())
    .min(1, { message: 'pageIds must be a non-empty array of page IDs' }),
})
