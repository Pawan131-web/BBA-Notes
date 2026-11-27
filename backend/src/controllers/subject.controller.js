// controllers/subject.controller.js
// Handles /api/subjects and /api/subjects/:slug/units/:unitNumber.

import prisma from '../lib/prisma.js'

// ─── Shared select shapes ─────────────────────────────────────────────────────

const universitySelect = { name: true, shortName: true, slug: true }

const UNIVERSITY_ALIASES = {
  tu: 'tribhuvan-university',
  pu: 'pokhara-university',
  ku: 'kathmandu-university',
  'pu-east': 'purbanchal-university',
  purbanchal: 'purbanchal-university',
}

// ─── GET /api/subjects ────────────────────────────────────────────────────────

export async function listSubjects(req, res, next) {
  try {
    const {
      university,
      semester: semesterNum,
      domain,
      program,
      search,
      sort,
      page,
      limit,
    } = req.validatedQuery

    const resolvedUniversity = university
      ? UNIVERSITY_ALIASES[university.toLowerCase()] || university
      : undefined

    const normalizedProgram = program ? program.toLowerCase().trim() : undefined

    // --- build where clause ---
    const where = {
      isPublished: true,
      ...(semesterNum !== undefined ? { semester: semesterNum } : {}),
      ...(domain ? { domain } : {}),
      ...(resolvedUniversity ? { university: { slug: resolvedUniversity } } : {}),
      ...(normalizedProgram === 'bba-finance'
        ? { program: { in: ['bba-finance', 'both'] } }
        : normalizedProgram === 'bba-general'
        ? { program: { in: ['bba-general', 'both', 'bba'] } }
        : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: 'insensitive' } },
              { description: { contains: search, mode: 'insensitive' } },
              { courseCode: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    }

    // --- build orderBy ---
    let orderBy
    if (sort === 'recommended') {
      orderBy = [{ semester: 'asc' }, { sortOrder: 'asc' }, { name: 'asc' }]
    } else if (sort === 'title') {
      orderBy = [{ name: 'asc' }]
    } else {
      // 'files' — handled via cursor-based workaround: we sort after fetching
      // Prisma does not support ordering by relation count in findMany directly,
      // so we pull the page manually after a count-ordered fetch.
      orderBy = [{ semester: 'asc' }, { sortOrder: 'asc' }, { name: 'asc' }] // fallback for pagination
    }

    const selectShape = {
      id: true,
      name: true,
      slug: true,
      semester: true,
      domain: true,
      courseCode: true,
      creditHours: true,
      description: true,
      coverImageUrl: true,
      coverStyle: true,
      sortOrder: true,
      university: { select: universitySelect },
      _count: {
        select: {
          units: { where: { isPublished: true } },
          resources: { where: { isApproved: true } },
        },
      },
    }

    if (sort === 'files') {
      // Fetch ALL matching subjects (without pagination), sort by resourceCount desc,
      // then slice the requested page. Acceptable for a university notes app where
      // the total subject count per query is small.
      const all = await prisma.subject.findMany({ where, select: selectShape })

      all.sort((a, b) => b._count.resources - a._count.resources)

      const total = all.length
      const slice = all.slice((page - 1) * limit, page * limit)

      const data = slice.map(({ _count, ...s }) => ({
        ...s,
        unitCount: _count.units,
        resourceCount: _count.resources,
      }))

      return res.status(200).json({ data, meta: { page, limit, total } })
    }

    // For 'recommended' and 'title' use Prisma pagination
    const [total, subjects] = await Promise.all([
      prisma.subject.count({ where }),
      prisma.subject.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: selectShape,
      }),
    ])

    const data = subjects.map(({ _count, ...s }) => ({
      ...s,
      unitCount: _count.units,
      resourceCount: _count.resources,
    }))

    return res.status(200).json({ data, meta: { page, limit, total } })
  } catch (err) {
    next(err)
  }
}

// ─── GET /api/subjects/:slug ──────────────────────────────────────────────────

export async function getSubject(req, res, next) {
  try {
    const { slug } = req.params

    const subject = await prisma.subject.findUnique({
      where: { slug },
      select: {
        id: true,
        name: true,
        slug: true,
        semester: true,
        domain: true,
        courseCode: true,
        creditHours: true,
        internalMarks: true,
        boardMarks: true,
        description: true,
        outline: true,
        coverImageUrl: true,
        coverStyle: true,
        sortOrder: true,
        isPublished: true,
        university: { select: universitySelect },
        units: {
          where: { isPublished: true },
          orderBy: { unitNumber: 'asc' },
          select: {
            id: true,
            unitNumber: true,
            title: true,
            summary: true,
            // content intentionally excluded
          },
        },
        resources: {
          where: { isApproved: true },
          orderBy: [{ type: 'asc' }, { year: 'desc' }],
          select: {
            id: true,
            type: true,
            title: true,
            url: true,
            year: true,
            sharedBy: true,
          },
        },
      },
    })

    if (!subject || !subject.isPublished) {
      return res.status(404).json({ error: 'Subject not found' })
    }

    // Strip the internal isPublished flag before sending
    const { isPublished: _ip, ...data } = subject

    return res.status(200).json({
      data: {
        ...data,
        outline: data.outline ?? [],
      },
    })
  } catch (err) {
    next(err)
  }
}

// ─── GET /api/subjects/:slug/units/:unitNumber ────────────────────────────────

export async function getUnit(req, res, next) {
  try {
    const { slug, unitNumber } = req.params

    // Verify subject exists and is published
    const subject = await prisma.subject.findUnique({
      where: { slug },
      select: { id: true, name: true, slug: true, isPublished: true },
    })

    if (!subject || !subject.isPublished) {
      return res.status(404).json({ error: 'Subject not found' })
    }

    // Fetch the requested unit
    const unit = await prisma.unit.findUnique({
      where: { subjectId_unitNumber: { subjectId: subject.id, unitNumber } },
      select: {
        id: true,
        unitNumber: true,
        title: true,
        summary: true,
        content: true,
        isPublished: true,
      },
    })

    if (!unit || !unit.isPublished) {
      return res.status(404).json({ error: 'Unit not found' })
    }

    // Find previous and next unit numbers among published units only
    const siblings = await prisma.unit.findMany({
      where: { subjectId: subject.id, isPublished: true },
      orderBy: { unitNumber: 'asc' },
      select: { unitNumber: true },
    })

    const idx = siblings.findIndex(u => u.unitNumber === unitNumber)
    const previousUnitNumber = idx > 0 ? siblings[idx - 1].unitNumber : null
    const nextUnitNumber = idx < siblings.length - 1 ? siblings[idx + 1].unitNumber : null

    // Strip internal isPublished before sending
    const { isPublished: _ip, ...unitData } = unit

    return res.status(200).json({
      data: {
        ...unitData,
        previousUnitNumber,
        nextUnitNumber,
        subject: { name: subject.name, slug: subject.slug },
      },
    })
  } catch (err) {
    next(err)
  }
}
