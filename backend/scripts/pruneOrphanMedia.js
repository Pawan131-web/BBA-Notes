// backend/scripts/pruneOrphanMedia.js
// Identifies and cleans up orphaned media files in UPLOAD_DIR.
// Dry run by default; pass --apply to delete orphan files older than 1 hour.
// Prints counts only — never prints file names or paths.

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import 'dotenv/config'
import prisma from '../src/lib/prisma.js'
import { getUploadDir } from '../src/lib/env.js'
import { recordFileDeleted } from '../src/lib/storage.js'

const ONE_HOUR_MS = 60 * 60 * 1000

function getAllFilesInDir(dir) {
  let results = []
  if (!fs.existsSync(dir)) return results

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results = results.concat(getAllFilesInDir(fullPath))
    } else if (entry.isFile()) {
      results.push(fullPath)
    }
  }
  return results
}

async function main() {
  const args = process.argv.slice(2)
  const isApply = args.includes('--apply')

  console.log(`[prune-orphan-media] Mode: ${isApply ? 'APPLY (deleting eligible orphans)' : 'DRY RUN (pass --apply to act)'}`)

  const uploadDir = getUploadDir()
  if (!fs.existsSync(uploadDir)) {
    console.log('[prune-orphan-media] UPLOAD_DIR does not exist yet.')
    console.log('[prune-orphan-media] Total files on disk: 0')
    console.log('[prune-orphan-media] Orphan files: 0')
    console.log('[prune-orphan-media] Missing database file references: 0')
    process.exit(0)
  }

  // 1. Fetch all DB references
  const [paperPages, papers] = await Promise.all([
    prisma.paperPage.findMany({ select: { id: true, path: true } }),
    prisma.paper.findMany({ select: { id: true, thumbPath: true } }),
  ])

  const referencedRelPaths = new Set()
  for (const p of paperPages) {
    if (p.path) referencedRelPaths.add(path.normalize(p.path).replace(/\\/g, '/'))
  }
  for (const p of papers) {
    if (p.thumbPath) referencedRelPaths.add(path.normalize(p.thumbPath).replace(/\\/g, '/'))
  }

  // 2. Scan all disk files
  const allDiskFiles = getAllFilesInDir(uploadDir)
  const now = Date.now()

  let orphanCount = 0
  let eligibleOrphanCount = 0
  let deletedCount = 0

  for (const filePath of allDiskFiles) {
    const rel = path.relative(uploadDir, filePath).replace(/\\/g, '/')
    if (!referencedRelPaths.has(rel)) {
      orphanCount += 1
      try {
        const stat = fs.statSync(filePath)
        const age = now - stat.mtimeMs
        if (age > ONE_HOUR_MS) {
          eligibleOrphanCount += 1
          if (isApply) {
            fs.unlinkSync(filePath)
            recordFileDeleted(stat.size)
            deletedCount += 1
          }
        }
      } catch {
        // Skip unreadable files
      }
    }
  }

  // 3. Check for DB references whose disk file is missing
  let missingFileRefCount = 0
  for (const rel of referencedRelPaths) {
    const full = path.join(uploadDir, rel)
    if (!fs.existsSync(full)) {
      missingFileRefCount += 1
    }
  }

  console.log(`[prune-orphan-media] Total files on disk: ${allDiskFiles.length}`)
  console.log(`[prune-orphan-media] Total referenced files in DB: ${referencedRelPaths.size}`)
  console.log(`[prune-orphan-media] Orphan files on disk: ${orphanCount}`)
  console.log(`[prune-orphan-media] Orphan files older than 1 hour: ${eligibleOrphanCount}`)
  console.log(`[prune-orphan-media] Missing database file references: ${missingFileRefCount}`)
  if (isApply) {
    console.log(`[prune-orphan-media] Orphan files deleted: ${deletedCount}`)
  }

  await prisma.$disconnect()
}

main().catch(async (err) => {
  console.error('[prune-orphan-media] Error:', err.message)
  await prisma.$disconnect().catch(() => {})
  process.exit(1)
})
