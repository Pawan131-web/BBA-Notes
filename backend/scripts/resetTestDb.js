// backend/scripts/resetTestDb.js
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'
import pkg from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const { PrismaClient } = pkg

const envTestPath = fs.existsSync('.env.test') ? '.env.test' : 'backend/.env.test'
if (!fs.existsSync(envTestPath)) {
  console.error(`[test:db:reset] Error: ${envTestPath} not found.`)
  process.exit(1)
}

const envConfig = dotenv.parse(fs.readFileSync(envTestPath, 'utf8'))

console.log('[test:db:reset] Deploying Prisma migrations to test database...')
try {
  execSync('npx prisma migrate deploy', {
    stdio: 'inherit',
    env: {
      ...process.env,
      ...envConfig,
    },
    cwd: fs.existsSync('prisma') ? '.' : 'backend',
  })

  // Ensure any optional columns in schema.prisma are aligned
  const adapter = new PrismaPg({ connectionString: envConfig.DATABASE_URL })
  const prisma = new PrismaClient({ adapter })
  await prisma.$executeRawUnsafe(
    `ALTER TABLE "subjects" ADD COLUMN IF NOT EXISTS "program" VARCHAR(50) DEFAULT 'bba-general';`
  )
  await prisma.$disconnect()

  console.log('[test:db:reset] Migrations deployed successfully.')
} catch (err) {
  console.error('[test:db:reset] Failed to deploy migrations:', err.message)
  process.exit(1)
}
