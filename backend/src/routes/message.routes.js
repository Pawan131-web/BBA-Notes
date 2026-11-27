// routes/message.routes.js
// Maps POST /api/messages → rate limiter → validator → controller.

import { Router } from 'express'
import { messageLimiter } from '../middleware/messageLimiter.js'
import { validate, validateQuery } from '../middleware/validate.js'
import { messageSchema } from '../middleware/schemas/message.schema.js'
import { emptyPublicQuerySchema } from '../middleware/schemas/public.query.schema.js'
import { createMessage } from '../controllers/message.controller.js'

const router = Router()

// POST /api/messages
router.post(
  '/',
  messageLimiter,
  validateQuery(emptyPublicQuerySchema),
  validate(messageSchema),
  createMessage,
)

export default router
