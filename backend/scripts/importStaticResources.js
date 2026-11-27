#!/usr/bin/env node
// backend/scripts/importStaticResources.js
// Imports static resources into the database with --dry-run (default) or --apply.

import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import prisma from '../src/lib/prisma.js'
import { recordAudit } from '../src/lib/audit.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const REPO_ROOT = path.resolve(__dirname, '../..')

const STATIC_RESOURCES_PATH = path.resolve(REPO_ROOT, 'content/static-resources.json')
const RESOURCE_ALIASES_PATH = path.resolve(REPO_ROOT, 'content/resource-aliases.json')

const ALLOWED_TYPES = new Set(['syllabus', 'past_paper', 'model_paper', 'student_note'])

const UNIVERSITY_ALIASES = {
  tu: 'tribhuvan-university',
  'tribhuvan-university': 'tribhuvan-university',
  pu: 'pokhara-university',
  'pokhara-university': 'pokhara-university',
  ku: 'kathmandu-university',
  'kathmandu-university': 'kathmandu-university',
  purbanchal: 'purbanchal-university',
  'pu-east': 'purbanchal-university',
  'purbanchal-university': 'purbanchal-university',
}

function normalizeText(text) {
  if (!text || typeof text !== 'string') return ''
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function validateResourceEntry(entry) {
  const errors = []

  if (!entry.type || !ALLOWED_TYPES.has(entry.type)) {
    errors.push(`invalid type "${entry.type}", must be one of: ${Array.from(ALLOWED_TYPES).join(', ')}`)
  }

  if (typeof entry.title !== 'string' || entry.title.trim().length < 3 || entry.title.trim().length > 200) {
    errors.push('title must be a string between 3 and 200 characters')
  }

  if (typeof entry.url !== 'string') {
    errors.push('url must be a string')
  } else {
    const trimmed = entry.url.trim()
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      errors.push('url must be a valid http or https URL')
    }
    if (trimmed.length > 2000) {
      errors.push('url must be 2000 characters or fewer')
    }
  }

  if (entry.year !== null && entry.year !== undefined) {
    const yr = Number(entry.year)
    if (!Number.isInteger(yr) || yr < 1900 || yr > 2200) {
      errors.push('year must be an integer between 1900 and 2200')
    }
  }

  return errors
}

async function main() {
  const args = process.argv.slice(2)
  const isApply = args.includes('--apply')
  const mode = isApply ? 'APPLY' : 'DRY-RUN'

  console.log(`========================================`)
  console.log(` Static Resources Importer [Mode: ${mode}]`)
  console.log(`========================================\n`)

  if (!fs.existsSync(STATIC_RESOURCES_PATH)) {
    console.error(`Error: Static resources file not found at ${STATIC_RESOURCES_PATH}`)
    process.exit(1)
  }

  const staticResources = JSON.parse(fs.readFileSync(STATIC_RESOURCES_PATH, 'utf8'))
  let resourceAliases = {}
  if (fs.existsSync(RESOURCE_ALIASES_PATH)) {
    try {
      resourceAliases = JSON.parse(fs.readFileSync(RESOURCE_ALIASES_PATH, 'utf8'))
    } catch {
      resourceAliases = {}
    }
  }

  console.log(`Loaded ${staticResources.length} items from ${STATIC_RESOURCES_PATH}`)
  console.log(`Loaded ${Object.keys(resourceAliases).length} aliases from ${RESOURCE_ALIASES_PATH}\n`)

  // Query database subjects with their university
  const subjects = await prisma.subject.findMany({
    include: {
      university: true,
      resources: {
        select: {
          id: true,
          url: true,
          title: true,
        },
      },
    },
  })

  console.log(`Database has ${subjects.length} subjects available for matching.\n`)

  const matched = []
  const duplicates = []
  const unmatched = []
  const semesterScope = []

  for (let i = 0; i < staticResources.length; i++) {
    const entry = staticResources[i]

    // Check scope
    if (entry.scope === 'semester') {
      semesterScope.push({
        index: i + 1,
        entry,
        reason: 'Scope is "semester". Belongs to an entire semester rather than a single specific subject.',
      })
      continue
    }

    if (entry.scope !== 'subject') {
      unmatched.push({
        index: i + 1,
        entry,
        reason: `Unknown scope "${entry.scope}". Expected "subject" or "semester".`,
      })
      continue
    }

    // Validate resource fields
    const validationErrors = validateResourceEntry(entry)
    if (validationErrors.length > 0) {
      unmatched.push({
        index: i + 1,
        entry,
        reason: `Validation failed: ${validationErrors.join('; ')}`,
      })
      continue
    }

    // Resolve university slug
    const targetUniSlug = UNIVERSITY_ALIASES[entry.universitySlug?.toLowerCase()] || entry.universitySlug?.toLowerCase()
    const targetSemester = Number(entry.semester)
    const normalizedTargetSubjectName = normalizeText(entry.subjectName)
    const aliasSubjectSlug = entry.subjectName ? resourceAliases[entry.subjectName] || resourceAliases[normalizedTargetSubjectName] : null

    // Find matching subject
    const matchedSubject = subjects.find((s) => {
      const subUniSlug = UNIVERSITY_ALIASES[s.university?.slug?.toLowerCase()] || s.university?.slug?.toLowerCase()
      if (subUniSlug !== targetUniSlug) return false
      if (s.semester !== targetSemester) return false

      if (aliasSubjectSlug && s.slug === aliasSubjectSlug) return true
      if (s.slug === entry.subjectName) return true
      if (normalizeText(s.name) === normalizedTargetSubjectName) return true

      return false
    })

    if (!matchedSubject) {
      unmatched.push({
        index: i + 1,
        entry,
        reason: `No database subject found matching university="${entry.universitySlug}", semester=${entry.semester}, subjectName="${entry.subjectName}".`,
      })
      continue
    }

    // Check for duplicate URL in this subject
    const isDup = matchedSubject.resources.some((r) => r.url === entry.url)
    if (isDup) {
      duplicates.push({
        index: i + 1,
        entry,
        subjectId: matchedSubject.id,
        subjectName: matchedSubject.name,
      })
      continue
    }

    matched.push({
      index: i + 1,
      entry,
      subjectId: matchedSubject.id,
      subjectName: matchedSubject.name,
      subjectSlug: matchedSubject.slug,
    })
  }

  // If in APPLY mode, perform database insertions and audit logging
  if (isApply && matched.length > 0) {
    console.log(`Applying changes to database...`)
    const subjectImportCounts = {}

    for (const item of matched) {
      await prisma.resource.create({
        data: {
          subjectId: item.subjectId,
          type: item.entry.type,
          title: item.entry.title.trim(),
          url: item.entry.url.trim(),
          year: item.entry.year ? Number(item.entry.year) : null,
          sharedBy: null,
          isApproved: true,
        },
      })
      subjectImportCounts[item.subjectId] = (subjectImportCounts[item.subjectId] || 0) + 1
    }

    // Write audit log entry per subject
    for (const [subjectId, count] of Object.entries(subjectImportCounts)) {
      await recordAudit(null, {
        action: 'import',
        entity: 'subject',
        entityId: subjectId,
        summary: `Imported ${count} resources`,
      })
    }
    console.log(`Successfully imported ${matched.length} resources across ${Object.keys(subjectImportCounts).length} subjects.\n`)
  }

  // Summary Report
  console.log(`========================================`)
  console.log(` Summary Report [${mode}]`)
  console.log(`========================================`)
  console.log(`Total entries processed: ${staticResources.length}`)
  console.log(`Matched (Subject scope) : ${matched.length}`)
  console.log(`Duplicates (Skipped)    : ${duplicates.length}`)
  console.log(`Unmatched               : ${unmatched.length}`)
  console.log(`Semester-level (Scope)  : ${semesterScope.length}\n`)

  if (matched.length > 0) {
    console.log(`--- Matched Entries (${matched.length}) ---`)
    matched.forEach((m) => {
      console.log(`  [#${m.index}] "${m.entry.title}" -> Subject: ${m.subjectName} (${m.subjectSlug})`)
    })
    console.log('')
  }

  if (duplicates.length > 0) {
    console.log(`--- Duplicate Entries (${duplicates.length}) ---`)
    duplicates.forEach((d) => {
      console.log(`  [#${d.index}] "${d.entry.title}" -> already exists in ${d.subjectName}`)
    })
    console.log('')
  }

  if (unmatched.length > 0) {
    console.log(`--- UNMATCHED Entries (${unmatched.length}) ---`)
    unmatched.forEach((u) => {
      console.log(`  [#${u.index}] "${u.entry.title}" (Type: ${u.entry.type}, Sem: ${u.entry.semester}, Subject: "${u.entry.subjectName}")`)
      console.log(`    Reason: ${u.reason}`)
    })
    console.log('')
  }

  if (semesterScope.length > 0) {
    console.log(`--- Semester-Level Entries (${semesterScope.length}) ---`)
    console.log(`These entries belong to an entire semester (not a single subject).`)
    console.log(`Options for these items:`)
    console.log(`  1. Leave as static catalog entries (handled seamlessly by the merged fallback).`)
    console.log(`  2. Attach a copy of the semester link to every subject of that semester in the database.`)
    console.log(`Details:`)
    semesterScope.forEach((s) => {
      console.log(`  [#${s.index}] ${s.entry.universitySlug.toUpperCase()} Semester ${s.entry.semester} | Type: ${s.entry.type}`)
      console.log(`       Title: "${s.entry.title}"`)
      console.log(`       URL:   ${s.entry.url}`)
    })
    console.log('')
  }

  await prisma.$disconnect()
  process.exit(0)
}

main().catch(async (err) => {
  console.error('[import-static-resources] Fatal Error:', err)
  await prisma.$disconnect()
  process.exit(1)
})
