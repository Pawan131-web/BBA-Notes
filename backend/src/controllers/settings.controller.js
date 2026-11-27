// controllers/settings.controller.js
// Handlers for public GET /api/settings, admin GET /api/admin/settings, and admin PUT /api/admin/settings/:key.

import prisma from '../lib/prisma.js'
import {
  getMergedSettings,
  getSettingsCached,
  invalidateSettingsCache,
} from '../lib/settings.js'
import { SETTINGS_SCHEMAS } from '../middleware/schemas/settings.schema.js'
import { recordAudit } from '../lib/audit.js'

function formatIssues(issues) {
  return issues.reduce((acc, issue) => {
    const key = issue.path.join('.') || '_root'
    acc[key] = issue.message
    return acc
  }, {})
}

// GET /api/settings (public)
export async function getPublicSettings(_req, res, next) {
  try {
    const settings = await getSettingsCached()
    return res.status(200).json({ data: settings })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/settings
export async function getAdminSettings(_req, res, next) {
  try {
    const settings = await getMergedSettings()
    return res.status(200).json({ data: settings })
  } catch (err) {
    next(err)
  }
}

// PUT /api/admin/settings/:key
export async function updateAdminSetting(req, res, next) {
  try {
    const { key } = req.params
    const schema = SETTINGS_SCHEMAS[key]

    if (!schema) {
      return res.status(400).json({ error: 'Invalid setting key' })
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
      where: { key },
      create: { key, value: result.data },
      update: { value: result.data },
    })

    invalidateSettingsCache()

    await recordAudit(req, {
      action: 'update',
      entity: 'setting',
      entityId: key,
      summary: `Updated site setting "${key}"`,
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
