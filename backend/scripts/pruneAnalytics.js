#!/usr/bin/env node
// scripts/pruneAnalytics.js
// Deletes analytics events older than 400 days and prints only the count.

import 'dotenv/config'
import prisma from '../src/lib/prisma.js'

async function main() {
  const cutoff = new Date(Date.now() - 400 * 24 * 60 * 60 * 1000)
  const result = await prisma.analyticsEvent.deleteMany({
    where: {
      createdAt: { lt: cutoff },
    },
  })
  console.log(result.count)
  await prisma.$disconnect()
  process.exit(0)
}

main().catch((err) => {
  console.error('[prune-analytics] Error:', err?.message || 'Failed')
  process.exit(1)
})
