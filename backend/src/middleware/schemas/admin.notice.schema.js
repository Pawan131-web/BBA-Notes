// middleware/schemas/admin.notice.schema.js
// Zod schemas for /api/admin/notices endpoints.

import { z } from 'zod'
import { httpUrlSchema } from './admin.common.schema.js'
import { ALLOWED_NOTICE_TAGS } from '../../constants/notices.js'

const noticeTypeSchema = z.enum(['notice', 'story'], {
  error: 'type must be "notice" or "story"',
})

export const noticeTagSchema = z
  .enum(ALLOWED_NOTICE_TAGS, {
    error: `tag must be one of: ${ALLOWED_NOTICE_TAGS.join(', ')}`,
  })
  .nullable()
  .optional()

const NOTICE_IMAGE_RELATIVE_REGEX = /^\/notices\/[A-Za-z0-9._-]+\.(webp|png|jpg|jpeg|svg)$/
const NOTICE_VIDEO_RELATIVE_REGEX = /^\/videos\/[A-Za-z0-9._-]+\.(mp4|webm)$/

export const noticeVideoUrlSchema = z
  .string({ error: 'videoUrl must be a string' })
  .trim()
  .max(500, 'videoUrl must be 500 characters or fewer')
  .refine((val) => {
    if (val.includes('..')) return false
    if (val.startsWith('/videos/')) {
      if (val.includes('//')) return false
      return NOTICE_VIDEO_RELATIVE_REGEX.test(val)
    }
    if (val.startsWith('http://') || val.startsWith('https://')) {
      try {
        const parsed = new URL(val)
        return parsed.protocol === 'http:' || parsed.protocol === 'https:'
      } catch {
        return false
      }
    }
    return false
  }, 'videoUrl must be a valid URL or site-relative path matching /videos/<filename>.(mp4|webm)')

export const noticeImageUrlSchema = z
  .string({ error: 'imageUrl must be a string' })
  .trim()
  .max(500, 'imageUrl must be 500 characters or fewer')
  .refine((val) => {
    // Disallow path traversal
    if (val.includes('..')) {
      return false
    }

    // Site-relative path matching ^/notices/[A-Za-z0-9._-]+\.(webp|png|jpg|jpeg|svg)$
    if (val.startsWith('/notices/')) {
      if (val.includes('//')) {
        return false
      }
      return NOTICE_IMAGE_RELATIVE_REGEX.test(val)
    }

    // https address
    if (val.startsWith('https://')) {
      try {
        const parsed = new URL(val)
        if (parsed.protocol !== 'https:') {
          return false
        }
        if (parsed.pathname.includes('//')) {
          return false
        }
        return true
      } catch {
        return false
      }
    }

    return false
  }, 'imageUrl must be a valid https URL or a site-relative path matching /notices/<filename>.(webp|png|jpg|jpeg|svg) with no ".." or double slashes')

export const createNoticeSchema = z.strictObject({
  title: z
    .string({ error: 'title is required' })
    .trim()
    .min(1, 'title is required')
    .max(200, 'title must be 200 characters or fewer'),

  body: z
    .string({ error: 'body must be a string' })
    .trim()
    .max(5000, 'body must be 5000 characters or fewer')
    .nullable()
    .optional(),

  imageUrl: noticeImageUrlSchema.nullable().optional(),

  videoUrl: noticeVideoUrlSchema.nullable().optional(),

  type: noticeTypeSchema.optional().default('notice'),

  tag: noticeTagSchema,

  isPinned: z
    .boolean({ error: 'isPinned must be a boolean' })
    .optional()
    .default(false),

  isPublished: z
    .boolean({ error: 'isPublished must be a boolean' })
    .optional()
    .default(false),
})

export const updateNoticeSchema = z
  .strictObject({
    title: z
      .string({ error: 'title must be a string' })
      .trim()
      .min(1, 'title cannot be empty')
      .max(200, 'title must be 200 characters or fewer')
      .optional(),

    body: z
      .string({ error: 'body must be a string' })
      .trim()
      .max(5000, 'body must be 5000 characters or fewer')
      .nullable()
      .optional(),

    imageUrl: noticeImageUrlSchema.nullable().optional(),

    videoUrl: noticeVideoUrlSchema.nullable().optional(),

    type: noticeTypeSchema.optional(),

    tag: noticeTagSchema,

    isPinned: z
      .boolean({ error: 'isPinned must be a boolean' })
      .optional(),

    isPublished: z
      .boolean({ error: 'isPublished must be a boolean' })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  })

