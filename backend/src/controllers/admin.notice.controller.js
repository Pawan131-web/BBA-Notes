// controllers/admin.notice.controller.js
// Admin CRUD handlers for /api/admin/notices.

import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'

const noticeSelect = {
  id: true,
  createdAt: true,
  title: true,
  body: true,
  imageUrl: true,
  videoUrl: true,
  type: true,
  tag: true,
  isPinned: true,
  isPublished: true,
  publishedAt: true,
}

// GET /api/admin/notices
export async function listAdminNotices(req, res, next) {
  try {
    const { page, limit } = req.validatedQuery

    const [total, notices] = await Promise.all([
      prisma.notice.count(),
      prisma.notice.findMany({
        orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
        select: noticeSelect,
      }),
    ])

    return res.status(200).json({
      data: notices,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (err) {
    next(err)
  }
}

// POST /api/admin/notices
export async function createAdminNotice(req, res, next) {
  try {
    const data = {
      ...req.body,
      publishedAt: req.body.isPublished ? new Date() : null,
    }

    const notice = await prisma.notice.create({
      data,
      select: noticeSelect,
    })

    await recordAudit(req, {
      action: 'create',
      entity: 'notice',
      entityId: notice.id,
      summary: `Created notice "${notice.title}"`,
    })

    return res.status(201).json({ data: notice })
  } catch (err) {
    next(err)
  }
}

// PATCH /api/admin/notices/:id
export async function updateAdminNotice(req, res, next) {
  try {
    const { id } = req.params

    const existing = await prisma.notice.findUnique({
      where: { id },
      select: { id: true, publishedAt: true },
    })

    if (!existing) {
      const err = new Error('Notice not found')
      err.status = 404
      return next(err)
    }

    const data = { ...req.body }
    if (data.isPublished === true && existing.publishedAt === null) {
      data.publishedAt = new Date()
    }

    const notice = await prisma.notice.update({
      where: { id },
      data,
      select: noticeSelect,
    })

    await recordAudit(req, {
      action: 'update',
      entity: 'notice',
      entityId: notice.id,
      summary: `Updated notice "${notice.title}"`,
    })

    return res.status(200).json({ data: notice })
  } catch (err) {
    next(err)
  }
}

// DELETE /api/admin/notices/:id
export async function deleteAdminNotice(req, res, next) {
  try {
    const { id } = req.params

    const deleted = await prisma.notice.delete({
      where: { id },
      select: { id: true, title: true },
    })

    await recordAudit(req, {
      action: 'delete',
      entity: 'notice',
      entityId: id,
      summary: `Deleted notice "${deleted.title || id}"`,
    })

    return res.status(200).json({ data: { id: deleted.id } })
  } catch (err) {
    next(err)
  }
}
