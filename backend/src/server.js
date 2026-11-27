// server.js
// Entry point — loads environment variables, validates required config BEFORE
// loading app.js or prisma.js, starts the HTTP server, and handles graceful shutdown.

import 'dotenv/config'
import { validateEnv } from './lib/env.js'

// Validate env BEFORE importing app.js or prisma.js (exits on error)
validateEnv()

const { default: app } = await import('./app.js')
const { default: prisma } = await import('./lib/prisma.js')

const PORT = process.env.PORT ?? 4000

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`[server] running on http://localhost:${PORT}`)
})

// Enable HTTP keep-alive for persistent server-to-API and proxy connections
server.keepAliveTimeout = 65_000
server.headersTimeout = 66_000

let shuttingDown = false

async function shutdown(signal) {
  if (shuttingDown) return
  shuttingDown = true

  console.log(`[server] received ${signal}, shutting down gracefully...`)

  // Force exit if connections hang too long
  const forceExitTimer = setTimeout(() => {
    console.error('[server] forced shutdown after timeout')
    process.exit(1)
  }, 10_000)
  forceExitTimer.unref()

  server.close(async (closeErr) => {
    let exitCode = closeErr ? 1 : 0
    if (closeErr) {
      const label = closeErr?.code || closeErr?.name || 'Error'
      console.error(`[${new Date().toISOString()}] [server] shutdown HTTP error: ${label}`)
    }

    try {
      await prisma.$disconnect()
    } catch (dbErr) {
      const label =
        typeof dbErr?.code === 'string' && /^P\d{4}$/.test(dbErr.code)
          ? dbErr.code
          : (dbErr?.name || 'Error')
      console.error(`[${new Date().toISOString()}] [server] shutdown DB error: ${label}`)
      exitCode = 1
    }

    clearTimeout(forceExitTimer)
    process.exit(exitCode)
  })
}

process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))
