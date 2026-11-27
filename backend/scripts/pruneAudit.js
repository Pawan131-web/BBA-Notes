#!/usr/bin/env node
// scripts/pruneAudit.js
// Deletes audit log records older than 365 days and prints only the count.

import 'dotenv/config'
import prisma from '../src/lib/prisma.js'

async function main() {
  const cutoff = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000)
  const result = await prisma.auditLog.deleteMany({
    where: {
      createdAt: { lt: cutoff },
    },
  })
  console.log(result.count)
  await prisma.$disconnect()
  process.exit(0)
}

main().catch(async (err) => {
  console.error('[prune-audit] Error:', err?.message || 'Failed')
  await prisma.$disconnect().catch(() => {})
  process.exit(1)
})
