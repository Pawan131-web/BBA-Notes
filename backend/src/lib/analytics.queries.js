// lib/analytics.queries.js
// Raw SQL queries for day grouping in analytics reporting.
// Uses ONLY tagged-template queries with bound parameters. Never use string concatenation.

import prisma from './prisma.js'

/**
 * Calculates current and previous period date boundaries and date series
 * aligned to the Asia/Kathmandu timezone (UTC+05:45).
 */
export function getKathmanduDateRange(range = '7d', referenceDate = new Date()) {
  const validRanges = ['today', '7d', '30d', '90d']
  const safeRange = validRanges.includes(range) ? range : '7d'
  const numDays = safeRange === 'today' ? 1 : safeRange === '7d' ? 7 : safeRange === '30d' ? 30 : 90

  // Format reference date to YYYY-MM-DD in Asia/Kathmandu
  const todayStr = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kathmandu',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(referenceDate)

  const [y, m, d] = todayStr.split('-').map(Number)
  const todayUtcMs = Date.UTC(y, m - 1, d)

  function toDateString(utcMs) {
    const dt = new Date(utcMs)
    const year = dt.getUTCFullYear()
    const month = String(dt.getUTCMonth() + 1).padStart(2, '0')
    const day = String(dt.getUTCDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  // Generate list of dates in the current period (chronological order)
  const dates = []
  for (let i = numDays - 1; i >= 0; i--) {
    dates.push(toDateString(todayUtcMs - i * 86400000))
  }

  const currentStartDateStr = dates[0]
  const nextDayDateStr = toDateString(todayUtcMs + 86400000)
  const prevStartDateStr = toDateString(todayUtcMs - (2 * numDays - 1) * 86400000)

  // Start and end Date objects in Asia/Kathmandu (+05:45)
  const currentStart = new Date(`${currentStartDateStr}T00:00:00+05:45`)
  const currentEnd = new Date(`${nextDayDateStr}T00:00:00+05:45`)
  const prevStart = new Date(`${prevStartDateStr}T00:00:00+05:45`)
  const prevEnd = currentStart

  return {
    range: safeRange,
    numDays,
    dates,
    currentStart,
    currentEnd,
    prevStart,
    prevEnd,
  }
}

/**
 * Returns daily aggregate counts for pageviews and distinct visitors grouped by date in Asia/Kathmandu.
 */
export async function getDailyStats(start, end) {
  return prisma.$queryRaw`
    SELECT
      to_char(created_at AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Kathmandu', 'YYYY-MM-DD') AS date,
      COUNT(*) FILTER (WHERE type = 'pageview')::int AS pageviews,
      COUNT(DISTINCT visitor_hash)::int AS visitors
    FROM analytics_events
    WHERE created_at >= ${start} AND created_at < ${end}
    GROUP BY 1
    ORDER BY 1 ASC
  `
}

/**
 * Returns totals for pageviews, resourceClicks, searches, and distinct daily visitors summed over days.
 */
export async function getPeriodTotals(start, end) {
  const counts = await prisma.$queryRaw`
    SELECT
      COUNT(*) FILTER (WHERE type = 'pageview')::int AS pageviews,
      COUNT(*) FILTER (WHERE type = 'resource_click')::int AS "resourceClicks",
      COUNT(*) FILTER (WHERE type = 'search')::int AS searches
    FROM analytics_events
    WHERE created_at >= ${start} AND created_at < ${end}
  `

  const visitorsRes = await prisma.$queryRaw`
    SELECT COALESCE(SUM(day_visitors), 0)::int AS visitors
    FROM (
      SELECT COUNT(DISTINCT visitor_hash) AS day_visitors
      FROM analytics_events
      WHERE created_at >= ${start} AND created_at < ${end}
        AND visitor_hash IS NOT NULL
      GROUP BY to_char(created_at AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Kathmandu', 'YYYY-MM-DD')
    ) sub
  `

  const row = counts[0] || { pageviews: 0, resourceClicks: 0, searches: 0 }
  const visitors = visitorsRes[0]?.visitors || 0

  return {
    pageviews: row.pageviews || 0,
    visitors,
    resourceClicks: row.resourceClicks || 0,
    searches: row.searches || 0,
  }
}

/**
 * Funnel: distinct daily visitors summed over the range for
 * home page, /notes, subject pages (/notes/:slug), and reader pages (/notes/:slug/read).
 */
export async function getFunnelStats(start, end) {
  const rows = await prisma.$queryRaw`
    SELECT
      stage,
      COALESCE(SUM(day_visitors), 0)::int AS visitors
    FROM (
      SELECT
        CASE
          WHEN path = '/' THEN 'home'
          WHEN path = '/notes' THEN 'notes'
          WHEN path ~ '^/notes/[^/]+$' THEN 'subject'
          WHEN path ~ '^/notes/[^/]+/read$' THEN 'reader'
        END AS stage,
        to_char(created_at AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Kathmandu', 'YYYY-MM-DD') AS day,
        COUNT(DISTINCT visitor_hash) AS day_visitors
      FROM analytics_events
      WHERE created_at >= ${start} AND created_at < ${end}
        AND type = 'pageview'
        AND visitor_hash IS NOT NULL
        AND (
          path = '/'
          OR path = '/notes'
          OR path ~ '^/notes/[^/]+$'
          OR path ~ '^/notes/[^/]+/read$'
        )
      GROUP BY 1, 2
    ) sub
    GROUP BY stage
  `

  const stageMap = new Map(rows.map((r) => [r.stage, r.visitors]))
  return {
    home: stageMap.get('home') || 0,
    notes: stageMap.get('notes') || 0,
    subject: stageMap.get('subject') || 0,
    reader: stageMap.get('reader') || 0,
  }
}

/**
 * Heatmap: page views by weekday (0=Sun..6=Sat) and hour (0..23) in Asia/Kathmandu.
 */
export async function getHeatmapStats(start, end) {
  const rows = await prisma.$queryRaw`
    SELECT
      EXTRACT(DOW FROM created_at AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Kathmandu')::int AS weekday,
      EXTRACT(HOUR FROM created_at AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Kathmandu')::int AS hour,
      COUNT(*)::int AS views
    FROM analytics_events
    WHERE created_at >= ${start} AND created_at < ${end}
      AND type = 'pageview'
    GROUP BY 1, 2
    ORDER BY 1 ASC, 2 ASC
  `

  const cellMap = new Map()
  for (const r of rows) {
    cellMap.set(`${r.weekday}-${r.hour}`, r.views)
  }

  const result = []
  for (let w = 0; w < 7; w++) {
    for (let h = 0; h < 24; h++) {
      result.push({
        weekday: w,
        hour: h,
        views: cellMap.get(`${w}-${h}`) || 0,
      })
    }
  }

  return result
}

/**
 * Searches: top search labels with their count and how many had resultCount 0.
 */
export async function getTopSearchesStats(start, end) {
  return prisma.$queryRaw`
    SELECT
      label,
      COUNT(*)::int AS count,
      COUNT(*) FILTER (WHERE result_count = 0)::int AS "zeroCount"
    FROM analytics_events
    WHERE created_at >= ${start} AND created_at < ${end}
      AND type = 'search'
      AND label IS NOT NULL
    GROUP BY label
    ORDER BY count DESC
    LIMIT 50
  `
}

/**
 * Top units: subject, unit number, and views for reader pages.
 */
export async function getTopUnitsStats(start, end) {
  return prisma.$queryRaw`
    SELECT
      COALESCE(s.name, sub.slug) AS subject,
      sub.slug AS "subjectSlug",
      sub.unit_number AS "unitNumber",
      sub.views::int AS views
    FROM (
      SELECT
        substring(path from '^/notes/([^/]+)/read$') AS slug,
        ref_id AS unit_number,
        COUNT(*)::int AS views
      FROM analytics_events
      WHERE created_at >= ${start} AND created_at < ${end}
        AND type = 'pageview'
        AND path ~ '^/notes/[^/]+/read$'
        AND ref_id IS NOT NULL
      GROUP BY 1, 2
    ) sub
    LEFT JOIN subjects s ON s.slug = sub.slug
    ORDER BY views DESC
    LIMIT 50
  `
}

/**
 * Resource clicks: top resources with their type and click count.
 */
export async function getResourceClicksStats(start, end) {
  return prisma.$queryRaw`
    SELECT
      ae.ref_id AS id,
      COALESCE(r.title, 'Unknown Resource') AS title,
      r.type::text AS type,
      COUNT(*)::int AS clicks
    FROM analytics_events ae
    LEFT JOIN resources r ON r.id = ae.ref_id
    WHERE ae.created_at >= ${start} AND ae.created_at < ${end}
      AND ae.type = 'resource_click'
      AND ae.ref_id IS NOT NULL
    GROUP BY ae.ref_id, r.title, r.type
    ORDER BY clicks DESC
    LIMIT 50
  `
}
