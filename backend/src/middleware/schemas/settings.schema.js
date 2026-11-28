// middleware/schemas/settings.schema.js
// Zod schemas and default values for site settings.

import { z } from 'zod'

export const announcementSchema = z.strictObject({
  enabled: z.boolean({ error: 'enabled must be a boolean' }),
  text: z
    .string({ error: 'text must be a string' })
    .trim()
    .max(160, 'text must be 160 characters or fewer'),
  linkUrl: z
    .string({ error: 'linkUrl must be a string' })
    .trim()
    .max(500, 'linkUrl must be 500 characters or fewer')
    .refine((val) => {
      if (!val) return true
      if (val.startsWith('/')) return true
      if (val.startsWith('https://')) {
        try {
          const u = new URL(val)
          return u.protocol === 'https:'
        } catch {
          return false
        }
      }
      return false
    }, 'linkUrl must be a path starting with / or an https URL')
    .nullable()
    .optional(),
})

const httpsOnlyUrl = z
  .string({ error: 'URL must be a string' })
  .trim()
  .max(300, 'URL must be 300 characters or fewer')
  .refine((val) => {
    if (!val) return true
    if (!val.startsWith('https://')) return false
    try {
      const u = new URL(val)
      return u.protocol === 'https:'
    } catch {
      return false
    }
  }, 'URL must be an https URL')
  .nullable()
  .optional()

export const contactSchema = z.strictObject({
  email: z
    .string({ error: 'email must be a string' })
    .trim()
    .max(200, 'email must be 200 characters or fewer')
    .refine((val) => {
      if (!val) return true
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
    }, 'email must be a valid email')
    .nullable()
    .optional(),
  secondaryEmail: z
    .string({ error: 'secondaryEmail must be a string' })
    .trim()
    .max(200, 'secondaryEmail must be 200 characters or fewer')
    .refine((val) => {
      if (!val) return true
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
    }, 'secondaryEmail must be a valid email')
    .nullable()
    .optional(),
  telegramUrl: httpsOnlyUrl,
  whatsappUrl: httpsOnlyUrl,
  facebookUrl: httpsOnlyUrl,
  instagramUrl: httpsOnlyUrl,
  youtubeUrl: httpsOnlyUrl,
})

export const featureFlagsSchema = z.strictObject({
  contactFormEnabled: z.boolean({ error: 'contactFormEnabled must be a boolean' }).default(true),
  requestFormEnabled: z.boolean({ error: 'requestFormEnabled must be a boolean' }).default(true),
  analyticsEnabled: z.boolean({ error: 'analyticsEnabled must be a boolean' }).default(true),
})

// ─── New Settings Schemas ─────────────────────────────────────────────────────

export const pageFlagsSchema = z.strictObject({
  community: z.boolean({ error: 'community must be a boolean' }).default(true),
  support: z.boolean({ error: 'support must be a boolean' }).default(false),
  results: z.boolean({ error: 'results must be a boolean' }).default(true),
  noticeBoard: z.boolean({ error: 'noticeBoard must be a boolean' }).default(true),
})

export const maintenanceSchema = z.strictObject({
  enabled: z.boolean({ error: 'enabled must be a boolean' }).default(false),
  message: z
    .string({ error: 'message must be a string' })
    .trim()
    .max(200, 'message must be 200 characters or fewer')
    .default(''),
  eta: z
    .string({ error: 'eta must be an ISO date string' })
    .datetime({ offset: true, message: 'eta must be a valid ISO date' })
    .nullable()
    .optional()
    .default(null),
})

const homeSectionIdEnum = z.enum([
  'hero',
  'universities',
  'studyResources',
  'noticeBoard',
  'practiceTests',
  'bbaGlance',
  'beforeYouStart',
  'about',
  'cta',
])

export const homeSectionItemSchema = z.strictObject({
  id: homeSectionIdEnum,
  visible: z.boolean({ error: 'visible must be a boolean' }),
  order: z.number({ error: 'order must be an integer' }).int('order must be an integer'),
})

export const homeSectionsSchema = z.strictObject({
  items: z.array(homeSectionItemSchema),
})

const navigationIdEnum = z.enum([
  'library',
  'resources',
  'bbaInfo',
  'colleges',
  'community',
  'aboutUs',
  'search',
  'support',
])

export const navigationSchema = z.strictObject({
  hidden: z.array(navigationIdEnum),
})

export const seoPageItemSchema = z.strictObject({
  path: z
    .string({ error: 'path must be a string' })
    .trim()
    .max(200, 'path must be 200 characters or fewer')
    .refine((val) => val.startsWith('/') && !val.includes('?'), {
      message: 'path must start with / and cannot include query strings',
    }),
  title: z
    .string({ error: 'title must be a string' })
    .trim()
    .max(70, 'title must be 70 characters or fewer'),
  description: z
    .string({ error: 'description must be a string' })
    .trim()
    .max(170, 'description must be 170 characters or fewer'),
  noindex: z.boolean({ error: 'noindex must be a boolean' }),
})

export const seoPagesSchema = z.strictObject({
  pages: z.array(seoPageItemSchema).max(30, 'pages cannot have more than 30 items'),
})

export const bannerSchema = z.strictObject({
  enabled: z.boolean({ error: 'enabled must be a boolean' }),
  text: z
    .string({ error: 'text must be a string' })
    .trim()
    .max(160, 'text must be 160 characters or fewer'),
  linkUrl: z
    .string({ error: 'linkUrl must be a string' })
    .trim()
    .max(500, 'linkUrl must be 500 characters or fewer')
    .refine((val) => {
      if (!val) return true
      if (val.startsWith('/')) return true
      if (val.startsWith('https://')) {
        try {
          const u = new URL(val)
          return u.protocol === 'https:'
        } catch {
          return false
        }
      }
      return false
    }, 'linkUrl must be a path starting with / or an https URL')
    .nullable()
    .optional(),
  tone: z.enum(['info', 'success', 'warning'], {
    error: 'tone must be one of: info, success, warning',
  }),
})

export const DEFAULT_HOME_SECTIONS = [
  { id: 'hero', visible: true, order: 1 },
  { id: 'universities', visible: true, order: 2 },
  { id: 'studyResources', visible: true, order: 3 },
  { id: 'noticeBoard', visible: true, order: 4 },
  { id: 'practiceTests', visible: true, order: 5 },
  { id: 'bbaGlance', visible: true, order: 6 },
  { id: 'beforeYouStart', visible: true, order: 7 },
  { id: 'about', visible: true, order: 8 },
  { id: 'cta', visible: false, order: 9 },
]

export const SETTINGS_DEFAULTS = {
  announcement: {
    enabled: false,
    text: '',
    linkUrl: null,
  },
  contact: {
    email: 'contact.us@bbaeasynotes.com',
    secondaryEmail: 'bbaeasynotess@gmail.com',
    telegramUrl: null,
    whatsappUrl: null,
    facebookUrl: 'https://www.facebook.com/bba.easy.notes/',
    instagramUrl: 'https://www.instagram.com/bbaeasynotes/',
    youtubeUrl: 'https://www.youtube.com/@BBAEasyNotes',
  },
  featureFlags: {
    contactFormEnabled: true,
    requestFormEnabled: true,
    analyticsEnabled: true,
  },
  pageFlags: {
    community: true,
    support: false,
    results: true,
    noticeBoard: true,
  },
  maintenance: {
    enabled: false,
    message: '',
    eta: null,
  },
  homeSections: {
    items: DEFAULT_HOME_SECTIONS,
  },
  navigation: {
    hidden: [],
  },
  seoPages: {
    pages: [],
  },
  banner: {
    enabled: false,
    text: '',
    linkUrl: null,
    tone: 'info',
  },
}

export const SETTINGS_SCHEMAS = {
  announcement: announcementSchema,
  contact: contactSchema,
  featureFlags: featureFlagsSchema,
  pageFlags: pageFlagsSchema,
  maintenance: maintenanceSchema,
  homeSections: homeSectionsSchema,
  navigation: navigationSchema,
  seoPages: seoPagesSchema,
  banner: bannerSchema,
}

export const SETTING_KEYS = [
  'announcement',
  'contact',
  'featureFlags',
  'pageFlags',
  'maintenance',
  'homeSections',
  'navigation',
  'seoPages',
  'banner',
]

export const settingKeyParamSchema = z.strictObject({
  key: z.enum(SETTING_KEYS, {
    error: `key must be one of: ${SETTING_KEYS.join(', ')}`,
  }),
})
