// backend/src/middleware/schemas/paper.query.schema.js
// Zod schemas for public question paper routes.

import { z } from 'zod'

export const papersSemesterQuerySchema = z.object({
  university: z.string().trim().min(1, { message: 'University slug is required' }),
  semester: z.coerce.number().int().min(1, { message: 'Semester must be between 1 and 8' }).max(8, { message: 'Semester must be between 1 and 8' }),
})

export const papersSummaryQuerySchema = z.object({
  university: z.string().trim().min(1, { message: 'University slug is required' }),
})
