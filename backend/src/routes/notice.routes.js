// routes/notice.routes.js
// Maps /api/notices to notice controller actions with query validation.

import { Router } from 'express'
import { validateQuery } from '../middleware/validate.js'
import { listPublicNoticesQuerySchema } from '../middleware/schemas/public.query.schema.js'
import { listNotices } from '../controllers/notice.controller.js'
import { publicCacheControl } from '../middleware/publicCache.js'

const router = Router()

router.use(publicCacheControl)

router.get('/', validateQuery(listPublicNoticesQuerySchema), listNotices)

export default router
