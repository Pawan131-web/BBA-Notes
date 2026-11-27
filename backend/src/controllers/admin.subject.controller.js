// controllers/admin.subject.controller.js
// Admin CRUD handlers for /api/admin/subjects.

import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'

const universitySummarySelect = {
  id: true,
  name: true,
  shortName: true,
  slug: true,
}

const subjectSummarySelect = {
  id: true,
  createdAt: true,
  updatedAt: true,
  universityId: true,
  semester: true,
  name: true,
  slug: true,
  courseCode: true,
  creditHours: true,
  internalMarks: true,
  boardMarks: true,
  domain: true,
  description: true,
  coverImageUrl: true,
  coverStyle: true,
  sortOrder: true,
  isPublished: true,
  university: { select: universitySummarySelect },
}

const subjectSelect = {
  ...subjectSummarySelect,
  outline: true,
}

// GET /api/admin/subjects
export async function listAdminSubjects(req, res, next) {
  try {
    const { page, limit, universityId, semester, isPublished, search } =
      req.validatedQuery

    const where = {
      ...(universityId !== undefined ? { universityId } : {}),
      ...(semester !== undefined ? { semester } : {}),
      ...(isPublished !== undefined ? { isPublished } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: 'insensitive' } },
              { slug: { contains: search, mode: 'insensitive' } },
              { courseCode: { contains: search, mode: 'insensitive' } },
              { description: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    }

    const [total, subjects] = await Promise.all([
      prisma.subject.count({ where }),
      prisma.subject.findMany({
        where,
        orderBy: [{ semester: 'asc' }, { sortOrder: 'asc' }, { name: 'asc' }, { id: 'asc' }],
        skip: (page - 1) * limit,
        take: limit,
        select: {
          ...subjectSummarySelect,
          _count: {
            select: {
              units: true,
              resources: true, // counts ALL resources (approved and unapproved)
            },
          },
        },
      }),
    ])

    const data = subjects.map(({ _count, ...s }) => ({
      ...s,
      unitCount: _count.units,
      resourceCount: _count.resources,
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

// POST /api/admin/subjects
export async function createAdminSubject(req, res, next) {
  try {
    const { universityId } = req.body

    const university = await prisma.university.findUnique({
      where: { id: universityId },
      select: { id: true },
    })

    if (!university) {
      const err = new Error('University not found')
      err.status = 404
      return next(err)
    }

    const subject = await prisma.subject.create({
      data: req.body,
      select: subjectSelect,
    })

    await recordAudit(req, {
      action: 'create',
      entity: 'subject',
      entityId: subject.id,
      summary: `Created subject "${subject.slug}"`,
    })

    return res.status(201).json({ data: subject })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/subjects/:id
export async function getAdminSubject(req, res, next) {
  try {
    const { id } = req.params

    const subject = await prisma.subject.findUnique({
      where: { id },
      select: {
        ...subjectSelect,
        units: {
          orderBy: { unitNumber: 'asc' },
          select: {
            id: true,
            createdAt: true,
            updatedAt: true,
            subjectId: true,
            unitNumber: true,
            title: true,
            summary: true,
            isPublished: true,
            // content intentionally excluded
          },
        },
        resources: {
          orderBy: [{ type: 'asc' }, { year: 'desc' }, { id: 'asc' }],
          select: {
            id: true,
            createdAt: true,
            subjectId: true,
            type: true,
            title: true,
            url: true,
            year: true,
            sharedBy: true,
            isApproved: true,
          },
        },
      },
    })

    if (!subject) {
      const err = new Error('Subject not found')
      err.status = 404
      return next(err)
    }

    return res.status(200).json({ data: subject })
  } catch (err) {
    next(err)
  }
}

// PATCH /api/admin/subjects/:id
export async function updateAdminSubject(req, res, next) {
  try {
    const { id } = req.params

    if (req.body.universityId !== undefined) {
      const university = await prisma.university.findUnique({
        where: { id: req.body.universityId },
        select: { id: true },
      })

      if (!university) {
        const err = new Error('University not found')
        err.status = 404
        return next(err)
      }
    }

    const subject = await prisma.subject.update({
      where: { id },
      data: req.body,
      select: subjectSelect,
    })

    await recordAudit(req, {
      action: 'update',
      entity: 'subject',
      entityId: subject.id,
      summary: `Updated subject "${subject.slug}"`,
    })

    return res.status(200).json({ data: subject })
  } catch (err) {
    next(err)
  }
}

// DELETE /api/admin/subjects/:id
export async function deleteAdminSubject(req, res, next) {
  try {
    const { id } = req.params

    const deleted = await prisma.subject.delete({
      where: { id },
      select: { id: true, slug: true },
    })

    await recordAudit(req, {
      action: 'delete',
      entity: 'subject',
      entityId: id,
      summary: `Deleted subject "${deleted.slug || id}"`,
    })

    return res.status(200).json({ data: { id: deleted.id } })
  } catch (err) {
    next(err)
  }
}
