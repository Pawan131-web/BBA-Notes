// controllers/admin.message.controller.js
// Admin handlers for /api/admin/messages.

import prisma from '../lib/prisma.js'
import { recordAudit } from '../lib/audit.js'

const messageSelect = {
  id: true,
  createdAt: true,
  type: true,
  name: true,
  email: true,
  message: true,
  status: true,
}

// GET /api/admin/messages
export async function listAdminMessages(req, res, next) {
  try {
    const { page, limit, status, type } = req.validatedQuery

    const where = {
      ...(status !== undefined ? { status } : {}),
      ...(type !== undefined ? { type } : {}),
    }

    const [total, messages] = await Promise.all([
      prisma.message.count({ where }),
      prisma.message.findMany({
        where,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
        select: messageSelect,
      }),
    ])

    return res.status(200).json({
      data: messages,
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

// PATCH /api/admin/messages/:id
export async function updateAdminMessageStatus(req, res, next) {
  try {
    const { id } = req.params
    const { status } = req.body

    const message = await prisma.message.update({
      where: { id },
      data: { status },
      select: messageSelect,
    })

    await recordAudit(req, {
      action: 'update_status',
      entity: 'message',
      entityId: message.id,
      summary: `Updated message #${message.id} status to ${status}`,
    })

    return res.status(200).json({ data: message })
  } catch (err) {
    next(err)
  }
}

// DELETE /api/admin/messages/:id
export async function deleteAdminMessage(req, res, next) {
  try {
    const { id } = req.params

    const deleted = await prisma.message.delete({
      where: { id },
      select: { id: true },
    })

    await recordAudit(req, {
      action: 'delete',
      entity: 'message',
      entityId: id,
      summary: `Deleted message #${id}`,
    })

    return res.status(200).json({ data: { id: deleted.id } })
  } catch (err) {
    next(err)
  }
}
