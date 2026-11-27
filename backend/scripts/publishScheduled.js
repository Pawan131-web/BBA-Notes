#!/usr/bin/env node
// scripts/publishScheduled.js
// Runs every 5 minutes (meant for a cron job).
// Sets isPublished true where publishAt is in the past and isPublished is false,
// clears publishAt, and writes an audit entry per unit.

import 'dotenv/config'
import prisma from '../src/lib/prisma.js'
import { recordAudit } from '../src/lib/audit.js'

async function main() {
  const now = new Date()

  const pendingUnits = await prisma.unit.findMany({
    where: {
      isPublished: false,
      publishAt: { lte: now },
    },
    include: {
      subject: {
        select: { slug: true },
      },
    },
  })

  let count = 0
  for (const unit of pendingUnits) {
    await prisma.unit.update({
      where: { id: unit.id },
      data: {
        isPublished: true,
        publishAt: null,
      },
    })

    const subjectSlug = unit.subject?.slug || `subject #${unit.subjectId}`
    await recordAudit(null, {
      action: 'publish',
      entity: 'unit',
      entityId: unit.id,
      summary: `Published unit ${unit.unitNumber} of ${subjectSlug}`,
    })
    count++
  }

  console.log(`Published ${count} scheduled unit(s)`)
  await prisma.$disconnect()
  process.exit(0)
}

main().catch(async (err) => {
  console.error('[publish-scheduled] Error:', err?.message || 'Failed')
  await prisma.$disconnect().catch(() => {})
  process.exit(1)
})
