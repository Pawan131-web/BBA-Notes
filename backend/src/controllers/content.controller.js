// controllers/content.controller.js
// Handlers for public GET /api/content, admin GET /api/admin/content/:key,
// admin PUT /api/admin/content/:key, and admin DELETE /api/admin/content/:key.

import prisma from '../lib/prisma.js'
import {
  CONTENT_SCHEMAS,
  CONTENT_KEYS,
  normalizeContentKey,
} from '../middleware/schemas/content.schema.js'
import { recordAudit } from '../lib/audit.js'

function formatIssues(issues) {
  return issues.reduce((acc, issue) => {
    const key = issue.path.join('.') || '_root'
    acc[key] = issue.message
    return acc
  }, {})
}

// GET /api/content (public)
// Returns saved content blocks only (an empty object when none were edited).
export async function getPublicContent(_req, res, next) {
  try {
    const records = await prisma.siteSetting.findMany({
      where: { key: { in: CONTENT_KEYS } },
    })

    const data = {}
    for (const r of records) {
      data[r.key] = r.value
    }

    return res.status(200).json({ data })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/content/:key
// Returns the saved value for the content block or null if unedited.
export async function getAdminContent(req, res, next) {
  try {
    const { key } = req.params
    const normalizedKey = normalizeContentKey(key)

    if (!CONTENT_SCHEMAS[normalizedKey]) {
      return res.status(400).json({ error: 'Invalid content block key' })
    }

    const row = await prisma.siteSetting.findUnique({
      where: { key: normalizedKey },
    })

    return res.status(200).json({ data: row ? row.value : null })
  } catch (err) {
    next(err)
  }
}

// PUT /api/admin/content/:key
// Validates and saves a content block, writes a short audit log summary.
export async function updateAdminContent(req, res, next) {
  try {
    const { key } = req.params
    const normalizedKey = normalizeContentKey(key)
    const schema = CONTENT_SCHEMAS[normalizedKey]

    if (!schema) {
      return res.status(400).json({ error: 'Invalid content block key' })
    }

    const input = req.body === undefined ? {} : req.body
    const result = schema.safeParse(input)

    if (!result.success) {
      return res.status(400).json({
        error: 'Validation failed',
        fields: formatIssues(result.error.issues),
      })
    }

    const saved = await prisma.siteSetting.upsert({
      where: { key: normalizedKey },
      create: { key: normalizedKey, value: result.data },
      update: { value: result.data },
    })

    await recordAudit(req, {
      action: 'update',
      entity: 'content_block',
      entityId: normalizedKey,
      summary: `Updated content block "${normalizedKey}"`,
    })

    return res.status(200).json({
      data: {
        key: saved.key,
        value: saved.value,
      },
    })
  } catch (err) {
    next(err)
  }
}

// DELETE /api/admin/content/:key
// Resets the content block to built-in default by removing the database record.
export async function deleteAdminContent(req, res, next) {
  try {
    const { key } = req.params
    const normalizedKey = normalizeContentKey(key)

    if (!CONTENT_SCHEMAS[normalizedKey]) {
      return res.status(400).json({ error: 'Invalid content block key' })
    }

    await prisma.siteSetting.deleteMany({
      where: { key: normalizedKey },
    })

    await recordAudit(req, {
      action: 'delete',
      entity: 'content_block',
      entityId: normalizedKey,
      summary: `Reset content block "${normalizedKey}" to default`,
    })

    return res.status(200).json({
      data: {
        message: `Reset content block "${normalizedKey}" to default`,
      },
    })
  } catch (err) {
    next(err)
  }
}
