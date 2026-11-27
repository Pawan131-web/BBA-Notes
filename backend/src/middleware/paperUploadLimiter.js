// backend/src/middleware/paperUploadLimiter.js
// Rate limiter enforcing: at most 60 files per 10 minutes per admin.

const WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_FILES_PER_WINDOW = 60

// Map: adminId -> Array<number> (timestamps of uploaded files)
const adminUploadTimestamps = new Map()

// Periodic cleanup of expired timestamps
const cleanupTimer = setInterval(() => {
  const now = Date.now()
  for (const [key, timestamps] of adminUploadTimestamps.entries()) {
    const active = timestamps.filter((ts) => now - ts < WINDOW_MS)
    if (active.length === 0) {
      adminUploadTimestamps.delete(key)
    } else {
      adminUploadTimestamps.set(key, active)
    }
  }
}, 60_000)
cleanupTimer.unref()

/**
 * Checks and records file uploads for an admin.
 * Returns true if allowed, false if limit would be exceeded.
 *
 * @param {string|number} adminId
 * @param {number} fileCount
 * @returns {boolean}
 */
export function checkAndRecordUpload(adminId, fileCount) {
  const now = Date.now()
  const key = String(adminId ?? 'default-admin')
  const existing = (adminUploadTimestamps.get(key) || []).filter((ts) => now - ts < WINDOW_MS)

  if (existing.length + fileCount > MAX_FILES_PER_WINDOW) {
    adminUploadTimestamps.set(key, existing)
    return false
  }

  for (let i = 0; i < fileCount; i++) {
    existing.push(now)
  }
  adminUploadTimestamps.set(key, existing)
  return true
}

/**
 * Test helper to reset upload counters.
 */
export function resetUploadLimits() {
  adminUploadTimestamps.clear()
}
