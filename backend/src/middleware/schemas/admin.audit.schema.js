// middleware/schemas/admin.audit.schema.js
// Validation schemas for GET /api/admin/audit.

import { z } from 'zod'

export const listAuditQuerySchema = z.strictObject({
  page: z
    .string()
    .regex(/^[1-9]\d*$/, 'page must be a positive integer')
    .transform(Number)
    .default('1'),
  limit: z
    .string()
    .regex(/^[1-9]\d*$/, 'limit must be a positive integer')
    .transform(Number)
    .refine((val) => val <= 100, 'limit cannot exceed 100')
    .default('20'),
  entity: z
    .string()
    .trim()
    .max(40, 'entity must be 40 characters or fewer')
    .optional(),
  action: z
    .string()
    .trim()
    .max(40, 'action must be 40 characters or fewer')
    .optional(),
})
