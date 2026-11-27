// middleware/schemas/admin.analytics.schema.js
// Zod schema for GET /api/admin/analytics/summary query string.

import { z } from 'zod'

export const analyticsSummaryQuerySchema = z.strictObject({
  range: z
    .enum(['today', '7d', '30d', '90d'], {
      error: 'range must be "today", "7d", "30d", or "90d"',
    })
    .optional()
    .default('7d'),
})
