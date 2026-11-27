// routes/settings.routes.js
// Public endpoint GET /api/settings.

import { Router } from 'express'
import { getPublicSettings } from '../controllers/settings.controller.js'
import { validateQuery } from '../middleware/validate.js'
import { emptyPublicQuerySchema } from '../middleware/schemas/public.query.schema.js'
import { publicCacheControl } from '../middleware/publicCache.js'

const router = Router()

router.use(publicCacheControl)

// GET /api/settings
router.get('/', validateQuery(emptyPublicQuerySchema), getPublicSettings)

export default router
