// lib/settings.js
// Provides cached and direct access to site settings merged with default values.

import prisma from './prisma.js'
import {
  SETTINGS_DEFAULTS,
  SETTING_KEYS,
} from '../middleware/schemas/settings.schema.js'

let cachedSettings = null
let cacheExpiry = 0

/**
 * Loads settings from the database and merges them with defaults.
 */
export async function getMergedSettings() {
  const records = await prisma.siteSetting.findMany({
    where: { key: { in: SETTING_KEYS } },
  })

  const dbMap = new Map(records.map((r) => [r.key, r.value]))

  const result = {}
  for (const key of SETTING_KEYS) {
    const dbVal = dbMap.get(key)
    const defVal = SETTINGS_DEFAULTS[key]

    if (Array.isArray(defVal)) {
      result[key] = Array.isArray(dbVal) ? dbVal : [...defVal]
    } else if (typeof defVal === 'object' && defVal !== null) {
      result[key] = {
        ...defVal,
        ...(typeof dbVal === 'object' && dbVal !== null ? dbVal : {}),
      }
    } else {
      result[key] = dbVal !== undefined ? dbVal : defVal
    }
  }

  return result
}

/**
 * Returns merged settings cached in memory for 30 seconds.
 */
export async function getSettingsCached() {
  const now = Date.now()
  if (cachedSettings && now < cacheExpiry) {
    return cachedSettings
  }

  try {
    const merged = await getMergedSettings()
    cachedSettings = merged
    cacheExpiry = now + 30000 // 30 seconds
    return cachedSettings
  } catch {
    if (cachedSettings) return cachedSettings
    const fallback = {}
    for (const key of SETTING_KEYS) {
      fallback[key] = JSON.parse(JSON.stringify(SETTINGS_DEFAULTS[key]))
    }
    return fallback
  }
}

/**
 * Clears the in-memory settings cache.
 */
export function invalidateSettingsCache() {
  cachedSettings = null
  cacheExpiry = 0
}
