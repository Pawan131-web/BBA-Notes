// controllers/message.controller.js
// Handles POST /api/messages.
// Validation and rate-limiting are applied as middleware before this runs.
// This controller only receives clean, parsed data from req.body.

import prisma from '../lib/prisma.js'
import { getSettingsCached } from '../lib/settings.js'

export async function createMessage(req, res, next) {
  try {
    const { type, name, email, message, website } = req.body

    const settings = await getSettingsCached()
    if (type === 'contact' && !settings.featureFlags.contactFormEnabled) {
      return res.status(503).json({ error: 'This form is temporarily unavailable.' })
    }
    if (type === 'request' && !settings.featureFlags.requestFormEnabled) {
      return res.status(503).json({ error: 'This form is temporarily unavailable.' })
    }

    // Honeypot check — real users leave `website` empty.
    // Silently fake success without saving anything.
    if (website) {
      return res.status(201).json({ data: { id: 0 } })
    }

    const saved = await prisma.message.create({
      data: {
        type,
        name,
        email,
        message,
        status: 'new',
      },
      select: { id: true },
    })

    return res.status(201).json({ data: { id: saved.id } })
  } catch (err) {
    next(err)
  }
}
