// routes/content.routes.js
// Public endpoint GET /api/content.

import { Router } from 'express'
import { getPublicContent } from '../controllers/content.controller.js'
import { validateQuery } from '../middleware/validate.js'
import { emptyPublicQuerySchema } from '../middleware/schemas/public.query.schema.js'
import { publicCacheControl } from '../middleware/publicCache.js'

const router = Router()

router.use(publicCacheControl)

// GET /api/content
router.get('/', validateQuery(emptyPublicQuerySchema), getPublicContent)

export default router
