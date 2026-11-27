// backend/src/routes/admin.paper.routes.js
// Admin routes for question paper and page management.

import { Router } from 'express'
import multer from 'multer'
import { checkOrigin } from '../middleware/checkOrigin.js'
import { requireAdmin } from '../middleware/requireAdmin.js'
import { validate, validateParams, validateQuery } from '../middleware/validate.js'
import {
  listAdminPapersQuerySchema,
  createPaperSchema,
  updatePaperSchema,
  paperIdParamSchema,
  paperPageParamSchema,
  reorderPagesSchema,
} from '../middleware/schemas/admin.paper.schema.js'
import {
  listAdminPapers,
  createPaper,
  getAdminPaper,
  updatePaper,
  deletePaper,
  uploadPaperPages,
  reorderPaperPages,
  deletePaperPage,
  getStorage,
} from '../controllers/admin.paper.controller.js'

const router = Router()

// All admin paper routes require valid origin and active admin session
router.use(checkOrigin)
router.use(requireAdmin)

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 8 * 1024 * 1024, // 8 MB
    files: 12,
  },
})

function handleUploadMiddleware(req, res, next) {
  upload.array('files', 12)(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'File exceeds maximum size of 8 MB' })
      }
      if (err.code === 'LIMIT_FILE_COUNT' || err.code === 'LIMIT_UNEXPECTED_FILE') {
        return res.status(400).json({ error: 'At most 12 files per request' })
      }
      return res.status(400).json({ error: err.message || 'File upload error' })
    }
    next()
  })
}

// Storage stats route (must come before /:id)
router.get('/storage', getStorage)

// List and Create papers
router.get('/', validateQuery(listAdminPapersQuerySchema), listAdminPapers)
router.post('/', validate(createPaperSchema), createPaper)

// Single paper detail, update, delete
router.get('/:id', validateParams(paperIdParamSchema), getAdminPaper)
router.patch('/:id', validateParams(paperIdParamSchema), validate(updatePaperSchema), updatePaper)
router.delete('/:id', validateParams(paperIdParamSchema), deletePaper)

// Page upload, reorder, delete
router.post('/:id/pages', validateParams(paperIdParamSchema), handleUploadMiddleware, uploadPaperPages)
router.patch('/:id/pages/order', validateParams(paperIdParamSchema), validate(reorderPagesSchema), reorderPaperPages)
router.delete('/:id/pages/:pageId', validateParams(paperPageParamSchema), deletePaperPage)

export default router
