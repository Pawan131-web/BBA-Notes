import { z } from 'zod'

export const forgotPasswordSchema = z.strictObject({
  email: z
    .string({ error: 'email is required' })
    .trim()
    .toLowerCase()
    .email('email must be a valid email address')
    .max(120, 'email must be 120 characters or fewer'),
})

export const resetVerifyStep1Schema = z.strictObject({
  resetToken: z
    .string({ error: 'resetToken is required' })
    .min(1, 'resetToken is required'),
  code: z
    .string({ error: 'code is required' })
    .trim()
    .regex(/^\d{6}$/, 'Verification code must be 6 digits'),
})

export const resetVerifyStep2Schema = z.strictObject({
  resetToken: z
    .string({ error: 'resetToken is required' })
    .min(1, 'resetToken is required'),
  code: z
    .string({ error: 'code is required' })
    .trim()
    .regex(/^\d{6}$/, 'Verification code must be 6 digits'),
})

export const resetPasswordSchema = z.strictObject({
  resetToken: z
    .string({ error: 'resetToken is required' })
    .min(1, 'resetToken is required'),
  newPassword: z
    .string({ error: 'newPassword is required' })
    .min(10, 'Password must be at least 10 characters')
    .max(128, 'Password must be 128 characters or fewer'),
})

export const resetResendSchema = z.strictObject({
  resetToken: z
    .string({ error: 'resetToken is required' })
    .min(1, 'resetToken is required'),
})
