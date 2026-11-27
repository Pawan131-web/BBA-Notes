// controllers/admin.resource.controller.js
// Admin CRUD handlers for /api/admin/subjects/:subjectId/resources and /api/admin/resources/:id.

import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'

const resourceSelect = {
  id: true,
  createdAt: true,
  subjectId: true,
  type: true,
  title: true,
  url: true,
  year: true,
  sharedBy: true,
  isApproved: true,
}

// GET /api/admin/resources
export async function listAllAdminResources(req, res, next) {
  try {
    const { page, limit, type, isApproved, subjectId, search } = req.validatedQuery

    const where = {
      ...(type ? { type } : {}),
      ...(isApproved !== undefined ? { isApproved } : {}),
      ...(subjectId !== undefined ? { subjectId } : {}),
      ...(search
        ? {
            title: { contains: search, mode: 'insensitive' },
          }
        : {}),
    }

    const [total, resources] = await Promise.all([
      prisma.resource.count({ where }),
      prisma.resource.findMany({
        where,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
        select: {
          ...resourceSelect,
          subject: {
            select: {
              id: true,
              name: true,
              slug: true,
              universityId: true,
            },
          },
        },
      }),
    ])

    return res.status(200).json({
      data: resources,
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

// GET /api/admin/subjects/:subjectId/resources
export async function listAdminResources(req, res, next) {
  try {
    const { subjectId } = req.params
    const { page, limit } = req.validatedQuery

    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      select: { id: true },
    })

    if (!subject) {
      const err = new Error('Subject not found')
      err.status = 404
      return next(err)
    }

    const where = { subjectId }

    const [total, resources] = await Promise.all([
      prisma.resource.count({ where }),
      prisma.resource.findMany({
        where,
        orderBy: [{ type: 'asc' }, { year: 'desc' }, { createdAt: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
        select: resourceSelect,
      }),
    ])

    return res.status(200).json({
      data: resources,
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

// POST /api/admin/subjects/:subjectId/resources
export async function createAdminResource(req, res, next) {
  try {
    const { subjectId } = req.params

    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      select: { id: true },
    })

    if (!subject) {
      const err = new Error('Subject not found')
      err.status = 404
      return next(err)
    }

    const resource = await prisma.resource.create({
      data: {
        subjectId,
        ...req.body,
      },
      select: resourceSelect,
    })

    await recordAudit(req, {
      action: 'create',
      entity: 'resource',
      entityId: resource.id,
      summary: `Created resource "${resource.title}"`,
    })

    return res.status(201).json({ data: resource })
  } catch (err) {
    next(err)
  }
}

// PATCH /api/admin/resources/:id
export async function updateAdminResource(req, res, next) {
  try {
    const { id } = req.params

    const resource = await prisma.resource.update({
      where: { id },
      data: req.body,
      select: resourceSelect,
    })

    await recordAudit(req, {
      action: 'update',
      entity: 'resource',
      entityId: resource.id,
      summary: `Updated resource "${resource.title}"`,
    })

    return res.status(200).json({ data: resource })
  } catch (err) {
    next(err)
  }
}

// DELETE /api/admin/resources/:id
export async function deleteAdminResource(req, res, next) {
  try {
    const { id } = req.params

    const deleted = await prisma.resource.delete({
      where: { id },
      select: { id: true, title: true },
    })

    await recordAudit(req, {
      action: 'delete',
      entity: 'resource',
      entityId: id,
      summary: `Deleted resource "${deleted.title || id}"`,
    })

    return res.status(200).json({ data: { id: deleted.id } })
  } catch (err) {
    next(err)
  }
}
