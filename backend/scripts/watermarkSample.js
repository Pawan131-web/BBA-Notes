// backend/scripts/watermarkSample.js
// Takes one existing paper page from frontend/public/papers, runs the new pipeline
// on a copy, and writes both the original and the new result to content/watermark-compare/
// Never modifies the originals.

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { processPageImage, processThumbnailImage } from '../src/lib/paperImage.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const backendRoot = path.resolve(__dirname, '..')
const projectRoot = path.resolve(backendRoot, '..')
const publicPapersDir = path.resolve(projectRoot, 'frontend', 'public', 'papers')
const compareDir = path.resolve(projectRoot, 'content', 'watermark-compare')

async function findFirstPaperFile(dir) {
  if (!fs.existsSync(dir)) return null
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      const found = await findFirstPaperFile(fullPath)
      if (found) return found
    } else if (entry.isFile() && entry.name.endsWith('.webp') && !entry.name.includes('-thumb')) {
      return fullPath
    }
  }
  return null
}

async function main() {
  console.log('[watermarkSample] Searching for sample paper in:', publicPapersDir)
  const samplePath = await findFirstPaperFile(publicPapersDir)

  if (!samplePath) {
    console.error('[watermarkSample] Error: No sample paper found in frontend/public/papers')
    process.exit(1)
  }

  console.log(`[watermarkSample] Found sample: ${path.relative(projectRoot, samplePath)}`)

  // Ensure content/watermark-compare exists
  if (!fs.existsSync(compareDir)) {
    fs.mkdirSync(compareDir, { recursive: true })
  }

  const originalBuffer = fs.readFileSync(samplePath)

  // Copy original without modifying
  const originalComparePath = path.join(compareDir, 'original-sample.webp')
  fs.writeFileSync(originalComparePath, originalBuffer)
  console.log(`[watermarkSample] Saved original copy: ${path.relative(projectRoot, originalComparePath)} (${originalBuffer.length} bytes)`)

  // Process through new pipeline
  console.log('[watermarkSample] Processing copy through new paperImage pipeline...')
  const processed = await processPageImage(originalBuffer, { rotate: 0, force: true })

  const newComparePath = path.join(compareDir, 'watermarked-sample.webp')
  fs.writeFileSync(newComparePath, processed.buffer)
  console.log(`[watermarkSample] Saved new result: ${path.relative(projectRoot, newComparePath)} (${processed.width}x${processed.height}, ${processed.bytes} bytes)`)

  // Generate thumbnail
  const thumb = await processThumbnailImage(originalBuffer)
  const thumbComparePath = path.join(compareDir, 'thumbnail-sample.webp')
  fs.writeFileSync(thumbComparePath, thumb.buffer)
  console.log(`[watermarkSample] Saved thumbnail: ${path.relative(projectRoot, thumbComparePath)} (${thumb.width}x${thumb.height}, ${thumb.bytes} bytes)`)

  console.log('[watermarkSample] Success! Visual comparison files are ready in content/watermark-compare/')
}

main().catch((err) => {
  console.error('[watermarkSample] Failed:', err)
  process.exit(1)
})
