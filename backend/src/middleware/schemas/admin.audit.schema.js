// middleware/schemas/admin.audit.schema.js
// Validation schemas for GET /api/admin/audit.

import { z } from 'zod'
import { paginationQueryFields } from './admin.common.schema.js'

export const listAuditQuerySchema = z.strictObject({
  ...paginationQueryFields,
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
