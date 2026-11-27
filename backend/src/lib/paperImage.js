// backend/src/lib/paperImage.js
// Image processing pipeline for question paper pages using sharp.
// Validates file signatures, auto-rotates, flattens transparency, watermarks,
// and iteratively encodes WebP under 250 KB.

import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import sharp from 'sharp'
import { applyWatermark } from './watermark.js'
import {
  getUploadDir,
  hasQuota,
  recordFileWritten,
  recordFileDeleted,
  toFullMediaUrl,
} from './storage.js'

// Sharp global limits
sharp.concurrency(1)
sharp.cache(false)

const MAX_FILE_BYTES = 8 * 1024 * 1024 // 8 MB
const MAX_FILES_PER_REQUEST = 12
const MAX_PAGE_WIDTH = 1100
const MIN_PAGE_WIDTH = 400
const THUMB_WIDTH = 360
const MAX_OUTPUT_BYTES = 250 * 1024 // 250 KB
const LIMIT_INPUT_PIXELS = 40_000_000
const TIMEOUT_MS = 20_000 // 20s per file

/**
 * Validates the raw file buffer magic bytes.
 * Returns 'jpeg', 'png', or 'webp' if valid; null otherwise.
 * @param {Buffer} buffer
 * @returns {'jpeg'|'png'|'webp'|null}
 */
export function detectMagicBytes(buffer) {
  if (!buffer || !Buffer.isBuffer(buffer) || buffer.length < 12) {
    return null
  }

  // JPEG signature: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpeg'
  }

  // PNG signature: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'png'
  }

  // WebP signature: RIFF (0-3) and WEBP (8-11)
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return 'webp'
  }

  return null
}

/**
 * Validates image metadata using sharp.
 * Rejects animated images and unsupported formats (HEIC, GIF, SVG, TIFF, PDF).
 * @param {Buffer} buffer
 */
export async function validateImageBuffer(buffer) {
  if (buffer.length > MAX_FILE_BYTES) {
    throw new Error('File exceeds maximum size of 8 MB')
  }

  const magic = detectMagicBytes(buffer)
  if (!magic) {
    throw new Error('Invalid image format. Only JPEG, PNG, and WebP are allowed.')
  }

  let meta
  try {
    meta = await sharp(buffer, { limitInputPixels: LIMIT_INPUT_PIXELS }).metadata()
  } catch (err) {
    throw new Error(`Unable to read image: ${err.message}`)
  }

  if (!meta || !meta.format) {
    throw new Error('Unrecognized image format')
  }

  const normalizedFormat = meta.format === 'jpg' ? 'jpeg' : meta.format
  if (!['jpeg', 'png', 'webp'].includes(normalizedFormat)) {
    throw new Error(`Unsupported image format: ${meta.format}. Only JPEG, PNG, and WebP are allowed.`)
  }

  // Reject animated images
  if (meta.pages && meta.pages > 1) {
    throw new Error('Animated images are not allowed')
  }

  return meta
}

/**
 * Runs an asynchronous operation with a timeout.
 * @param {Promise<any>} promise
 * @param {number} ms
 */
function withTimeout(promise, ms) {
  let timer
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`Processing timed out after ${ms / 1000} seconds`))
    }, ms)
  })

  return Promise.race([promise, timeoutPromise]).finally(() => {
    clearTimeout(timer)
  })
}

/**
 * Processes a single page file buffer and returns the processed WebP buffer,
 * dimensions, and byte count.
 *
 * @param {Buffer} buffer
 * @param {object} options
 * @param {number} [options.rotate] - 0, 90, 180, or 270
 * @param {boolean} [options.force] - Allow landscape orientation
 * @returns {Promise<{ buffer: Buffer, width: number, height: number, bytes: number }>}
 */
export async function processPageImage(buffer, { rotate = 0, force = false } = {}) {
  return withTimeout(
    (async () => {
      await validateImageBuffer(buffer)

      // 1. Initial pipeline: EXIF rotation + optional manual rotation
      let image = sharp(buffer, { limitInputPixels: LIMIT_INPUT_PIXELS }).rotate()
      const validRotates = [0, 90, 180, 270]
      const rotateDeg = validRotates.includes(Number(rotate)) ? Number(rotate) : 0
      if (rotateDeg !== 0) {
        image = image.rotate(rotateDeg)
      }

      // 2. Flatten transparency onto white and strip metadata
      image = image.flatten({ background: '#ffffff' })

      // 3. Resize to maximum width 1100 px (without enlargement)
      image = image.resize({ width: MAX_PAGE_WIDTH, withoutEnlargement: true })

      // Render resized buffer to determine exact post-resize dimensions
      const resizedBuffer = await image.toBuffer()
      const resizedMeta = await sharp(resizedBuffer).metadata()
      const width = resizedMeta.width || MAX_PAGE_WIDTH
      const height = resizedMeta.height || 1400

      // 4. Validate dimensions
      if (width < MIN_PAGE_WIDTH) {
        throw new Error(`Image width (${width} px) is under minimum required width of ${MIN_PAGE_WIDTH} px`)
      }

      const isLandscape = width > height
      if (isLandscape && !force) {
        throw new Error('Landscape images are not allowed unless force=true')
      }

      // 5. Apply SVG watermark overlay
      const watermarked = applyWatermark(sharp(resizedBuffer), width, height)

      // 6. Encode WebP starting at quality 80, lowering by 5 until <= 250 KB (min 55)
      let quality = 80
      let outBuffer = await watermarked.clone().webp({ quality }).toBuffer()

      while (outBuffer.length > MAX_OUTPUT_BYTES && quality > 55) {
        quality -= 5
        outBuffer = await watermarked.clone().webp({ quality }).toBuffer()
      }

      if (outBuffer.length > MAX_OUTPUT_BYTES) {
        console.warn(
          `[paperImage] Warning: Page WebP (${outBuffer.length} bytes) exceeds 250 KB at minimum quality 55`,
        )
      }

      return {
        buffer: outBuffer,
        width,
        height,
        bytes: outBuffer.length,
      }
    })(),
    TIMEOUT_MS,
  )
}

/**
 * Generates a 360 px wide thumbnail WebP (quality 75) without watermark.
 *
 * @param {Buffer} buffer
 * @param {object} options
 * @param {number} [options.rotate]
 * @returns {Promise<{ buffer: Buffer, width: number, height: number, bytes: number }>}
 */
export async function processThumbnailImage(buffer, { rotate = 0 } = {}) {
  return withTimeout(
    (async () => {
      let image = sharp(buffer, { limitInputPixels: LIMIT_INPUT_PIXELS }).rotate()
      const validRotates = [0, 90, 180, 270]
      const rotateDeg = validRotates.includes(Number(rotate)) ? Number(rotate) : 0
      if (rotateDeg !== 0) {
        image = image.rotate(rotateDeg)
      }

      image = image
        .flatten({ background: '#ffffff' })
        .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
        .webp({ quality: 75 })

      const outBuffer = await image.toBuffer()
      const meta = await sharp(outBuffer).metadata()

      return {
        buffer: outBuffer,
        width: meta.width || THUMB_WIDTH,
        height: meta.height || 480,
        bytes: outBuffer.length,
      }
    })(),
    TIMEOUT_MS,
  )
}

/**
 * Saves a buffer atomically using a temp file, then renames to final destination.
 * Updates the storage quota tracker.
 *
 * @param {Buffer} buffer
 * @param {number|string} paperId
 * @param {string} [prefix='page']
 * @returns {{ relativePath: string, fullPath: string, bytes: number }}
 */
export function saveBufferAtomically(buffer, paperId, prefix = 'page') {
  if (!hasQuota(buffer.length)) {
    throw new Error('Storage quota exceeded. Please contact admin to increase MAX_UPLOAD_TOTAL_MB.')
  }

  const uploadDir = getUploadDir()
  const paperDir = path.join(uploadDir, 'papers', String(paperId))

  if (!fs.existsSync(paperDir)) {
    fs.mkdirSync(paperDir, { recursive: true })
  }

  const fileId = crypto.randomUUID()
  const finalFilename = `${fileId}.webp`
  const tempFilename = `.tmp-${prefix}-${fileId}.webp`

  const finalPath = path.join(paperDir, finalFilename)
  const tempPath = path.join(paperDir, tempFilename)

  try {
    fs.writeFileSync(tempPath, buffer)
    fs.renameSync(tempPath, finalPath)
    recordFileWritten(buffer.length)
  } catch (err) {
    if (fs.existsSync(tempPath)) {
      try {
        fs.unlinkSync(tempPath)
      } catch {
        // Ignore temp cleanup error
      }
    }
    throw err
  }

  const relativePath = `papers/${paperId}/${finalFilename}`
  return {
    relativePath,
    fullPath: finalPath,
    bytes: buffer.length,
  }
}

export { MAX_FILES_PER_REQUEST, MAX_FILE_BYTES }
