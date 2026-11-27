// controllers/notice.controller.js
// Handles all /api/notices endpoints.

import prisma from '../lib/prisma.js'

// GET /api/notices
// Returns published notices, pinned first then newest publishedAt.
export async function listNotices(req, res, next) {
  try {
    const { limit, type: typeFilter } = req.validatedQuery

    const where = {
      isPublished: true,
      ...(typeFilter ? { type: typeFilter } : {}),
    }

    const notices = await prisma.notice.findMany({
      where,
      orderBy: [{ isPinned: 'desc' }, { publishedAt: 'desc' }],
      take: limit,
      select: {
        id: true,
        title: true,
        body: true,
        imageUrl: true,
        videoUrl: true,
        type: true,
        tag: true,
        isPinned: true,
        publishedAt: true,
      },
    })

    return res.status(200).json({ data: notices })
  } catch (err) {
    next(err)
  }
}
