// middleware/schemas/content.schema.js
// Strict Zod schemas for editable content blocks across bbaeasynotes.
// Plain text only (no HTML tags), sensible lengths, bounded arrays, valid links.

import { z } from 'zod'

const noHtmlString = (min, max, label = 'Field') => {
  let s = z.string({ error: `${label} must be a string` }).trim()
  if (min > 0) {
    s = s.min(min, `${label} cannot be empty`)
  }
  s = s.max(max, `${label} must be ${max} characters or fewer`)
  return s.refine((val) => !/<[^>]*>/i.test(val), {
    message: `${label} must not contain HTML tags`,
  })
}

const pathOrHttpsUrl = (max = 300, label = 'URL') =>
  z
    .string({ error: `${label} must be a string` })
    .trim()
    .min(1, `${label} cannot be empty`)
    .max(max, `${label} must be ${max} characters or fewer`)
    .refine((val) => {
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
    }, `${label} must be a path starting with / or an https URL`)

// ─── 1. content.hero ──────────────────────────────────────────────────────────

export const heroContentSchema = z.strictObject({
  title: noHtmlString(1, 100, 'title'),
  subtitle: noHtmlString(1, 300, 'subtitle'),
  popularSubjects: z
    .array(
      z.strictObject({
        label: noHtmlString(1, 100, 'label'),
        href: pathOrHttpsUrl(300, 'href'),
      }),
    )
    .max(8, 'popularSubjects cannot exceed 8 items'),
  cards: z
    .array(
      z.strictObject({
        id: noHtmlString(1, 50, 'id'),
        title: noHtmlString(1, 100, 'title'),
        description: noHtmlString(1, 300, 'description'),
        image: pathOrHttpsUrl(300, 'image'),
      }),
    )
    .max(8, 'cards cannot exceed 8 items'),
})

// ─── 2. content.studyResources ────────────────────────────────────────────────

export const studyResourcesContentSchema = z.strictObject({
  tag: noHtmlString(1, 100, 'tag'),
  title: noHtmlString(1, 100, 'title'),
  cards: z
    .array(
      z.strictObject({
        id: noHtmlString(1, 50, 'id'),
        title: noHtmlString(1, 100, 'title'),
        tag: noHtmlString(1, 100, 'tag'),
        headline: noHtmlString(1, 100, 'headline'),
        subhead: noHtmlString(1, 300, 'subhead'),
        quote: noHtmlString(1, 300, 'quote'),
        badges: z.array(noHtmlString(1, 50, 'badge')).max(6, 'badges cannot exceed 6 items'),
        image: pathOrHttpsUrl(300, 'image'),
        imageBadgeTitle: noHtmlString(1, 100, 'imageBadgeTitle'),
        imageBadgeSubtitle: noHtmlString(1, 100, 'imageBadgeSubtitle'),
        href: pathOrHttpsUrl(300, 'href'),
        cta: noHtmlString(1, 100, 'cta'),
      }),
    )
    .max(8, 'cards cannot exceed 8 items'),
})

// ─── 3. content.bbaGlance ─────────────────────────────────────────────────────

export const bbaGlanceContentSchema = z.strictObject({
  heading: noHtmlString(1, 100, 'heading'),
  description: noHtmlString(1, 300, 'description'),
  image: pathOrHttpsUrl(300, 'image'),
  items: z
    .array(
      z.strictObject({
        key: noHtmlString(1, 50, 'key'),
        label: noHtmlString(1, 100, 'label'),
        subtitle: noHtmlString(1, 100, 'subtitle'),
        description: noHtmlString(1, 300, 'description'),
        icon: noHtmlString(1, 50, 'icon'),
        href: pathOrHttpsUrl(300, 'href'),
        hasActionArrow: z.boolean().optional().default(false),
      }),
    )
    .max(8, 'items cannot exceed 8 items'),
})

// ─── 4. content.beforeYouStart ────────────────────────────────────────────────

export const beforeYouStartContentSchema = z.strictObject({
  tag: noHtmlString(1, 100, 'tag'),
  heading: noHtmlString(1, 100, 'heading'),
  subheading: noHtmlString(1, 300, 'subheading'),
  showcaseSlides: z
    .array(
      z.strictObject({
        id: noHtmlString(1, 50, 'id'),
        tag: noHtmlString(1, 100, 'tag'),
        badgeColor: noHtmlString(1, 50, 'badgeColor'),
        title: noHtmlString(1, 100, 'title'),
        description: noHtmlString(1, 300, 'description'),
        stats: noHtmlString(1, 100, 'stats'),
        accentImage: pathOrHttpsUrl(300, 'accentImage'),
        accentLabel: noHtmlString(1, 100, 'accentLabel'),
      }),
    )
    .max(6, 'showcaseSlides cannot exceed 6 items'),
  faqs: z
    .array(
      z.strictObject({
        id: noHtmlString(1, 50, 'id'),
        qNum: noHtmlString(1, 20, 'qNum'),
        theme: noHtmlString(1, 100, 'theme'),
        tag: noHtmlString(1, 50, 'tag'),
        studentQuery: noHtmlString(1, 300, 'studentQuery'),
        question: noHtmlString(1, 200, 'question'),
        answer: noHtmlString(1, 800, 'answer'),
        highlights: z.array(noHtmlString(1, 100, 'highlight')).max(6, 'highlights cannot exceed 6 items'),
      }),
    )
    .max(12, 'faqs cannot exceed 12 items'),
})

// ─── 5. content.about ─────────────────────────────────────────────────────────

export const aboutContentSchema = z.strictObject({
  heading: noHtmlString(1, 100, 'heading'),
  subheading: noHtmlString(1, 300, 'subheading'),
  stats: z
    .array(
      z.strictObject({
        number: noHtmlString(1, 50, 'number'),
        label: noHtmlString(1, 100, 'label'),
      }),
    )
    .max(6, 'stats cannot exceed 6 items'),
  philosophies: z
    .array(
      z.strictObject({
        icon: pathOrHttpsUrl(300, 'icon'),
        title: noHtmlString(1, 100, 'title'),
        subtitle: noHtmlString(1, 100, 'subtitle'),
        description: noHtmlString(1, 800, 'description'),
      }),
    )
    .max(6, 'philosophies cannot exceed 6 items'),
  policies: z
    .array(
      z.strictObject({
        number: noHtmlString(1, 20, 'number'),
        title: noHtmlString(1, 100, 'title'),
        subtitle: noHtmlString(1, 100, 'subtitle'),
        summary: noHtmlString(1, 800, 'summary'),
        clauses: z.array(noHtmlString(1, 800, 'clause')).max(8, 'clauses cannot exceed 8 items'),
      }),
    )
    .max(8, 'policies cannot exceed 8 items'),
})

// ─── 6. content.cta ───────────────────────────────────────────────────────────

export const ctaContentSchema = z.strictObject({
  title: noHtmlString(1, 100, 'title'),
  subtitle: noHtmlString(1, 300, 'subtitle'),
  primaryCta: z.strictObject({
    label: noHtmlString(1, 50, 'label'),
    href: pathOrHttpsUrl(300, 'href'),
  }),
  secondaryCta: z.strictObject({
    label: noHtmlString(1, 50, 'label'),
    href: pathOrHttpsUrl(300, 'href'),
  }),
})

// ─── 7. content.practiceTests ─────────────────────────────────────────────────

export const practiceTestsContentSchema = z.strictObject({
  title: noHtmlString(1, 100, 'title'),
  badge: noHtmlString(1, 50, 'badge'),
  description: noHtmlString(1, 300, 'description'),
  checklist: z
    .array(noHtmlString(1, 100, 'checklist item'))
    .max(6, 'checklist cannot exceed 6 items'),
  buttonText: noHtmlString(1, 50, 'buttonText'),
  mockup: z.strictObject({
    subjectLabel: noHtmlString(1, 100, 'subjectLabel'),
    statusText: noHtmlString(1, 100, 'statusText'),
    questionText: noHtmlString(1, 300, 'questionText'),
    options: z
      .array(
        z.strictObject({
          id: noHtmlString(1, 10, 'id'),
          text: noHtmlString(1, 100, 'text'),
        }),
      )
      .max(6, 'options cannot exceed 6 items'),
    hint: noHtmlString(1, 100, 'hint'),
  }),
})

// ─── 8. content.footer ────────────────────────────────────────────────────────

export const footerContentSchema = z.strictObject({
  mission: noHtmlString(1, 800, 'mission'),
  locationLines: z
    .array(noHtmlString(1, 100, 'locationLine'))
    .max(5, 'locationLines cannot exceed 5 items'),
  phone: noHtmlString(1, 50, 'phone'),
  linkGroups: z
    .array(
      z.strictObject({
        title: noHtmlString(1, 50, 'title'),
        links: z
          .array(
            z.strictObject({
              name: noHtmlString(1, 50, 'name'),
              href: pathOrHttpsUrl(300, 'href'),
              opensNoticeBoard: z.boolean().optional().default(false),
            }),
          )
          .max(12, 'links cannot exceed 12 items'),
      }),
    )
    .max(5, 'linkGroups cannot exceed 5 items'),
  legalLinks: z
    .array(
      z.strictObject({
        name: noHtmlString(1, 50, 'name'),
        href: pathOrHttpsUrl(300, 'href'),
      }),
    )
    .max(6, 'legalLinks cannot exceed 6 items'),
  copyright: noHtmlString(1, 100, 'copyright'),
})

// ─── 9. content.bbaInfo ───────────────────────────────────────────────────────

export const bbaInfoContentSchema = z.strictObject({
  heading: noHtmlString(1, 100, 'heading'),
  subheading: noHtmlString(1, 300, 'subheading'),
  paragraphs: z
    .array(noHtmlString(1, 800, 'paragraph'))
    .max(6, 'paragraphs cannot exceed 6 items'),
  highlights: z
    .array(
      z.strictObject({
        title: noHtmlString(1, 100, 'title'),
        category: noHtmlString(1, 100, 'category'),
        description: noHtmlString(1, 800, 'description'),
      }),
    )
    .max(8, 'highlights cannot exceed 8 items'),
})

// ─── Content Schemas Map & Keys ───────────────────────────────────────────────

export const CONTENT_SCHEMAS = {
  'content.hero': heroContentSchema,
  'content.studyResources': studyResourcesContentSchema,
  'content.bbaGlance': bbaGlanceContentSchema,
  'content.beforeYouStart': beforeYouStartContentSchema,
  'content.about': aboutContentSchema,
  'content.cta': ctaContentSchema,
  'content.practiceTests': practiceTestsContentSchema,
  'content.footer': footerContentSchema,
  'content.bbaInfo': bbaInfoContentSchema,
}

export const CONTENT_KEYS = Object.keys(CONTENT_SCHEMAS)
export const CONTENT_SHORT_KEYS = CONTENT_KEYS.map((k) => k.replace(/^content\./, ''))
export const ALL_ALLOWED_CONTENT_KEYS = [...CONTENT_KEYS, ...CONTENT_SHORT_KEYS]

export function normalizeContentKey(key) {
  if (typeof key !== 'string') return ''
  return key.startsWith('content.') ? key : `content.${key}`
}

export const contentKeyParamSchema = z.strictObject({
  key: z.enum(ALL_ALLOWED_CONTENT_KEYS, {
    error: `key must be one of: ${ALL_ALLOWED_CONTENT_KEYS.join(', ')}`,
  }),
})
