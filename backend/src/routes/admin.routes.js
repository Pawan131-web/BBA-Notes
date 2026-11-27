// routes/admin.routes.js
// URL bindings for /api/admin — universities, subjects, units, resources,
// notices, messages, stats, audit, analytics, health, and export.
// Every route is protected by checkOrigin and requireAdmin, and validates
// all params, query values, and bodies with strict Zod schemas.

import { Router } from 'express'
import { checkOrigin } from '../middleware/checkOrigin.js'
import { requireAdmin } from '../middleware/requireAdmin.js'
import { validate, validateParams, validateQuery } from '../middleware/validate.js'
import {
  idParamSchema,
  subjectIdParamSchema,
  paginationQuerySchema,
  emptyStrictQuerySchema,
} from '../middleware/schemas/admin.common.schema.js'
import {
  createUniversitySchema,
  updateUniversitySchema,
} from '../middleware/schemas/admin.university.schema.js'
import {
  listAdminSubjectsQuerySchema,
  createSubjectSchema,
  updateSubjectSchema,
} from '../middleware/schemas/admin.subject.schema.js'
import {
  createUnitSchema,
  updateUnitSchema,
  publishUnitsSchema,
} from '../middleware/schemas/admin.unit.schema.js'
import {
  createResourceSchema,
  updateResourceSchema,
} from '../middleware/schemas/admin.resource.schema.js'
import {
  createNoticeSchema,
  updateNoticeSchema,
} from '../middleware/schemas/admin.notice.schema.js'
import {
  listAdminMessagesQuerySchema,
  updateMessageStatusSchema,
} from '../middleware/schemas/admin.message.schema.js'
import { passwordLimiter } from '../middleware/passwordLimiter.js'
import { exportLimiter } from '../middleware/exportLimiter.js'
import { listAdminResourcesGlobalQuerySchema } from '../middleware/schemas/admin.resource.schema.js'
import { settingKeyParamSchema } from '../middleware/schemas/settings.schema.js'
import { contentKeyParamSchema } from '../middleware/schemas/content.schema.js'
import { analyticsSummaryQuerySchema } from '../middleware/schemas/admin.analytics.schema.js'
import { updatePasswordSchema } from '../middleware/schemas/admin.account.schema.js'
import { listAuditQuerySchema } from '../middleware/schemas/admin.audit.schema.js'
import { unitRevisionParamsSchema } from '../middleware/schemas/admin.revision.schema.js'
import {
  listAdminUniversities,
  createAdminUniversity,
  getAdminUniversity,
  updateAdminUniversity,
  deleteAdminUniversity,
} from '../controllers/admin.university.controller.js'
import {
  listAdminSubjects,
  createAdminSubject,
  getAdminSubject,
  updateAdminSubject,
  deleteAdminSubject,
} from '../controllers/admin.subject.controller.js'
import {
  listAdminUnits,
  createAdminUnit,
  getAdminUnit,
  updateAdminUnit,
  deleteAdminUnit,
  publishAdminUnits,
  listUnitRevisions,
  getUnitRevision,
  restoreUnitRevision,
} from '../controllers/admin.unit.controller.js'
import {
  listAdminResources,
  createAdminResource,
  updateAdminResource,
  deleteAdminResource,
  listAllAdminResources,
} from '../controllers/admin.resource.controller.js'
import {
  listAdminNotices,
  createAdminNotice,
  updateAdminNotice,
  deleteAdminNotice,
} from '../controllers/admin.notice.controller.js'
import {
  listAdminMessages,
  updateAdminMessageStatus,
  deleteAdminMessage,
} from '../controllers/admin.message.controller.js'
import { getAdminStats } from '../controllers/admin.stats.controller.js'
import { getAdminSettings, updateAdminSetting } from '../controllers/settings.controller.js'
import {
  getAdminContent,
  updateAdminContent,
  deleteAdminContent,
} from '../controllers/content.controller.js'
import {
  getAnalyticsSummary,
  getAnalyticsFunnel,
  getAnalyticsHeatmap,
  getAnalyticsSearches,
  getAnalyticsTopUnits,
  getAnalyticsResourceClicks,
} from '../controllers/admin.analytics.controller.js'
import { updatePassword, logoutAll } from '../controllers/admin.account.controller.js'
import { listAuditLogs } from '../controllers/admin.audit.controller.js'
import { getContentHealth, getSystemHealth } from '../controllers/admin.health.controller.js'
import { exportContent } from '../controllers/admin.export.controller.js'

import adminPaperRouter from './admin.paper.routes.js'

const router = Router()

// Protect every route under /api/admin
router.use(checkOrigin)
router.use(requireAdmin)

// ─── Stats ────────────────────────────────────────────────────────────────────

router.get('/stats', validateQuery(emptyStrictQuerySchema), getAdminStats)

// ─── Audit ────────────────────────────────────────────────────────────────────

router.get('/audit', validateQuery(listAuditQuerySchema), listAuditLogs)

// ─── Health ───────────────────────────────────────────────────────────────────

router.get('/health/content', validateQuery(emptyStrictQuerySchema), getContentHealth)
router.get('/health/system', validateQuery(emptyStrictQuerySchema), getSystemHealth)

// ─── Export ───────────────────────────────────────────────────────────────────

router.get('/export/content', exportLimiter, validateQuery(emptyStrictQuerySchema), exportContent)

// ─── Settings ─────────────────────────────────────────────────────────────────

router.get('/settings', validateQuery(emptyStrictQuerySchema), getAdminSettings)
router.put(
  '/settings/:key',
  validateParams(settingKeyParamSchema),
  validateQuery(emptyStrictQuerySchema),
  updateAdminSetting,
)

// ─── Content Blocks ───────────────────────────────────────────────────────────

router.get(
  '/content/:key',
  validateParams(contentKeyParamSchema),
  validateQuery(emptyStrictQuerySchema),
  getAdminContent,
)
router.put(
  '/content/:key',
  validateParams(contentKeyParamSchema),
  validateQuery(emptyStrictQuerySchema),
  updateAdminContent,
)
router.delete(
  '/content/:key',
  validateParams(contentKeyParamSchema),
  validateQuery(emptyStrictQuerySchema),
  deleteAdminContent,
)

// ─── Analytics ────────────────────────────────────────────────────────────────

router.get('/analytics/summary', validateQuery(analyticsSummaryQuerySchema), getAnalyticsSummary)
router.get('/analytics/funnel', validateQuery(analyticsSummaryQuerySchema), getAnalyticsFunnel)
router.get('/analytics/heatmap', validateQuery(analyticsSummaryQuerySchema), getAnalyticsHeatmap)
router.get('/analytics/searches', validateQuery(analyticsSummaryQuerySchema), getAnalyticsSearches)
router.get('/analytics/top-units', validateQuery(analyticsSummaryQuerySchema), getAnalyticsTopUnits)
router.get('/analytics/resource-clicks', validateQuery(analyticsSummaryQuerySchema), getAnalyticsResourceClicks)

// ─── Account ──────────────────────────────────────────────────────────────────

router.post(
  '/account/password',
  passwordLimiter,
  validateQuery(emptyStrictQuerySchema),
  validate(updatePasswordSchema),
  updatePassword,
)
router.post(
  '/account/logout-all',
  validateQuery(emptyStrictQuerySchema),
  logoutAll,
)

// ─── Universities ─────────────────────────────────────────────────────────────

router.get('/universities', validateQuery(paginationQuerySchema), listAdminUniversities)
router.post(
  '/universities',
  validateQuery(emptyStrictQuerySchema),
  validate(createUniversitySchema),
  createAdminUniversity,
)
router.get(
  '/universities/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  getAdminUniversity,
)
router.patch(
  '/universities/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  validate(updateUniversitySchema),
  updateAdminUniversity,
)
router.delete(
  '/universities/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  deleteAdminUniversity,
)

// ─── Subjects ─────────────────────────────────────────────────────────────────

router.get('/subjects', validateQuery(listAdminSubjectsQuerySchema), listAdminSubjects)
router.post(
  '/subjects',
  validateQuery(emptyStrictQuerySchema),
  validate(createSubjectSchema),
  createAdminSubject,
)
router.get(
  '/subjects/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  getAdminSubject,
)
router.patch(
  '/subjects/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  validate(updateSubjectSchema),
  updateAdminSubject,
)
router.delete(
  '/subjects/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  deleteAdminSubject,
)

// ─── Units & Revisions ────────────────────────────────────────────────────────

router.get(
  '/subjects/:subjectId/units',
  validateParams(subjectIdParamSchema),
  validateQuery(paginationQuerySchema),
  listAdminUnits,
)
router.post(
  '/subjects/:subjectId/units',
  validateParams(subjectIdParamSchema),
  validateQuery(emptyStrictQuerySchema),
  validate(createUnitSchema),
  createAdminUnit,
)
router.post(
  '/subjects/:subjectId/units/publish',
  validateParams(subjectIdParamSchema),
  validateQuery(emptyStrictQuerySchema),
  validate(publishUnitsSchema),
  publishAdminUnits,
)
router.get(
  '/units/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  getAdminUnit,
)
router.patch(
  '/units/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  validate(updateUnitSchema),
  updateAdminUnit,
)
router.delete(
  '/units/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  deleteAdminUnit,
)

// Revisions
router.get(
  '/units/:id/revisions',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  listUnitRevisions,
)
router.get(
  '/units/:id/revisions/:revId',
  validateParams(unitRevisionParamsSchema),
  validateQuery(emptyStrictQuerySchema),
  getUnitRevision,
)
router.post(
  '/units/:id/revisions/:revId/restore',
  validateParams(unitRevisionParamsSchema),
  validateQuery(emptyStrictQuerySchema),
  restoreUnitRevision,
)

// ─── Resources ────────────────────────────────────────────────────────────────

router.get('/resources', validateQuery(listAdminResourcesGlobalQuerySchema), listAllAdminResources)
router.get(
  '/subjects/:subjectId/resources',
  validateParams(subjectIdParamSchema),
  validateQuery(paginationQuerySchema),
  listAdminResources,
)
router.post(
  '/subjects/:subjectId/resources',
  validateParams(subjectIdParamSchema),
  validateQuery(emptyStrictQuerySchema),
  validate(createResourceSchema),
  createAdminResource,
)
router.patch(
  '/resources/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  validate(updateResourceSchema),
  updateAdminResource,
)
router.delete(
  '/resources/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  deleteAdminResource,
)

// ─── Notices ──────────────────────────────────────────────────────────────────

router.get('/notices', validateQuery(paginationQuerySchema), listAdminNotices)
router.post(
  '/notices',
  validateQuery(emptyStrictQuerySchema),
  validate(createNoticeSchema),
  createAdminNotice,
)
router.patch(
  '/notices/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  validate(updateNoticeSchema),
  updateAdminNotice,
)
router.delete(
  '/notices/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  deleteAdminNotice,
)

// ─── Messages ─────────────────────────────────────────────────────────────────

router.get('/messages', validateQuery(listAdminMessagesQuerySchema), listAdminMessages)
router.patch(
  '/messages/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  validate(updateMessageStatusSchema),
  updateAdminMessageStatus,
)
router.delete(
  '/messages/:id',
  validateParams(idParamSchema),
  validateQuery(emptyStrictQuerySchema),
  deleteAdminMessage,
)

// ─── Question Papers ──────────────────────────────────────────────────────────

router.use('/papers', adminPaperRouter)

export default router
