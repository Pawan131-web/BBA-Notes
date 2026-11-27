// middleware/schemas/message.schema.js
// Strict Zod schema for the POST /api/messages request body.
// Rejects unknown fields beyond type, name, email, message, and optional honeypot website.

import { z } from 'zod'

export const messageSchema = z.strictObject({
  type: z.enum(['contact', 'request'], {
    error: 'type must be "contact" or "request"',
  }),

  name: z
    .string({ error: 'name is required' })
    .trim()
    .min(2, 'name must be at least 2 characters')
    .max(80, 'name must be 80 characters or fewer'),

  email: z
    .string({ error: 'email is required' })
    .trim()
    .email('email must be a valid email address')
    .max(120, 'email must be 120 characters or fewer'),

  message: z
    .string({ error: 'message is required' })
    .trim()
    .min(10, 'message must be at least 10 characters')
    .max(2000, 'message must be 2000 characters or fewer'),

  // Honeypot — optional, default empty string; bots fill it, humans don't
  website: z.string({ error: 'website must be a string' }).optional().default(''),
})
