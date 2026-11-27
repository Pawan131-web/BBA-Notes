// controllers/admin.export.controller.js
// Handles GET /api/admin/export/content.
// Streams a JSON file containing subjects, units, resources, notices, and settings.
// NEVER exports users or messages.
// Rate limited and audit logged.

import prisma from '../lib/prisma.js'
import { getMergedSettings } from '../lib/settings.js'
import { recordAudit } from '../lib/audit.js'

export async function exportContent(req, res, next) {
  try {
    const filename = `bbaeasynotes-content-${new Date().toISOString().slice(0, 10)}.json`

    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`)

    // Audit log before/at export
    await recordAudit(req, {
      action: 'export',
      entity: 'content',
      entityId: null,
      summary: 'Exported content JSON',
    })

    const [subjects, units, resources, notices, settings] = await Promise.all([
      prisma.subject.findMany({
        orderBy: [{ semester: 'asc' }, { sortOrder: 'asc' }, { name: 'asc' }, { id: 'asc' }],
      }),
      prisma.unit.findMany({
        orderBy: [{ subjectId: 'asc' }, { unitNumber: 'asc' }, { id: 'asc' }],
      }),
      prisma.resource.findMany({
        orderBy: [{ subjectId: 'asc' }, { createdAt: 'desc' }, { id: 'desc' }],
      }),
      prisma.notice.findMany({
        orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }, { id: 'desc' }],
      }),
      getMergedSettings(),
    ])

    // Stream out JSON chunks
    res.write('{\n')
    res.write(`  "exportedAt": ${JSON.stringify(new Date().toISOString())},\n`)
    res.write(`  "subjects": ${JSON.stringify(subjects, null, 2)},\n`)
    res.write(`  "units": ${JSON.stringify(units, null, 2)},\n`)
    res.write(`  "resources": ${JSON.stringify(resources, null, 2)},\n`)
    res.write(`  "notices": ${JSON.stringify(notices, null, 2)},\n`)
    res.write(`  "settings": ${JSON.stringify(settings, null, 2)}\n`)
    res.write('}\n')
    res.end()
  } catch (err) {
    next(err)
  }
}
