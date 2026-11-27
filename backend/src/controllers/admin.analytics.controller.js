// controllers/admin.analytics.controller.js
// Handles GET /api/admin/analytics/summary.
// Groups by day in Asia/Kathmandu timezone, using tagged-template raw SQL queries
// for day grouping from analytics.queries.js and Prisma for entity queries.

import prisma from '../lib/prisma.js'
import {
  getKathmanduDateRange,
  getDailyStats,
  getPeriodTotals,
  getFunnelStats,
  getHeatmapStats,
  getTopSearchesStats,
  getTopUnitsStats,
  getResourceClicksStats,
} from '../lib/analytics.queries.js'

export async function getAnalyticsSummary(req, res, next) {
  try {
    const { range } = req.validatedQuery
    const { dates, currentStart, currentEnd, prevStart, prevEnd } = getKathmanduDateRange(range)

    // Parallel fetch: totals, previous totals, daily series, top pages, top subject paths,
    // top referrers, device breakdown, top searches, top resource clicks, live now
    const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000)

    const [
      totals,
      previous,
      rawSeries,
      topPagesRaw,
      subjectPageviews,
      topReferrersRaw,
      devicesRaw,
      topSearchesRaw,
      topClicksRaw,
      liveNowRecords,
    ] = await Promise.all([
      getPeriodTotals(currentStart, currentEnd),
      getPeriodTotals(prevStart, prevEnd),
      getDailyStats(currentStart, currentEnd),
      prisma.analyticsEvent.groupBy({
        by: ['path'],
        where: {
          type: 'pageview',
          path: { not: null },
          createdAt: { gte: currentStart, lt: currentEnd },
        },
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 10,
      }),
      prisma.analyticsEvent.groupBy({
        by: ['path'],
        where: {
          type: 'pageview',
          path: { startsWith: '/notes/' },
          createdAt: { gte: currentStart, lt: currentEnd },
        },
        _count: { id: true },
      }),
      prisma.analyticsEvent.groupBy({
        by: ['referrerHost'],
        where: {
          referrerHost: { not: null },
          createdAt: { gte: currentStart, lt: currentEnd },
        },
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 10,
      }),
      prisma.analyticsEvent.groupBy({
        by: ['device'],
        where: {
          createdAt: { gte: currentStart, lt: currentEnd },
        },
        _count: { id: true },
      }),
      prisma.analyticsEvent.groupBy({
        by: ['label'],
        where: {
          type: 'search',
          label: { not: null },
          createdAt: { gte: currentStart, lt: currentEnd },
        },
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 10,
      }),
      prisma.analyticsEvent.groupBy({
        by: ['refId'],
        where: {
          type: 'resource_click',
          refId: { not: null },
          createdAt: { gte: currentStart, lt: currentEnd },
        },
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 10,
      }),
      prisma.analyticsEvent.findMany({
        where: {
          createdAt: { gte: fiveMinAgo },
          visitorHash: { not: null },
        },
        distinct: ['visitorHash'],
        select: { visitorHash: true },
      }),
    ])

    // 1. Zero-filled daily series
    const seriesMap = new Map(rawSeries.map((r) => [r.date, r]))
    const series = dates.map((date) => {
      const row = seriesMap.get(date)
      return {
        date,
        pageviews: row?.pageviews || 0,
        visitors: row?.visitors || 0,
      }
    })

    // 2. Top pages
    const topPages = topPagesRaw.map((p) => ({
      path: p.path,
      views: p._count.id,
    }))

    // 3. Top subjects derived from /notes/<slug> and /notes/<slug>/read
    const slugViewsMap = new Map()
    const NOTES_REGEX = /^\/notes\/([a-z0-9-]+)(\/read)?$/

    for (const row of subjectPageviews) {
      if (!row.path) continue
      const match = NOTES_REGEX.exec(row.path)
      if (match) {
        const slug = match[1]
        slugViewsMap.set(slug, (slugViewsMap.get(slug) || 0) + row._count.id)
      }
    }

    const sortedSlugs = Array.from(slugViewsMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)

    const topSlugs = sortedSlugs.map(([slug]) => slug)
    const matchingSubjects =
      topSlugs.length > 0
        ? await prisma.subject.findMany({
            where: { slug: { in: topSlugs } },
            select: { name: true, slug: true },
          })
        : []

    const subjectNameBySlug = new Map(matchingSubjects.map((s) => [s.slug, s.name]))
    const topSubjects = sortedSlugs.map(([slug, views]) => ({
      name: subjectNameBySlug.get(slug) || slug,
      slug,
      views,
    }))

    // 4. Top referrers
    const topReferrers = topReferrersRaw.map((r) => ({
      host: r.referrerHost,
      count: r._count.id,
    }))

    // 5. Devices breakdown
    const devices = {
      mobile: 0,
      tablet: 0,
      desktop: 0,
      unknown: 0,
    }
    for (const d of devicesRaw) {
      if (d.device in devices) {
        devices[d.device] = d._count.id
      }
    }

    // 6. Top searches
    const topSearches = topSearchesRaw.map((s) => ({
      query: s.label,
      count: s._count.id,
    }))

    // 7. Top resources joined with resource title and subject name
    const refIds = topClicksRaw.map((r) => r.refId).filter((id) => typeof id === 'number')
    const resources =
      refIds.length > 0
        ? await prisma.resource.findMany({
            where: { id: { in: refIds } },
            select: {
              id: true,
              title: true,
              subject: { select: { name: true } },
            },
          })
        : []

    const resourceMap = new Map(resources.map((res) => [res.id, res]))
    const topResources = topClicksRaw.map((r) => {
      const res = resourceMap.get(r.refId)
      return {
        id: r.refId,
        title: res?.title || 'Unknown Resource',
        subjectName: res?.subject?.name || 'Unknown Subject',
        clicks: r._count.id,
      }
    })

    // 8. Live now
    const liveNow = liveNowRecords.length

    return res.status(200).json({
      data: {
        totals,
        previous,
        series,
        topPages,
        topSubjects,
        topReferrers,
        devices,
        topSearches,
        topResources,
        liveNow,
      },
    })
  } catch (err) {
    next(err)
  }
}

export async function getAnalyticsFunnel(req, res, next) {
  try {
    const { range } = req.validatedQuery
    const { currentStart, currentEnd } = getKathmanduDateRange(range)
    const data = await getFunnelStats(currentStart, currentEnd)
    return res.status(200).json({ data })
  } catch (err) {
    next(err)
  }
}

export async function getAnalyticsHeatmap(req, res, next) {
  try {
    const { range } = req.validatedQuery
    const { currentStart, currentEnd } = getKathmanduDateRange(range)
    const data = await getHeatmapStats(currentStart, currentEnd)
    return res.status(200).json({ data })
  } catch (err) {
    next(err)
  }
}

export async function getAnalyticsSearches(req, res, next) {
  try {
    const { range } = req.validatedQuery
    const { currentStart, currentEnd } = getKathmanduDateRange(range)
    const data = await getTopSearchesStats(currentStart, currentEnd)
    return res.status(200).json({ data })
  } catch (err) {
    next(err)
  }
}

export async function getAnalyticsTopUnits(req, res, next) {
  try {
    const { range } = req.validatedQuery
    const { currentStart, currentEnd } = getKathmanduDateRange(range)
    const data = await getTopUnitsStats(currentStart, currentEnd)
    return res.status(200).json({ data })
  } catch (err) {
    next(err)
  }
}

export async function getAnalyticsResourceClicks(req, res, next) {
  try {
    const { range } = req.validatedQuery
    const { currentStart, currentEnd } = getKathmanduDateRange(range)
    const data = await getResourceClicksStats(currentStart, currentEnd)
    return res.status(200).json({ data })
  } catch (err) {
    next(err)
  }
}
