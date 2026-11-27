// middleware/schemas/auth.schema.js
// Strict Zod schemas for /api/auth request bodies.

import { z } from 'zod'

export const loginSchema = z.strictObject({
  email: z
    .string({ error: 'email is required' })
    .trim()
    .toLowerCase()
    .email('email must be a valid email address')
    .max(120, 'email must be 120 characters or fewer'),

  password: z
    .string({ error: 'password is required' })
    .min(1, 'password is required'),
})

export const emptyBodySchema = z.strictObject({})

export const verify2faSchema = z.strictObject({
  challengeToken: z
    .string({ error: 'challengeToken is required' })
    .min(1, 'challengeToken is required'),

  code: z
    .string({ error: 'code is required' })
    .trim()
    .regex(/^\d{6}$/, 'Verification code must be 6 digits'),
})

export const resend2faSchema = z.strictObject({
  challengeToken: z
    .string({ error: 'challengeToken is required' })
    .min(1, 'challengeToken is required'),
})


