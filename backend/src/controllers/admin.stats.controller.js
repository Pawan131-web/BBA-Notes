// controllers/admin.stats.controller.js
// Admin dashboard counts handler for GET /api/admin/stats.

import prisma from '../lib/prisma.js'

// GET /api/admin/stats
export async function getAdminStats(_req, res, next) {
  try {
    const [
      publishedSubjects,
      unpublishedSubjects,
      publishedUnits,
      draftUnits,
      approvedResources,
      pendingResources,
      notices,
      newMessages,
    ] = await Promise.all([
      prisma.subject.count({ where: { isPublished: true } }),
      prisma.subject.count({ where: { isPublished: false } }),
      prisma.unit.count({ where: { isPublished: true } }),
      prisma.unit.count({ where: { isPublished: false } }),
      prisma.resource.count({ where: { isApproved: true } }),
      prisma.resource.count({ where: { isApproved: false } }),
      prisma.notice.count(),
      prisma.message.count({ where: { status: 'new' } }),
    ])

    return res.status(200).json({
      data: {
        subjects: {
          published: publishedSubjects,
          unpublished: unpublishedSubjects,
          total: publishedSubjects + unpublishedSubjects,
        },
        units: {
          published: publishedUnits,
          draft: draftUnits,
          total: publishedUnits + draftUnits,
        },
        resources: {
          approved: approvedResources,
          pending: pendingResources,
          total: approvedResources + pendingResources,
        },
        notices,
        messages: {
          new: newMessages,
        },
      },
    })
  } catch (err) {
    next(err)
  }
}
