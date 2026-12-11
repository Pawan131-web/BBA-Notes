// controllers/admin.health.controller.js
// Handlers for /api/admin/health/content and /api/admin/health/system.
// Fixed tagged-template queries only, no secrets exposed.

import prisma from '../lib/prisma.js'

export async function getContentHealth(_req, res, next) {
  try {
    const [
      unitsWithVerify,
      shortUnitsRes,
      publishedSubjectsWithZeroUnits,
      subjectsMissingDescOrOutline,
      pendingResources,
      unreadMessages,
      unitsWithPublishAt,
      duplicateSubjectsRes,
    ] = await Promise.all([
      // Counts of published units containing "[VERIFY"
      prisma.unit.count({
        where: {
          isPublished: true,
          content: { contains: '[VERIFY' },
        },
      }),

      // Published units under 1,500 characters
      prisma.$queryRaw`
        SELECT COUNT(*)::int AS count
        FROM units
        WHERE is_published = true AND LENGTH(content) < 1500
      `,

      // Published subjects with zero published units
      prisma.subject.count({
        where: {
          isPublished: true,
          units: {
            none: {
              isPublished: true,
            },
          },
        },
      }),

      // Subjects missing a description or overview or outline
      prisma.$queryRaw`
        SELECT COUNT(*)::int AS count
        FROM subjects
        WHERE description IS NULL
           OR TRIM(description) = ''
           OR outline IS NULL
           OR outline = '[]'::jsonb
           OR outline = 'null'::jsonb
      `,

      // Pending resources
      prisma.resource.count({
        where: { isApproved: false },
      }),

      // Unread messages
      prisma.message.count({
        where: { status: 'new' },
      }),

      // Units with a publishAt
      prisma.unit.count({
        where: { publishAt: { not: null } },
      }),

      // Duplicate subject names within one university
      prisma.$queryRaw`
        SELECT COUNT(*)::int AS count
        FROM (
          SELECT university_id, LOWER(TRIM(name))
          FROM subjects
          GROUP BY university_id, LOWER(TRIM(name))
          HAVING COUNT(*) > 1
        ) duplicates
      `,
    ])

    return res.status(200).json({
      data: {
        unitsWithVerify,
        unitsUnder1500Chars: shortUnitsRes[0]?.count || 0,
        publishedSubjectsWithZeroUnits,
        subjectsMissingDescriptionOrOutline: subjectsMissingDescOrOutline[0]?.count || 0,
        pendingResources,
        unreadMessages,
        unitsWithPublishAt,
        duplicateSubjectNames: duplicateSubjectsRes[0]?.count || 0,
      },
    })
  } catch (err) {
    next(err)
  }
}

export async function getSystemHealth(_req, res, next) {
  try {
    const [
      dbSizeRes,
      biggestTablesRes,
      analyticsStatsRes,
      auditRowCount,
    ] = await Promise.all([
      // Database size (fixed tagged-template query)
      prisma.$queryRaw`
        SELECT pg_size_pretty(pg_database_size(current_database())) AS size,
               pg_database_size(current_database())::bigint AS bytes
      `,

      // 10 biggest tables (fixed tagged-template query)
      prisma.$queryRaw`
        SELECT
          relname AS table,
          pg_size_pretty(pg_total_relation_size(relid)) AS size,
          pg_total_relation_size(relid)::bigint AS bytes
        FROM pg_catalog.pg_statio_user_tables
        ORDER BY pg_total_relation_size(relid) DESC
        LIMIT 10
      `,

      // Analytics row count and oldest event date
      prisma.$queryRaw`
        SELECT
          COUNT(*)::int AS count,
          MIN(created_at) AS "oldestEventDate"
        FROM analytics_events
      `,

      // Audit row count
      prisma.auditLog.count(),
    ])

    const memUsage = process.memoryUsage()
    const memoryUsedMb = Math.round(memUsage.heapUsed / (1024 * 1024))

    const isProduction = process.env.NODE_ENV === 'production'
    const sameSite = process.env.COOKIE_SAMESITE || 'lax'

    const securityConfig = {
      secureCookies: isProduction || sameSite === 'none',
      trustProxy: Boolean(process.env.TRUST_PROXY !== undefined && process.env.TRUST_PROXY !== ''),
      frontendUrl: Boolean(process.env.FRONTEND_URL),
    }

    return res.status(200).json({
      data: {
        databaseSize: dbSizeRes[0]?.size || '0 bytes',
        databaseBytes: Number(dbSizeRes[0]?.bytes || 0),
        biggestTables: (biggestTablesRes || []).map((t) => ({
          table: t.table,
          size: t.size,
          bytes: Number(t.bytes || 0),
        })),
        analyticsRowCount: analyticsStatsRes[0]?.count || 0,
        oldestAnalyticsEventDate: analyticsStatsRes[0]?.oldestEventDate || null,
        auditRowCount,
        processUptime: Math.round(process.uptime()),
        nodeVersion: process.version,
        memoryUsedMb,
        nodeEnv: process.env.NODE_ENV || 'development',
        security: securityConfig,
      },
    })
  } catch (err) {
    next(err)
  }
}
