// middleware/schemas/admin.revision.schema.js
// Parameter validation for unit revisions.

import { z } from 'zod'
import { positiveIntString } from './admin.common.schema.js'

export const unitRevisionParamsSchema = z.strictObject({
  id: positiveIntString('id'),
  revId: positiveIntString('revId'),
})
