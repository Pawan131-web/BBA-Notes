// controllers/admin.audit.controller.js
// Handles GET /api/admin/audit.

import prisma from '../lib/prisma.js'

export async function listAuditLogs(req, res, next) {
  try {
    const { page, limit, entity, action } = req.validatedQuery

    const where = {
      ...(entity ? { entity } : {}),
      ...(action ? { action } : {}),
    }

    const [total, records] = await Promise.all([
      prisma.auditLog.count({ where }),
      prisma.auditLog.findMany({
        where,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
    ])

    return res.status(200).json({
      data: records,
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
