// routes/index.js
// Aggregates all route modules and mounts them under their prefixes.
// Add new routers here as the API grows.

import { Router } from 'express'
import healthRouter from './health.routes.js'
import universityRouter from './university.routes.js'
import subjectRouter from './subject.routes.js'
import noticeRouter from './notice.routes.js'
import messageRouter from './message.routes.js'
import resourceRouter from './resource.routes.js'
import settingsRouter from './settings.routes.js'
import contentRouter from './content.routes.js'
import analyticsRouter from './analytics.routes.js'
import authRouter from './auth.routes.js'
import adminRouter from './admin.routes.js'
import paperRouter from './paper.routes.js'

const router = Router()

router.use('/health', healthRouter)
router.use('/universities', universityRouter)
router.use('/subjects', subjectRouter)
router.use('/resources', resourceRouter)
router.use('/notices', noticeRouter)
router.use('/messages', messageRouter)
router.use('/settings', settingsRouter)
router.use('/content', contentRouter)
router.use('/analytics', analyticsRouter)
router.use('/auth', authRouter)
router.use('/papers', paperRouter)
router.use('/admin', adminRouter)

export default router
