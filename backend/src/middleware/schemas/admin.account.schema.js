// middleware/schemas/admin.account.schema.js
// Zod schemas for admin account security endpoints.

import { z } from 'zod'

export const updatePasswordSchema = z
  .strictObject({
    currentPassword: z
      .string({ error: 'currentPassword is required' })
      .min(1, 'currentPassword is required'),
    newPassword: z
      .string({ error: 'newPassword is required' })
      .min(12, 'newPassword must be at least 12 characters'),
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: 'newPassword must differ from currentPassword',
    path: ['newPassword'],
  })
