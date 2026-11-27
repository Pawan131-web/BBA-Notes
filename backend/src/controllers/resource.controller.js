// controllers/resource.controller.js
// Handles public GET /api/resources.
// Returns only approved resources of published subjects, ordered by newest year first, then title.

import prisma from '../lib/prisma.js'

const UNIVERSITY_ALIASES = {
  tu: 'tribhuvan-university',
  pu: 'pokhara-university',
  ku: 'kathmandu-university',
  'pu-east': 'purbanchal-university',
  purbanchal: 'purbanchal-university',
}

export async function listResources(req, res, next) {
  try {
    const { type, university, semester, search, page, limit } = req.validatedQuery

    const resolvedUniversity = university
      ? UNIVERSITY_ALIASES[university.toLowerCase()] || university
      : undefined

    const where = {
      isApproved: true,
      subject: {
        isPublished: true,
        ...(semester !== undefined ? { semester } : {}),
        ...(resolvedUniversity ? { university: { slug: resolvedUniversity } } : {}),
      },
      ...(type ? { type } : {}),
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
        orderBy: [{ year: { sort: 'desc', nulls: 'last' } }, { title: 'asc' }],
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          type: true,
          title: true,
          url: true,
          year: true,
          sharedBy: true,
          subject: {
            select: {
              name: true,
              slug: true,
              semester: true,
              university: {
                select: {
                  name: true,
                  shortName: true,
                  slug: true,
                },
              },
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
