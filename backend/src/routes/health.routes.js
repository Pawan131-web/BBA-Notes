// routes/health.routes.js
// Mounts the health-check endpoint.

import { Router } from 'express'
import { validateQuery } from '../middleware/validate.js'
import { emptyPublicQuerySchema } from '../middleware/schemas/public.query.schema.js'
import { getHealth } from '../controllers/health.controller.js'

const router = Router()

// GET /api/health
router.get('/', validateQuery(emptyPublicQuerySchema), getHealth)

export default router
