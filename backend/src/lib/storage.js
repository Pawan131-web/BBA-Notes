// backend/src/lib/storage.js
// Storage management for question paper uploads, static serving, and quota tracking.

import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { getUploadDir, getMediaBaseUrl, getMaxUploadTotalMb } from './env.js'

export { getUploadDir, getMediaBaseUrl, getMaxUploadTotalMb }

let cachedUsedBytes = 0
let cachedFileCount = 0
let initialized = false

/**
 * Recursively computes the total bytes and file count of a directory.
 * @param {string} dir
 * @returns {{ bytes: number, files: number }}
 */
function scanDirectory(dir) {
  let bytes = 0
  let files = 0

  if (!fs.existsSync(dir)) {
    return { bytes: 0, files: 0 }
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    try {
      if (entry.isDirectory()) {
        const sub = scanDirectory(fullPath)
        bytes += sub.bytes
        files += sub.files
      } else if (entry.isFile()) {
        const stat = fs.statSync(fullPath)
        bytes += stat.size
        files += 1
      }
    } catch {
      // Ignore transient file errors during scan
    }
  }

  return { bytes, files }
}

/**
 * Initializes UPLOAD_DIR: verifies it exists (or creates it), tests writability,
 * and pre-calculates the initial quota usage cache.
 */
export function initStorage() {
  const uploadDir = getUploadDir()

  try {
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }

    // Verify writability with a canary write/delete
    const canary = path.join(uploadDir, `.write-check-${crypto.randomUUID()}`)
    fs.writeFileSync(canary, 'write-test')
    fs.unlinkSync(canary)
  } catch (err) {
    console.error(`[storage] ERROR: UPLOAD_DIR is not writable (${uploadDir}): ${err.message}`)
    throw new Error(`UPLOAD_DIR is not writable: ${err.message}`)
  }

  const { bytes, files } = scanDirectory(uploadDir)
  cachedUsedBytes = bytes
  cachedFileCount = files
  initialized = true

  return { uploadDir, cachedUsedBytes, cachedFileCount }
}

/**
 * Returns current storage usage stats.
 */
export function getStorageStats() {
  if (!initialized) {
    initStorage()
  }
  const limitMb = getMaxUploadTotalMb()
  const usedMb = Number((cachedUsedBytes / (1024 * 1024)).toFixed(2))

  return {
    usedMb,
    limitMb,
    fileCount: cachedFileCount,
    usedBytes: cachedUsedBytes,
    maxBytes: limitMb * 1024 * 1024,
  }
}

/**
 * Checks whether an incoming batch of bytes fits within MAX_UPLOAD_TOTAL_MB.
 * @param {number} additionalBytes
 * @returns {boolean}
 */
export function hasQuota(additionalBytes) {
  if (!initialized) {
    initStorage()
  }
  const maxBytes = getMaxUploadTotalMb() * 1024 * 1024
  return cachedUsedBytes + additionalBytes <= maxBytes
}

/**
 * Records that a new file of size `bytes` was written to UPLOAD_DIR.
 * @param {number} bytes
 */
export function recordFileWritten(bytes) {
  cachedUsedBytes += bytes
  cachedFileCount += 1
}

/**
 * Records that a file of size `bytes` was removed from UPLOAD_DIR.
 * @param {number} bytes
 */
export function recordFileDeleted(bytes) {
  cachedUsedBytes = Math.max(0, cachedUsedBytes - bytes)
  cachedFileCount = Math.max(0, cachedFileCount - 1)
}

/**
 * Resolves a stored relative path (e.g. "papers/1/uuid.webp") into an absolute filesystem path.
 * Enforces path boundary check to prevent traversal.
 * @param {string} relativePath
 * @returns {string}
 */
export function toAbsolutePath(relativePath) {
  const uploadDir = getUploadDir()
  const safePath = path.normalize(relativePath).replace(/^(\.\.(\/|\\|$))+/, '')
  const absolute = path.join(uploadDir, safePath)

  if (!absolute.startsWith(uploadDir)) {
    throw new Error('Path traversal detected')
  }

  return absolute
}

/**
 * Converts a database relative path (e.g. "papers/1/uuid.webp") to a full URL.
 * @param {string|null|undefined} relativePath
 * @returns {string|null}
 */
export function toFullMediaUrl(relativePath) {
  if (!relativePath) return null
  if (/^https?:\/\//i.test(relativePath)) return relativePath

  const base = getMediaBaseUrl()
  const cleanPath = String(relativePath).replace(/^\/+/, '').replace(/\\/g, '/')
  return `${base}/${cleanPath}`
}

/**
 * Deletes a file given its relative path. Returns true on success, false if file did not exist.
 * @param {string} relativePath
 * @returns {boolean}
 */
export function deleteRelativeFile(relativePath) {
  if (!relativePath) return false
  try {
    const fullPath = toAbsolutePath(relativePath)
    if (fs.existsSync(fullPath)) {
      const stat = fs.statSync(fullPath)
      fs.unlinkSync(fullPath)
      recordFileDeleted(stat.size)
      return true
    }
  } catch (err) {
    console.error(`[storage] Failed to delete file ${relativePath}: ${err.message}`)
    throw err
  }
  return false
}

/**
 * Deletes all files and directory for a given paper ID.
 * @param {number|string} paperId
 */
export function deletePaperDirectory(paperId) {
  const uploadDir = getUploadDir()
  const paperDir = path.join(uploadDir, 'papers', String(paperId))

  if (!paperDir.startsWith(uploadDir)) {
    throw new Error('Path traversal detected')
  }

  if (fs.existsSync(paperDir)) {
    const { bytes, files } = scanDirectory(paperDir)
    try {
      fs.rmSync(paperDir, { recursive: true, force: true })
      cachedUsedBytes = Math.max(0, cachedUsedBytes - bytes)
      cachedFileCount = Math.max(0, cachedFileCount - files)
    } catch (err) {
      console.error(`[storage] Failed to remove paper directory ${paperId}: ${err.message}`)
      throw err
    }
  }
}
