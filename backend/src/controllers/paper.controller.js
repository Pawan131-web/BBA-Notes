// backend/src/controllers/paper.controller.js
// Public controller for published Question Papers and Semester Summaries.

import prisma from '../lib/prisma.js'
import { toFullMediaUrl } from '../lib/storage.js'

/**
 * GET /api/papers/semester?university=<slug>&semester=<1-8>
 * Returns published past and model papers for published subjects in the specified semester.
 */
export async function getPapersBySemester(req, res, next) {
  try {
    const { university: universitySlug, semester } = req.validatedQuery

    const university = await prisma.university.findUnique({
      where: { slug: universitySlug },
      select: { id: true, slug: true, name: true },
    })

    if (!university) {
      return res.status(404).json({ error: 'University not found' })
    }

    const subjects = await prisma.subject.findMany({
      where: {
        universityId: university.id,
        semester,
        isPublished: true,
        papers: {
          some: {
            isPublished: true,
          },
        },
      },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      include: {
        papers: {
          where: {
            isPublished: true,
          },
          orderBy: [{ year: 'desc' }, { label: 'asc' }],
          include: {
            pages: {
              orderBy: { pageNumber: 'asc' },
              select: {
                path: true,
                width: true,
                height: true,
              },
            },
          },
        },
      },
    })

    const pastList = []
    const modelList = []
    let pastCount = 0
    let modelCount = 0

    for (const subj of subjects) {
      const subjPast = subj.papers.filter((p) => p.category === 'past')
      const subjModel = subj.papers.filter((p) => p.category === 'model')

      if (subjPast.length > 0) {
        pastCount += subjPast.length
        pastList.push({
          subject: {
            name: subj.name,
            slug: subj.slug,
          },
          papers: subjPast.map((p) => ({
            id: p.id,
            label: p.label,
            year: p.year,
            thumb: toFullMediaUrl(p.thumbPath),
            pageCount: p.pages.length,
            pages: p.pages.map((page) => ({
              src: toFullMediaUrl(page.path),
              width: page.width,
              height: page.height,
            })),
          })),
        })
      }

      if (subjModel.length > 0) {
        modelCount += subjModel.length
        modelList.push({
          subject: {
            name: subj.name,
            slug: subj.slug,
          },
          papers: subjModel.map((p) => ({
            id: p.id,
            label: p.label,
            year: p.year,
            thumb: toFullMediaUrl(p.thumbPath),
            pageCount: p.pages.length,
            pages: p.pages.map((page) => ({
              src: toFullMediaUrl(page.path),
              width: page.width,
              height: page.height,
            })),
          })),
        })
      }
    }

    res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300')

    return res.status(200).json({
      counts: {
        past: pastCount,
        model: modelCount,
      },
      past: pastList,
      model: modelList,
    })
  } catch (err) {
    next(err)
  }
}

/**
 * GET /api/papers/summary?university=<slug>
 * Returns question paper counts per semester for published papers and subjects.
 */
export async function getPapersSummary(req, res, next) {
  try {
    const { university: universitySlug } = req.validatedQuery

    const university = await prisma.university.findUnique({
      where: { slug: universitySlug },
      select: { id: true, slug: true, name: true },
    })

    if (!university) {
      return res.status(404).json({ error: 'University not found' })
    }

    const papers = await prisma.paper.findMany({
      where: {
        isPublished: true,
        subject: {
          universityId: university.id,
          isPublished: true,
        },
      },
      select: {
        category: true,
        subject: {
          select: { semester: true },
        },
      },
    })

    const semesters = {}
    for (let s = 1; s <= 8; s++) {
      semesters[s] = { past: 0, model: 0, total: 0 }
    }

    for (const p of papers) {
      const s = p.subject.semester
      if (semesters[s]) {
        if (p.category === 'past') {
          semesters[s].past += 1
        } else if (p.category === 'model') {
          semesters[s].model += 1
        }
        semesters[s].total += 1
      }
    }

    res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300')

    return res.status(200).json({
      data: {
        university: university.slug,
        semesters,
        total: papers.length,
      },
    })
  } catch (err) {
    next(err)
  }
}
