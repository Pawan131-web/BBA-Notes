// routes/subject.routes.js
// Maps /api/subjects to subject controller actions with Zod param and query validation.

import { Router } from 'express'
import { validateParams, validateQuery } from '../middleware/validate.js'
import {
  listPublicSubjectsQuerySchema,
  emptyPublicQuerySchema,
  subjectSlugParamSchema,
  subjectUnitParamSchema,
} from '../middleware/schemas/public.query.schema.js'
import {
  listSubjects,
  getSubject,
  getUnit,
} from '../controllers/subject.controller.js'
import { publicCacheControl } from '../middleware/publicCache.js'

const router = Router()

router.use(publicCacheControl)

// GET /api/subjects
router.get('/', validateQuery(listPublicSubjectsQuerySchema), listSubjects)

// GET /api/subjects/:slug
router.get(
  '/:slug',
  validateParams(subjectSlugParamSchema),
  validateQuery(emptyPublicQuerySchema),
  getSubject,
)

// GET /api/subjects/:slug/units/:unitNumber
router.get(
  '/:slug/units/:unitNumber',
  validateParams(subjectUnitParamSchema),
  validateQuery(emptyPublicQuerySchema),
  getUnit,
)

export default router
