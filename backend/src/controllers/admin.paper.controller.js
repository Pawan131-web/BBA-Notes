// backend/src/controllers/admin.paper.controller.js
// Admin controller for Question Papers and Paper Pages management.

import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'
import {
  processPageImage,
  processThumbnailImage,
  saveBufferAtomically,
} from '../lib/paperImage.js'
import {
  toFullMediaUrl,
  deleteRelativeFile,
  deletePaperDirectory,
  getStorageStats,
} from '../lib/storage.js'
import { checkAndRecordUpload } from '../middleware/paperUploadLimiter.js'

/**
 * GET /api/admin/papers
 * Lists question papers with filtering and pagination.
 */
export async function listAdminPapers(req, res, next) {
  try {
    const { page, limit, university, semester, category, subjectId, isPublished, search } =
      req.validatedQuery

    const where = {
      ...(category ? { category } : {}),
      ...(isPublished !== undefined ? { isPublished } : {}),
      ...(subjectId !== undefined ? { subjectId } : {}),
      ...(search ? { label: { contains: search, mode: 'insensitive' } } : {}),
    }

    if (university || semester) {
      where.subject = {
        ...(university ? { university: { slug: university } } : {}),
        ...(semester ? { semester } : {}),
      }
    }

    const [total, papers] = await Promise.all([
      prisma.paper.count({ where }),
      prisma.paper.findMany({
        where,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
        include: {
          pages: {
            select: { id: true, bytes: true },
          },
          subject: {
            select: {
              id: true,
              name: true,
              slug: true,
              semester: true,
              universityId: true,
              university: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                },
              },
            },
          },
        },
      }),
    ])

    const data = papers.map((paper) => {
      const pageCount = paper.pages.length
      const totalBytes = paper.pages.reduce((acc, p) => acc + p.bytes, 0)
      return {
        id: paper.id,
        subjectId: paper.subjectId,
        category: paper.category,
        label: paper.label,
        year: paper.year,
        thumb: toFullMediaUrl(paper.thumbPath),
        thumbPath: paper.thumbPath,
        isPublished: paper.isPublished,
        pageCount,
        totalBytes,
        createdAt: paper.createdAt,
        updatedAt: paper.updatedAt,
        subject: paper.subject,
      }
    })

    return res.status(200).json({
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * POST /api/admin/papers
 * Creates a new question paper metadata row.
 */
export async function createPaper(req, res, next) {
  try {
    const { subjectId, category, label, year, isPublished } = req.body

    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      select: { id: true },
    })

    if (!subject) {
      return res.status(400).json({ error: 'Subject not found' })
    }

    const paper = await prisma.paper.create({
      data: {
        subjectId,
        category,
        label,
        year: year ?? null,
        isPublished: isPublished ?? false,
      },
      include: {
        subject: {
          select: {
            id: true,
            name: true,
            slug: true,
            semester: true,
          },
        },
      },
    })

    await recordAudit(req, {
      action: 'create',
      entity: 'paper',
      entityId: paper.id,
      summary: 'Created question paper',
    })

    return res.status(201).json({
      data: {
        ...paper,
        thumb: toFullMediaUrl(paper.thumbPath),
        pageCount: 0,
        totalBytes: 0,
        pages: [],
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/admin/papers/:id
 * Fetches paper details and all its pages.
 */
export async function getAdminPaper(req, res, next) {
  try {
    const { id } = req.params

    const paper = await prisma.paper.findUnique({
      where: { id },
      include: {
        pages: {
          orderBy: { pageNumber: 'asc' },
        },
        subject: {
          select: {
            id: true,
            name: true,
            slug: true,
            semester: true,
            university: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
          },
        },
      },
    })

    if (!paper) {
      return res.status(404).json({ error: 'Paper not found' })
    }

    const pageCount = paper.pages.length
    const totalBytes = paper.pages.reduce((acc, p) => acc + p.bytes, 0)

    return res.status(200).json({
      data: {
        id: paper.id,
        subjectId: paper.subjectId,
        category: paper.category,
        label: paper.label,
        year: paper.year,
        thumb: toFullMediaUrl(paper.thumbPath),
        thumbPath: paper.thumbPath,
        isPublished: paper.isPublished,
        pageCount,
        totalBytes,
        createdAt: paper.createdAt,
        updatedAt: paper.updatedAt,
        subject: paper.subject,
        pages: paper.pages.map((p) => ({
          id: p.id,
          pageNumber: p.pageNumber,
          width: p.width,
          height: p.height,
          bytes: p.bytes,
          path: p.path,
          url: toFullMediaUrl(p.path),
        })),
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * PATCH /api/admin/papers/:id
 * Updates paper metadata.
 */
export async function updatePaper(req, res, next) {
  try {
    const { id } = req.params
    const { label, year, category, isPublished } = req.body

    const existing = await prisma.paper.findUnique({
      where: { id },
      select: { id: true, subjectId: true, category: true, label: true },
    })

    if (!existing) {
      return res.status(404).json({ error: 'Paper not found' })
    }

    const updateData = {}
    if (label !== undefined) updateData.label = label
    if (year !== undefined) updateData.year = year
    if (category !== undefined) updateData.category = category
    if (isPublished !== undefined) updateData.isPublished = isPublished

    const updated = await prisma.paper.update({
      where: { id },
      data: updateData,
      include: {
        pages: {
          orderBy: { pageNumber: 'asc' },
        },
        subject: {
          select: {
            id: true,
            name: true,
            slug: true,
            semester: true,
          },
        },
      },
    })

    await recordAudit(req, {
      action: 'update',
      entity: 'paper',
      entityId: id,
      summary: 'Updated question paper',
    })

    const pageCount = updated.pages.length
    const totalBytes = updated.pages.reduce((acc, p) => acc + p.bytes, 0)

    return res.status(200).json({
      data: {
        ...updated,
        thumb: toFullMediaUrl(updated.thumbPath),
        pageCount,
        totalBytes,
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * DELETE /api/admin/papers/:id
 * Deletes rows in transaction, then removes files from disk.
 */
export async function deletePaper(req, res, next) {
  try {
    const { id } = req.params

    const existing = await prisma.paper.findUnique({
      where: { id },
      select: { id: true },
    })

    if (!existing) {
      return res.status(404).json({ error: 'Paper not found' })
    }

    await prisma.$transaction(async (tx) => {
      await tx.paper.delete({ where: { id } })
    })

    await recordAudit(req, {
      action: 'delete',
      entity: 'paper',
      entityId: id,
      summary: 'Deleted question paper',
    })

    // Remove files from disk; log to audit on failure
    try {
      deletePaperDirectory(id)
    } catch (fileErr) {
      await recordAudit(req, {
        action: 'delete_file_failure',
        entity: 'paper',
        entityId: id,
        summary: 'Failed to delete paper files from disk',
      })
    }

    return res.status(200).json({ success: true })
  } catch (err) {
    next(err)
  }
}

/**
 * POST /api/admin/papers/:id/pages
 * Uploads, processes, watermarks, and stores paper pages.
 */
export async function uploadPaperPages(req, res, next) {
  const { id } = req.params
  const files = req.files || []

  if (files.length === 0) {
    return res.status(400).json({ error: 'No files uploaded' })
  }

  if (files.length > 12) {
    return res.status(400).json({ error: 'At most 12 files per request' })
  }

  const allowed = checkAndRecordUpload(req.user?.id, files.length)
  if (!allowed) {
    return res.status(429).json({ error: 'Upload rate limit exceeded. At most 60 files per 10 minutes.' })
  }

  const paper = await prisma.paper.findUnique({
    where: { id },
    select: { id: true, thumbPath: true },
  })

  if (!paper) {
    return res.status(404).json({ error: 'Paper not found' })
  }

  let rotates = []
  if (req.body?.rotates) {
    if (Array.isArray(req.body.rotates)) {
      rotates = req.body.rotates.map(Number)
    } else if (typeof req.body.rotates === 'string') {
      try {
        const parsed = JSON.parse(req.body.rotates)
        rotates = Array.isArray(parsed) ? parsed.map(Number) : [Number(parsed)]
      } catch {
        rotates = req.body.rotates.split(',').map((s) => Number(s.trim()))
      }
    }
  }

  const force = req.body?.force === 'true' || req.body?.force === true

  const maxAgg = await prisma.paperPage.aggregate({
    where: { paperId: id },
    _max: { pageNumber: true },
  })
  const startPageNum = (maxAgg._max.pageNumber || 0) + 1

  const writtenRelativeFiles = []
  const processedPages = []
  let createdThumbPath = null

  try {
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const rotate = rotates[i] || 0
      const pageNumber = startPageNum + i

      // 1. Process page through sharp pipeline
      const pageResult = await processPageImage(file.buffer, { rotate, force })
      const savedPage = saveBufferAtomically(pageResult.buffer, id, 'page')
      writtenRelativeFiles.push(savedPage.relativePath)

      // 2. If first page of this paper and no thumb exists, create 360px thumbnail
      if (pageNumber === 1 && !paper.thumbPath && !createdThumbPath) {
        const thumbResult = await processThumbnailImage(file.buffer, { rotate })
        const savedThumb = saveBufferAtomically(thumbResult.buffer, id, 'thumb')
        writtenRelativeFiles.push(savedThumb.relativePath)
        createdThumbPath = savedThumb.relativePath
      }

      processedPages.push({
        paperId: id,
        pageNumber,
        path: savedPage.relativePath,
        width: pageResult.width,
        height: pageResult.height,
        bytes: pageResult.bytes,
      })
    }
  } catch (procErr) {
    // Delete files written so far if processing fails
    for (const rel of writtenRelativeFiles) {
      try {
        deleteRelativeFile(rel)
      } catch {}
    }
    return res.status(400).json({ error: procErr.message })
  }

  // 3. Database insert in transaction; rollback written files if insert fails
  try {
    const createdPages = await prisma.$transaction(async (tx) => {
      const pages = []
      for (const p of processedPages) {
        const row = await tx.paperPage.create({
          data: p,
        })
        pages.push(row)
      }

      if (createdThumbPath) {
        await tx.paper.update({
          where: { id },
          data: { thumbPath: createdThumbPath },
        })
      }

      return pages
    })

    await recordAudit(req, {
      action: 'upload_pages',
      entity: 'paper',
      entityId: id,
      summary: 'Uploaded question paper pages',
    })

    return res.status(201).json({
      data: createdPages.map((p) => ({
        id: p.id,
        pageNumber: p.pageNumber,
        width: p.width,
        height: p.height,
        bytes: p.bytes,
        path: p.path,
        url: toFullMediaUrl(p.path),
      })),
    })
  } catch (dbErr) {
    for (const rel of writtenRelativeFiles) {
      try {
        deleteRelativeFile(rel)
      } catch {}
    }
    next(dbErr)
  }
}

/**
 * PATCH /api/admin/papers/:id/pages/order
 * Renumbers all pages of a paper in the given order.
 */
export async function reorderPaperPages(req, res, next) {
  try {
    const { id } = req.params
    const { pageIds } = req.body

    const paper = await prisma.paper.findUnique({
      where: { id },
      select: { id: true },
    })

    if (!paper) {
      return res.status(404).json({ error: 'Paper not found' })
    }

    const currentPages = await prisma.paperPage.findMany({
      where: { paperId: id },
      select: { id: true },
    })

    const currentIdsSet = new Set(currentPages.map((p) => p.id))
    if (pageIds.length !== currentPages.length || !pageIds.every((pid) => currentIdsSet.has(pid))) {
      return res.status(400).json({ error: 'pageIds must include all existing page IDs of this paper' })
    }

    // Renumber in transaction: use negative temporary numbers first to avoid unique constraint collisions
    const updatedPages = await prisma.$transaction(async (tx) => {
      for (let i = 0; i < pageIds.length; i++) {
        await tx.paperPage.update({
          where: { id: pageIds[i] },
          data: { pageNumber: -(i + 1) },
        })
      }

      const results = []
      for (let i = 0; i < pageIds.length; i++) {
        const page = await tx.paperPage.update({
          where: { id: pageIds[i] },
          data: { pageNumber: i + 1 },
        })
        results.push(page)
      }

      return results
    })

    await recordAudit(req, {
      action: 'reorder_pages',
      entity: 'paper',
      entityId: id,
      summary: 'Reordered question paper pages',
    })

    return res.status(200).json({
      data: updatedPages.map((p) => ({
        id: p.id,
        pageNumber: p.pageNumber,
        width: p.width,
        height: p.height,
        bytes: p.bytes,
        path: p.path,
        url: toFullMediaUrl(p.path),
      })),
    })
  } catch (err) {
    next(err)
  }
}

/**
 * DELETE /api/admin/papers/:id/pages/:pageId
 * Removes a page from disk and renumbers the remaining pages.
 */
export async function deletePaperPage(req, res, next) {
  try {
    const { id, pageId } = req.params

    const page = await prisma.paperPage.findFirst({
      where: { id: pageId, paperId: id },
    })

    if (!page) {
      return res.status(404).json({ error: 'Page not found' })
    }

    // Remove file from disk
    try {
      deleteRelativeFile(page.path)
    } catch (err) {
      console.warn(`[admin.paper] Notice: Could not remove file ${page.path}: ${err.message}`)
    }

    await prisma.$transaction(async (tx) => {
      await tx.paperPage.delete({ where: { id: pageId } })

      const remaining = await tx.paperPage.findMany({
        where: { paperId: id },
        orderBy: { pageNumber: 'asc' },
      })

      // Temporary negative renumbering
      for (let i = 0; i < remaining.length; i++) {
        await tx.paperPage.update({
          where: { id: remaining[i].id },
          data: { pageNumber: -(i + 1) },
        })
      }

      // Final sequential renumbering 1..N
      for (let i = 0; i < remaining.length; i++) {
        await tx.paperPage.update({
          where: { id: remaining[i].id },
          data: { pageNumber: i + 1 },
        })
      }
    })

    await recordAudit(req, {
      action: 'delete_page',
      entity: 'paper',
      entityId: id,
      summary: 'Deleted question paper page',
    })

    return res.status(200).json({ success: true })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/admin/papers/storage
 * Returns current upload directory storage usage and limit.
 */
export async function getStorage(req, res, next) {
  try {
    const stats = getStorageStats()
    return res.status(200).json({
      data: {
        usedMb: stats.usedMb,
        limitMb: stats.limitMb,
        fileCount: stats.fileCount,
      },
    })
  } catch (err) {
    next(err)
  }
}
