// controllers/university.controller.js
// Handles all /api/universities endpoints.

import prisma from '../lib/prisma.js'

// GET /api/universities
// Returns all universities ordered by name, with count of published subjects.
export async function listUniversities(_req, res, next) {
  try {
    const universities = await prisma.university.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        shortName: true,
        slug: true,
        logoUrl: true,
        description: true,
        type: true,
        _count: {
          select: {
            subjects: { where: { isPublished: true } },
          },
        },
      },
    })

    const data = universities.map(({ _count, ...u }) => ({
      ...u,
      subjectCount: _count.subjects,
    }))

    return res.status(200).json({ data })
  } catch (err) {
    next(err)
  }
}
