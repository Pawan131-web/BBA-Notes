// middleware/schemas/admin.message.schema.js
// Zod schemas for /api/admin/messages endpoints.

import { z } from 'zod'
import { paginationQueryFields } from './admin.common.schema.js'

const messageStatusSchema = z.enum(['new', 'read', 'done'], {
  error: 'status must be "new", "read", or "done"',
})

const messageTypeSchema = z.enum(['contact', 'request'], {
  error: 'type must be "contact" or "request"',
})

export const listAdminMessagesQuerySchema = z.strictObject({
  ...paginationQueryFields,
  status: messageStatusSchema.optional(),
  type: messageTypeSchema.optional(),
})

// Only status may change on PATCH /api/admin/messages/:id
export const updateMessageStatusSchema = z.strictObject({
  status: messageStatusSchema,
})
