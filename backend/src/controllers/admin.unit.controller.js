// controllers/admin.unit.controller.js
// Admin CRUD handlers for /api/admin/subjects/:subjectId/units, /api/admin/units/:id,
// bulk publish via /api/admin/subjects/:subjectId/units/publish,
// and unit revisions via /api/admin/units/:id/revisions.

import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'

const unitListSelect = {
  id: true,
  createdAt: true,
  updatedAt: true,
  subjectId: true,
  unitNumber: true,
  title: true,
  summary: true,
  isPublished: true,
  publishAt: true,
  // content intentionally excluded from list responses
}

const unitDetailSelect = {
  ...unitListSelect,
  content: true,
}

// GET /api/admin/subjects/:subjectId/units
export async function listAdminUnits(req, res, next) {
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

    const [total, units] = await Promise.all([
      prisma.unit.count({ where }),
      prisma.unit.findMany({
        where,
        orderBy: { unitNumber: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          createdAt: true,
          updatedAt: true,
          subjectId: true,
          unitNumber: true,
          title: true,
          summary: true,
          isPublished: true,
          publishAt: true,
          content: true,
        },
      }),
    ])

    const data = units.map(({ content, ...u }) => ({
      ...u,
      containsVerify: Boolean(content && content.includes('[VERIFY')),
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

// POST /api/admin/subjects/:subjectId/units
export async function createAdminUnit(req, res, next) {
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

    const { force, ...data } = req.body

    const willBePublished = Boolean(data.isPublished)
    if (willBePublished && data.content && data.content.includes('[VERIFY') && !force) {
      return res.status(409).json({ error: 'Unit contains [VERIFY markers' })
    }

    const unit = await prisma.unit.create({
      data: {
        subjectId,
        ...data,
        publishAt: data.publishAt ? new Date(data.publishAt) : null,
      },
      select: unitDetailSelect,
    })

    await recordAudit(req, {
      action: 'create',
      entity: 'unit',
      entityId: unit.id,
      summary: `Created unit ${unit.unitNumber} of subject #${subjectId}`,
    })

    return res.status(201).json({ data: unit })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/units/:id
export async function getAdminUnit(req, res, next) {
  try {
    const { id } = req.params

    const unit = await prisma.unit.findUnique({
      where: { id },
      select: unitDetailSelect,
    })

    if (!unit) {
      const err = new Error('Unit not found')
      err.status = 404
      return next(err)
    }

    return res.status(200).json({ data: unit })
  } catch (err) {
    next(err)
  }
}

// PATCH /api/admin/units/:id
export async function updateAdminUnit(req, res, next) {
  try {
    const { id } = req.params

    const existingUnit = await prisma.unit.findUnique({
      where: { id },
      select: {
        id: true,
        subjectId: true,
        unitNumber: true,
        title: true,
        summary: true,
        content: true,
        isPublished: true,
        publishAt: true,
      },
    })

    if (!existingUnit) {
      const err = new Error('Unit not found')
      err.status = 404
      return next(err)
    }

    const { force, ...data } = req.body

    const willBePublished = data.isPublished !== undefined ? data.isPublished : existingUnit.isPublished
    const effectiveContent = data.content !== undefined ? data.content : existingUnit.content

    const isPublishing = data.isPublished === true || (willBePublished && data.content !== undefined)
    if (isPublishing && effectiveContent && effectiveContent.includes('[VERIFY') && !force) {
      return res.status(409).json({ error: 'Unit contains [VERIFY markers' })
    }

    // Check if title, summary, or content has changed
    const titleChanged = data.title !== undefined && data.title !== existingUnit.title
    const summaryChanged = data.summary !== undefined && data.summary !== existingUnit.summary
    const contentChanged = data.content !== undefined && data.content !== existingUnit.content

    if (titleChanged || summaryChanged || contentChanged) {
      // 1. Store previous version in UnitRevision
      await prisma.unitRevision.create({
        data: {
          unitId: existingUnit.id,
          title: existingUnit.title,
          summary: existingUnit.summary,
          content: existingUnit.content,
        },
      })

      // 2. Delete revisions beyond the newest 20 for this unit
      const excessRevisions = await prisma.unitRevision.findMany({
        where: { unitId: existingUnit.id },
        orderBy: { createdAt: 'desc' },
        skip: 20,
        select: { id: true },
      })

      if (excessRevisions.length > 0) {
        await prisma.unitRevision.deleteMany({
          where: { id: { in: excessRevisions.map((r) => r.id) } },
        })
      }
    }

    const updateData = {
      ...data,
      ...(data.publishAt !== undefined
        ? { publishAt: data.publishAt ? new Date(data.publishAt) : null }
        : {}),
    }

    const unit = await prisma.unit.update({
      where: { id },
      data: updateData,
      select: unitDetailSelect,
    })

    await recordAudit(req, {
      action: 'update',
      entity: 'unit',
      entityId: unit.id,
      summary: `Updated unit ${unit.unitNumber} of subject #${unit.subjectId}`,
    })

    return res.status(200).json({ data: unit })
  } catch (err) {
    next(err)
  }
}

// DELETE /api/admin/units/:id
export async function deleteAdminUnit(req, res, next) {
  try {
    const { id } = req.params

    const deleted = await prisma.unit.delete({
      where: { id },
      select: { id: true, unitNumber: true, subjectId: true },
    })

    await recordAudit(req, {
      action: 'delete',
      entity: 'unit',
      entityId: id,
      summary: `Deleted unit ${deleted.unitNumber} of subject #${deleted.subjectId}`,
    })

    return res.status(200).json({ data: { id: deleted.id } })
  } catch (err) {
    next(err)
  }
}

// POST /api/admin/subjects/:subjectId/units/publish
export async function publishAdminUnits(req, res, next) {
  try {
    const { subjectId } = req.params
    const { all, unitNumbers, publish, force } = req.body

    const result = await prisma.$transaction(async (tx) => {
      const subject = await tx.subject.findUnique({
        where: { id: subjectId },
        select: { id: true },
      })

      if (!subject) {
        const err = new Error('Subject not found')
        err.status = 404
        throw err
      }

      const where = all
        ? { subjectId }
        : { subjectId, unitNumber: { in: unitNumbers } }

      if (publish && !force) {
        const units = await tx.unit.findMany({
          where,
          select: { id: true, content: true },
        })

        const hasVerify = units.some((u) => u.content && u.content.includes('[VERIFY'))
        if (hasVerify) {
          const err = new Error('Unit contains [VERIFY markers')
          err.status = 409
          throw err
        }
      }

      const updateResult = await tx.unit.updateMany({
        where,
        data: { isPublished: publish },
      })

      return updateResult
    })

    await recordAudit(req, {
      action: publish ? 'publish' : 'unpublish',
      entity: 'unit',
      entityId: subjectId,
      summary: `${publish ? 'Published' : 'Unpublished'} ${result.count} unit(s) of subject #${subjectId}`,
    })

    return res.status(200).json({ data: { count: result.count } })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/units/:id/revisions
export async function listUnitRevisions(req, res, next) {
  try {
    const { id } = req.params

    const unit = await prisma.unit.findUnique({
      where: { id },
      select: { id: true },
    })

    if (!unit) {
      const err = new Error('Unit not found')
      err.status = 404
      return next(err)
    }

    const revisions = await prisma.unitRevision.findMany({
      where: { unitId: id },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        unitId: true,
        title: true,
        summary: true,
        content: true,
        createdAt: true,
      },
    })

    const data = revisions.map(({ content, ...r }) => ({
      ...r,
      wordCount: content ? (content.match(/\S+/g) || []).length : 0,
    }))

    return res.status(200).json({ data })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/units/:id/revisions/:revId
export async function getUnitRevision(req, res, next) {
  try {
    const { id, revId } = req.params

    const unit = await prisma.unit.findUnique({
      where: { id },
      select: { id: true },
    })

    if (!unit) {
      const err = new Error('Unit not found')
      err.status = 404
      return next(err)
    }

    const revision = await prisma.unitRevision.findFirst({
      where: { id: revId, unitId: id },
    })

    if (!revision) {
      const err = new Error('Unit revision not found')
      err.status = 404
      return next(err)
    }

    return res.status(200).json({
      data: {
        ...revision,
        wordCount: revision.content ? (revision.content.match(/\S+/g) || []).length : 0,
      },
    })
  } catch (err) {
    next(err)
  }
}

// POST /api/admin/units/:id/revisions/:revId/restore
export async function restoreUnitRevision(req, res, next) {
  try {
    const { id, revId } = req.params

    const unit = await prisma.unit.findUnique({
      where: { id },
      select: {
        id: true,
        subjectId: true,
        unitNumber: true,
        title: true,
        summary: true,
        content: true,
      },
    })

    if (!unit) {
      const err = new Error('Unit not found')
      err.status = 404
      return next(err)
    }

    const revision = await prisma.unitRevision.findFirst({
      where: { id: revId, unitId: id },
    })

    if (!revision) {
      const err = new Error('Unit revision not found')
      err.status = 404
      return next(err)
    }

    // 1. Store the current version as a revision first
    await prisma.unitRevision.create({
      data: {
        unitId: unit.id,
        title: unit.title,
        summary: unit.summary,
        content: unit.content,
      },
    })

    // 2. Delete revisions beyond the newest 20
    const excess = await prisma.unitRevision.findMany({
      where: { unitId: unit.id },
      orderBy: { createdAt: 'desc' },
      skip: 20,
      select: { id: true },
    })

    if (excess.length > 0) {
      await prisma.unitRevision.deleteMany({
        where: { id: { in: excess.map((r) => r.id) } },
      })
    }

    // 3. Update the unit with the revision's title, summary, content
    const updatedUnit = await prisma.unit.update({
      where: { id },
      data: {
        title: revision.title,
        summary: revision.summary,
        content: revision.content,
      },
      select: unitDetailSelect,
    })

    // 4. Record audit log
    await recordAudit(req, {
      action: 'restore',
      entity: 'unit',
      entityId: unit.id,
      summary: `Restored unit ${unit.unitNumber} of subject #${unit.subjectId} to revision #${revId}`,
    })

    return res.status(200).json({ data: updatedUnit })
  } catch (err) {
    next(err)
  }
}
