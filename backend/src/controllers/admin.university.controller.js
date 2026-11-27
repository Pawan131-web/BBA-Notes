// controllers/admin.university.controller.js
// Admin CRUD handlers for /api/admin/universities.

import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'

const universitySelect = {
  id: true,
  createdAt: true,
  name: true,
  shortName: true,
  slug: true,
  logoUrl: true,
  description: true,
  type: true,
}

// GET /api/admin/universities
export async function listAdminUniversities(req, res, next) {
  try {
    const { page, limit } = req.validatedQuery

    const [total, universities] = await Promise.all([
      prisma.university.count(),
      prisma.university.findMany({
        orderBy: [{ name: 'asc' }, { id: 'asc' }],
        skip: (page - 1) * limit,
        take: limit,
        select: {
          ...universitySelect,
          _count: {
            select: {
              subjects: true, // counts ALL subjects (published and unpublished)
            },
          },
        },
      }),
    ])

    const data = universities.map(({ _count, ...u }) => ({
      ...u,
      subjectCount: _count.subjects,
    }))

    return res.status(200).json({
      data,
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

// POST /api/admin/universities
export async function createAdminUniversity(req, res, next) {
  try {
    const university = await prisma.university.create({
      data: req.body,
      select: universitySelect,
    })

    await recordAudit(req, {
      action: 'create',
      entity: 'university',
      entityId: university.id,
      summary: `Created university "${university.shortName || university.name}"`,
    })

    return res.status(201).json({ data: university })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/universities/:id
export async function getAdminUniversity(req, res, next) {
  try {
    const { id } = req.params

    const university = await prisma.university.findUnique({
      where: { id },
      select: {
        ...universitySelect,
        _count: {
          select: {
            subjects: true,
          },
        },
      },
    })

    if (!university) {
      const err = new Error('University not found')
      err.status = 404
      return next(err)
    }

    const { _count, ...u } = university
    return res.status(200).json({
      data: {
        ...u,
        subjectCount: _count.subjects,
      },
    })
  } catch (err) {
    next(err)
  }
}

// PATCH /api/admin/universities/:id
export async function updateAdminUniversity(req, res, next) {
  try {
    const { id } = req.params

    const university = await prisma.university.update({
      where: { id },
      data: req.body,
      select: universitySelect,
    })

    await recordAudit(req, {
      action: 'update',
      entity: 'university',
      entityId: university.id,
      summary: `Updated university "${university.shortName || university.name}"`,
    })

    return res.status(200).json({ data: university })
  } catch (err) {
    next(err)
  }
}

// DELETE /api/admin/universities/:id
export async function deleteAdminUniversity(req, res, next) {
  try {
    const { id } = req.params

    const deleted = await prisma.university.delete({
      where: { id },
      select: { id: true, name: true, shortName: true },
    })

    await recordAudit(req, {
      action: 'delete',
      entity: 'university',
      entityId: id,
      summary: `Deleted university "${deleted.shortName || deleted.name || id}"`,
    })

    return res.status(200).json({ data: { id: deleted.id } })
  } catch (err) {
    next(err)
  }
}
