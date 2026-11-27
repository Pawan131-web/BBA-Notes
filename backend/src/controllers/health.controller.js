// controllers/health.controller.js
// Handles GET /api/health — pings the database with a fixed constant Prisma query
// (no raw SQL, no user input) and reports connectivity status.

import prisma from '../lib/prisma.js'

export async function getHealth(_req, res) {
  try {
    // Fixed constant Prisma query with no user input
    await prisma.university.findFirst({ select: { id: true } })
    return res.status(200).json({ status: 'ok', database: 'connected' })
  } catch {
    return res.status(503).json({ status: 'error', database: 'unreachable' })
  }
}
