#!/usr/bin/env node
// backend/scripts/importNotices.js
// Idempotent notice and story importer.
// Usage:
//   node scripts/importNotices.js [--dry-run] [--apply] [--file=path/to/file.json]

import dotenv from 'dotenv'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const REPO_ROOT = path.resolve(__dirname, '../..')

// Always load backend's .env before database client initialization
dotenv.config({ path: path.resolve(__dirname, '../.env') })

import { createNoticeSchema } from '../src/middleware/schemas/admin.notice.schema.js'

const DEFAULT_FILE = path.resolve(REPO_ROOT, 'content/notices/original-posts.json')
const IMPORTED_KEYS_FILE = path.resolve(REPO_ROOT, 'content/notices/imported-keys.json')

function parseArgs() {
  const args = process.argv.slice(2)
  const isApply = args.includes('--apply')
  const isDryRun = args.includes('--dry-run') || !isApply

  let targetFile = DEFAULT_FILE
  const fileArg = args.find((a) => a.startsWith('--file='))
  if (fileArg) {
    const rawPath = fileArg.split('=')[1]
    targetFile = path.isAbsolute(rawPath) ? rawPath : path.resolve(REPO_ROOT, rawPath)
  }

  return { isApply, isDryRun, targetFile }
}

function loadImportedKeys() {
  if (!fs.existsSync(IMPORTED_KEYS_FILE)) {
    return {}
  }
  try {
    const raw = fs.readFileSync(IMPORTED_KEYS_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return parsed.importedKeys || {}
  } catch {
    return {}
  }
}

function saveImportedKeys(keys) {
  const data = { importedKeys: keys }
  fs.writeFileSync(IMPORTED_KEYS_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8')
}

function hasNeedsCheck(item) {
  const checkRegex = /needs check/i
  if (item.title && checkRegex.test(item.title)) return true
  if (item.body && checkRegex.test(item.body)) return true
  if (Array.isArray(item.flags)) {
    if (item.flags.some((f) => checkRegex.test(f))) return true
  }
  return false
}

async function main() {
  const { default: prisma } = await import('../src/lib/prisma.js')
  const { recordAudit } = await import('../src/lib/audit.js')

  const { isApply, isDryRun, targetFile } = parseArgs()

  console.log(`[import-notices] Mode: ${isApply ? 'APPLY (writing to database)' : 'DRY-RUN (read-only)'}`)
  console.log(`[import-notices] Source file: ${path.relative(REPO_ROOT, targetFile)}`)

  if (!fs.existsSync(targetFile)) {
    console.error(`[import-notices] Error: Target file does not exist: ${targetFile}`)
    process.exit(1)
  }

  let rawData
  try {
    rawData = JSON.parse(fs.readFileSync(targetFile, 'utf8'))
  } catch (err) {
    console.error(`[import-notices] Error: Failed to parse JSON from ${targetFile}: ${err.message}`)
    process.exit(1)
  }

  if (!Array.isArray(rawData)) {
    console.error(`[import-notices] Error: JSON file must contain an array of notice items`)
    process.exit(1)
  }

  const importedKeys = loadImportedKeys()
  const baseTime = Date.now()

  const results = {
    total: rawData.length,
    approved: 0,
    skippedNotApproved: 0,
    skippedAlreadyImported: 0,
    skippedNeedsCheck: 0,
    validationErrors: 0,
    applied: 0,
    items: [],
  }

  for (let index = 0; index < rawData.length; index++) {
    const item = rawData[index]
    const key = item.key || `notice-${index + 1}`
    const title = item.title || '(Untitled)'

    // Check if already imported
    if (importedKeys[key]) {
      results.skippedAlreadyImported++
      results.items.push({ title, status: 'SKIPPED (already imported)', key })
      continue
    }

    // Check if approved
    if (item.approved !== true) {
      results.skippedNotApproved++
      results.items.push({ title, status: 'SKIPPED (not approved)', key })
      continue
    }

    // Check for unresolved "needs check"
    if (hasNeedsCheck(item)) {
      results.skippedNeedsCheck++
      results.items.push({ title, status: 'SKIPPED (contains "needs check")', key })
      continue
    }

    // Build payload according to admin notice schema
    const noticeType = item.kind === 'story' ? 'story' : 'notice'
    const payload = {
      title: item.title,
      body: item.body || null,
      imageUrl: item.imagePath || null,
      videoUrl: item.videoUrl || null,
      type: noticeType,
      tag: item.tag || null,
      isPinned: Boolean(item.pinned),
      isPublished: true,
    }

    // Validate using createNoticeSchema
    const parseResult = createNoticeSchema.safeParse(payload)
    if (!parseResult.success) {
      results.validationErrors++
      const issueMsg = parseResult.error.issues.map((i) => i.message).join('; ')
      results.items.push({ title, status: `ERROR (validation: ${issueMsg})`, key })
      continue
    }

    results.approved++

    // Calculate publishedAt preserving listed ordering (newest first)
    const offsetHours = typeof item.publishedAtOffsetHours === 'number' ? item.publishedAtOffsetHours : index
    const publishedAt = new Date(baseTime - offsetHours * 3600 * 1000 - index * 60 * 1000)

    if (isApply) {
      try {
        const createdNotice = await prisma.notice.create({
          data: {
            ...parseResult.data,
            publishedAt,
          },
        })

        await recordAudit(null, {
          action: 'import_notice',
          entity: 'Notice',
          entityId: createdNotice.id,
          summary: `Imported notice "${createdNotice.title.slice(0, 50)}" from ${path.basename(targetFile)}`,
        })

        importedKeys[key] = {
          id: createdNotice.id,
          title: createdNotice.title,
          type: createdNotice.type,
          importedAt: new Date().toISOString(),
        }

        results.applied++
        results.items.push({ title, status: `IMPORTED (id: ${createdNotice.id})`, key })
      } catch (err) {
        results.validationErrors++
        results.items.push({ title, status: `ERROR (database: ${err.message})`, key })
      }
    } else {
      results.items.push({ title, status: 'READY (dry-run, approved and valid)', key })
    }
  }

  if (isApply && results.applied > 0) {
    saveImportedKeys(importedKeys)
  }

  console.log(`\n================ SUMMARY ================`)
  console.log(`Total items in file        : ${results.total}`)
  console.log(`Approved & ready to import : ${results.approved}`)
  console.log(`Skipped (not approved)     : ${results.skippedNotApproved}`)
  console.log(`Skipped (already imported) : ${results.skippedAlreadyImported}`)
  console.log(`Skipped ("needs check")    : ${results.skippedNeedsCheck}`)
  console.log(`Validation/database errors : ${results.validationErrors}`)
  if (isApply) {
    console.log(`Successfully created rows  : ${results.applied}`)
  }
  console.log(`=========================================\n`)

  console.log(`Processed Titles:`)
  results.items.forEach((it) => {
    console.log(` - [${it.status}] "${it.title}"`)
  })
  console.log(``)

  await prisma.$disconnect()
}

main().catch(async (err) => {
  console.error(`[import-notices] Fatal error: ${err.message}`)
  await prisma.$disconnect()
  process.exit(1)
})
