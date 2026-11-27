// backend/src/routes/paper.routes.js
// Public routes for question papers: /api/papers/semester and /api/papers/summary.

import { Router } from 'express'
import { validateQuery } from '../middleware/validate.js'
import {
  papersSemesterQuerySchema,
  papersSummaryQuerySchema,
} from '../middleware/schemas/paper.query.schema.js'
import {
  getPapersBySemester,
  getPapersSummary,
} from '../controllers/paper.controller.js'

const router = Router()

// GET /api/papers/semester?university=<slug>&semester=<1-8>
router.get('/semester', validateQuery(papersSemesterQuerySchema), getPapersBySemester)

// GET /api/papers/summary?university=<slug>
router.get('/summary', validateQuery(papersSummaryQuerySchema), getPapersSummary)

export default router
