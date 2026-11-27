// routes/university.routes.js
// Maps /api/universities to university controller actions with query validation.

import { Router } from 'express'
import { validateQuery } from '../middleware/validate.js'
import { emptyPublicQuerySchema } from '../middleware/schemas/public.query.schema.js'
import { listUniversities } from '../controllers/university.controller.js'
import { publicCacheControl } from '../middleware/publicCache.js'

const router = Router()

router.use(publicCacheControl)

router.get('/', validateQuery(emptyPublicQuerySchema), listUniversities)

export default router
