#!/usr/bin/env node
// scripts/importSummaries.js
// Imports subject descriptions and unit outlines from content/tu/summaries.json into existing subjects.
// Usage:
//   npm run import-summaries -- --dry-run
//   npm run import-summaries -- --overwrite
//   npm run import-summaries -- --dry-run --overwrite

import 'dotenv/config'
import dotenv from 'dotenv'
import fs from 'node:fs'
import path from 'node:path'
import { z } from 'zod'
import prisma from '../src/lib/prisma.js'
import {
  subjectDescriptionSchema,
  outlineSchema,
} from '../src/middleware/schemas/admin.subject.schema.js'

// Ensure .env is loaded if script is called from outside backend directory
dotenv.config({ path: path.resolve(import.meta.dirname, '../.env') })

// ─── Argument parsing ─────────────────────────────────────────────────────────

const args = process.argv.slice(2)
const isDryRun = args.includes('--dry-run')
const isOverwrite = args.includes('--overwrite')

// ─── Entry schema ─────────────────────────────────────────────────────────────

const summaryEntrySchema = z.object({
  slug: z.string().trim().min(1),
  description: subjectDescriptionSchema.optional().default(''),
  outline: outlineSchema.optional().default([]),
  needsReview: z.boolean().optional().default(false),
  isProvisional: z.boolean().optional(),
})

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('================================================================')
  console.log(`Subject Summaries Import ${isDryRun ? '[DRY RUN MODE]' : '[LIVE EXECUTION]'}`)
  console.log(`Overwrite existing: ${isOverwrite ? 'YES' : 'NO'}`)
  console.log('================================================================\n')

  // Locate content/tu/summaries.json
  const candidatePaths = [
    path.resolve(process.cwd(), 'content/tu/summaries.json'),
    path.resolve(process.cwd(), '../content/tu/summaries.json'),
    path.resolve(import.meta.dirname, '../../content/tu/summaries.json'),
  ]

  const jsonFilePath = candidatePaths.find((p) => fs.existsSync(p))
  if (!jsonFilePath) {
    console.error('[ERROR] Could not find content/tu/summaries.json')
    process.exit(1)
  }

  let rawEntries
  try {
    rawEntries = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'))
  } catch (err) {
    console.error('[ERROR] Failed to parse summaries.json:', err.message)
    process.exit(1)
  }

  if (!Array.isArray(rawEntries)) {
    console.error('[ERROR] Expected an array in summaries.json')
    process.exit(1)
  }

  // Load existing subjects from DB
  const existingSubjects = await prisma.subject.findMany({
    select: {
      id: true,
      slug: true,
      description: true,
      outline: true,
    },
  })

  const existingMap = new Map(existingSubjects.map((s) => [s.slug, s]))

  let updated = 0
  let skipped = 0
  let missingSlugs = 0
  let failed = 0

  for (const raw of rawEntries) {
    const parsed = summaryEntrySchema.safeParse(raw)
    if (!parsed.success) {
      failed++
      continue
    }

    const entry = parsed.data

    // Skip entries with needsReview
    if (entry.needsReview) {
      skipped++
      continue
    }

    const existing = existingMap.get(entry.slug)
    if (!existing) {
      missingSlugs++
      continue
    }

    const isDescriptionEmpty = !existing.description || existing.description.trim() === ''
    const isOutlineEmpty =
      !existing.outline ||
      (Array.isArray(existing.outline) && existing.outline.length === 0)

    if (isOverwrite) {
      // With --overwrite: replace description and outline only
      try {
        if (!isDryRun) {
          await prisma.subject.update({
            where: { id: existing.id },
            data: {
              description: entry.description,
              outline: entry.outline,
            },
          })
        }
        updated++
      } catch {
        failed++
      }
    } else {
      // Without --overwrite: fill only subjects whose description or outline is empty
      if (isDescriptionEmpty || isOutlineEmpty) {
        const updateData = {}
        if (isDescriptionEmpty) {
          updateData.description = entry.description
        }
        if (isOutlineEmpty) {
          updateData.outline = entry.outline
        }

        try {
          if (!isDryRun) {
            await prisma.subject.update({
              where: { id: existing.id },
              data: updateData,
            })
          }
          updated++
        } catch {
          failed++
        }
      } else {
        skipped++
      }
    }
  }

  console.log('Import summary counts:')
  console.log(`  Updated: ${updated}`)
  console.log(`  Skipped: ${skipped}`)
  console.log(`  Missing slugs: ${missingSlugs}`)
  console.log(`  Failed: ${failed}`)

  if (isDryRun) {
    console.log('\n[DRY RUN COMPLETE] Zero database modifications performed.')
  } else {
    console.log('\n[IMPORT COMPLETE] Database updated successfully.')
  }
}

main()
  .catch((err) => {
    console.error('[FATAL] Import failed:', err.message)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
