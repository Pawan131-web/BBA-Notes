#!/usr/bin/env node
// scripts/importBooks.js
// Imports confirmed TU syllabus subjects from content/tu/subjects-final.json into syllabus order.
// Usage:
//   npm run import-books -- --dry-run
//   npm run import-books -- --overwrite
//   npm run import-books -- --dry-run --overwrite

import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { z } from 'zod'
import prisma from '../src/lib/prisma.js'

// ─── Validation matching Admin Subject API ────────────────────────────────────

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const subjectImportSchema = z.object({
  semester: z.number().int().min(1).max(8),
  order: z.number().int().min(1),
  name: z.string().trim().min(1).max(200),
  slug: z.string().trim().min(3).max(80).regex(slugRegex),
  courseCode: z.string().trim().max(50).nullable().optional(),
  creditHours: z.number().int().min(1).max(20).nullable().optional(),
  domain: z.string().trim().max(100).nullable().optional(),
  excludeFromLibrary: z.boolean().optional(),
})

// ─── Argument parsing ─────────────────────────────────────────────────────────

const args = process.argv.slice(2)
const isDryRun = args.includes('--dry-run')
const isOverwrite = args.includes('--overwrite')

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('================================================================')
  console.log(`TU Books Import Script ${isDryRun ? '[DRY RUN MODE]' : '[LIVE EXECUTION]'}`)
  console.log(`Overwrite existing: ${isOverwrite ? 'YES' : 'NO'}`)
  console.log('================================================================\n')

  // 1. Locate and load content/tu/subjects-final.json
  const candidatePaths = [
    path.resolve(process.cwd(), 'content/tu/subjects-final.json'),
    path.resolve(process.cwd(), '../content/tu/subjects-final.json'),
    path.resolve(import.meta.dirname, '../../content/tu/subjects-final.json'),
  ]

  const jsonFilePath = candidatePaths.find((p) => fs.existsSync(p))
  if (!jsonFilePath) {
    console.error('[ERROR] Could not find content/tu/subjects-final.json')
    console.error('Looked in:\n' + candidatePaths.map((p) => `  - ${p}`).join('\n'))
    process.exit(1)
  }

  console.log(`Loaded file: ${jsonFilePath}`)
  const rawData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'))
  const rawSubjects = rawData.subjects || []
  console.log(`Found ${rawSubjects.length} total subjects in JSON file.`)

  // 2. Validate all subjects with Admin API constraints
  console.log('Validating data format...')
  const validatedItems = []
  const excludedItems = []

  for (let i = 0; i < rawSubjects.length; i++) {
    const raw = rawSubjects[i]
    const parsed = subjectImportSchema.safeParse(raw)
    if (!parsed.success) {
      console.error(`[ERROR] Subject #${i + 1} ("${raw?.name || raw?.slug}") failed validation:`)
      console.error(parsed.error.format())
      process.exit(1)
    }

    if (raw.excludeFromLibrary === true) {
      excludedItems.push(parsed.data)
    } else {
      validatedItems.push(parsed.data)
    }
  }

  console.log(`Validation passed.`)
  console.log(`- Excluded from library: ${excludedItems.length} (${excludedItems.map((e) => e.name).join(', ')})`)
  console.log(`- Active subjects to import: ${validatedItems.length}\n`)

  // 3. Find Tribhuvan University record in DB
  const university = await prisma.university.findFirst({
    where: {
      OR: [
        { slug: 'tu' },
        { slug: 'tribhuvan-university' },
        { shortName: { equals: 'tu', mode: 'insensitive' } },
        { name: { contains: 'Tribhuvan', mode: 'insensitive' } },
        { name: { contains: 'Tribhuwan', mode: 'insensitive' } },
      ],
    },
  })

  if (!university) {
    console.error('[ERROR] Tribhuvan University not found in database.')
    process.exit(1)
  }

  console.log(`Target university: "${university.name}" (ID: ${university.id}, slug: "${university.slug}")`)

  // 4. Calculate sortOrder (10, 20, 30...) per semester in syllabus order
  const semesterGroups = new Map()
  for (let sem = 1; sem <= 8; sem++) {
    semesterGroups.set(sem, [])
  }

  for (const item of validatedItems) {
    semesterGroups.get(item.semester).push(item)
  }

  // Ensure each semester's subjects are naturally ordered by their syllabus appearance
  const plannedSubjects = []
  for (let sem = 1; sem <= 8; sem++) {
    const list = semesterGroups.get(sem)
    list.forEach((subject, idx) => {
      const sortOrder = (idx + 1) * 10
      if (sortOrder > 999) {
        throw new Error(`sortOrder exceeds 999 for ${subject.slug}`)
      }
      plannedSubjects.push({
        universityId: university.id,
        semester: subject.semester,
        name: subject.name,
        slug: subject.slug,
        courseCode: subject.courseCode || null,
        creditHours: subject.creditHours || null,
        domain: subject.domain || null,
        sortOrder,
        isPublished: true,
      })
    })
  }

  // 5. Query existing subjects under this university in DB
  const existingDbSubjects = await prisma.subject.findMany({
    where: { universityId: university.id },
    include: {
      _count: {
        select: {
          units: true,
          resources: true,
        },
      },
    },
  })

  const existingMap = new Map()
  for (const s of existingDbSubjects) {
    existingMap.set(s.slug, s)
  }

  // Check for stale subjects in DB (subjects under TU not in confirmed final list)
  const allJsonSlugs = new Set(rawSubjects.map((s) => s.slug))
  const staleSubjects = existingDbSubjects.filter((s) => !allJsonSlugs.has(s.slug))

  if (staleSubjects.length > 0) {
    console.log(`\n----------------------------------------------------------------`)
    console.log(`STALE SUBJECTS DETECTED in DB (${staleSubjects.length}):`)
    console.log(`(These subjects exist in DB under TU but are not in the final syllabus list.`)
    console.log(` They are NOT deleted or unpublished.)`)
    for (const s of staleSubjects) {
      console.log(`  - [STALE] slug: "${s.slug}", name: "${s.name}", units: ${s._count.units}, resources: ${s._count.resources}`)
    }
    console.log(`----------------------------------------------------------------\n`)
  } else {
    console.log(`Stale subjects check: 0 stale subjects in DB.`)
  }

  // Categorize actions
  const toCreate = []
  const toUpdate = []
  const toSkip = []

  for (const p of plannedSubjects) {
    const existing = existingMap.get(p.slug)
    if (!existing) {
      toCreate.push(p)
    } else {
      if (isOverwrite) {
        toUpdate.push({ planned: p, existing })
      } else {
        toSkip.push({ planned: p, existing })
      }
    }
  }

  console.log('\n--- Action Plan Summary ---')
  console.log(`Total subjects in confirmed list: ${rawSubjects.length}`)
  console.log(`Excluded from library (practicum/project/internship): ${excludedItems.length}`)
  console.log(`Active subjects to import: ${plannedSubjects.length}`)
  console.log(`Existing in DB: ${existingDbSubjects.length}`)
  console.log(`New subjects to CREATE: ${toCreate.length}`)
  console.log(`Existing subjects to UPDATE (--overwrite): ${toUpdate.length}`)
  console.log(`Existing subjects to SKIP (no --overwrite): ${toSkip.length}`)
  console.log('---------------------------\n')

  // Print breakdown per semester
  console.log('Semester breakdown:')
  for (let sem = 1; sem <= 8; sem++) {
    const items = plannedSubjects.filter((p) => p.semester === sem)
    console.log(`  Semester ${sem}: ${items.length} subjects (sortOrder ${items[0]?.sortOrder || 0} to ${items[items.length - 1]?.sortOrder || 0})`)
  }

  if (isDryRun) {
    console.log('\n================================================================')
    console.log('[DRY RUN COMPLETE] Zero database modifications performed.')
    console.log('Run without --dry-run to commit changes to the database.')
    console.log('================================================================')
    await prisma.$disconnect()
    process.exit(0)
  }

  // 6. Execute Live DB Writes
  console.log('\nExecuting database transactions...')

  // Create new subjects
  let createdCount = 0
  for (const item of toCreate) {
    await prisma.subject.create({
      data: {
        universityId: item.universityId,
        semester: item.semester,
        name: item.name,
        slug: item.slug,
        courseCode: item.courseCode,
        creditHours: item.creditHours,
        domain: item.domain,
        sortOrder: item.sortOrder,
        isPublished: true,
      },
    })
    createdCount++
  }

  // Update existing subjects (only if --overwrite)
  let updatedCount = 0
  for (const { planned, existing } of toUpdate) {
    await prisma.subject.update({
      where: { id: existing.id },
      data: {
        semester: planned.semester,
        name: planned.name,
        courseCode: planned.courseCode,
        creditHours: planned.creditHours,
        domain: planned.domain,
        sortOrder: planned.sortOrder,
      },
    })
    updatedCount++
  }

  console.log('\n================================================================')
  console.log('IMPORT COMPLETE:')
  console.log(`  Created: ${createdCount} subjects`)
  console.log(`  Updated: ${updatedCount} subjects`)
  console.log(`  Skipped: ${toSkip.length} subjects`)
  console.log('================================================================')

  await prisma.$disconnect()
  process.exit(0)
}

main().catch(async (err) => {
  console.error('[FATAL] import-books failed:', err)
  await prisma.$disconnect()
  process.exit(1)
})
