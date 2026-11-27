// routes/resource.routes.js
// Public resource endpoints: GET /api/resources.

import { Router } from 'express'
import { listResources } from '../controllers/resource.controller.js'
import { validateQuery } from '../middleware/validate.js'
import { listPublicResourcesQuerySchema } from '../middleware/schemas/public.query.schema.js'
import { publicCacheControl } from '../middleware/publicCache.js'

const router = Router()

router.use(publicCacheControl)

// GET /api/resources
router.get('/', validateQuery(listPublicResourcesQuerySchema), listResources)

export default router
