// src/lib/audit.js
// Audit log helper.
// Writes an audit log entry to the database.
// Summaries MUST be short plain statements, never content bodies, emails,
// passwords, tokens, or IPs.

import prisma from './prisma.js'

/**
 * Records an admin action in the audit log.
 * @param {import('express').Request|null} _req - Express request object (reserved for context, never logs IP/UA/headers)
 * @param {object} params
 * @param {string} params.action - Action name (max 40 chars)
 * @param {string} params.entity - Entity name (max 40 chars)
 * @param {string|number|null} [params.entityId] - Optional entity ID (max 60 chars)
 * @param {string} params.summary - Short plain statement (max 200 chars)
 */
export async function recordAudit(_req, { action, entity, entityId, summary }) {
  try {
    const cleanAction = String(action || '').slice(0, 40)
    const cleanEntity = String(entity || '').slice(0, 40)
    const cleanEntityId = entityId != null ? String(entityId).slice(0, 60) : null
    const cleanSummary = String(summary || '').slice(0, 200)

    return await prisma.auditLog.create({
      data: {
        action: cleanAction,
        entity: cleanEntity,
        entityId: cleanEntityId,
        summary: cleanSummary,
      },
    })
  } catch (err) {
    // If audit logging fails, log a safe error message without sensitive info
    console.error(`[audit] Failed to write audit log: ${err?.code || err?.name || 'Error'}`)
  }
}
