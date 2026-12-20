// backend/scripts/syncUniversities.js
// Idempotently upserts all universities from content/universities.json into PostgreSQL.
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import pkg from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const { PrismaClient } = pkg

const envPath = fs.existsSync('.env') ? '.env' : 'backend/.env'
if (fs.existsSync(envPath)) {
  const envConfig = dotenv.parse(fs.readFileSync(envPath, 'utf8'))
  if (envConfig.DATABASE_URL && !process.env.DATABASE_URL) {
    process.env.DATABASE_URL = envConfig.DATABASE_URL
  }
}

if (!process.env.DATABASE_URL) {
  console.error('[sync-universities] DATABASE_URL is not set.')
  process.exit(1)
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

async function main() {
  const jsonPath = fs.existsSync('../content/universities.json')
    ? path.resolve('../content/universities.json')
    : path.resolve('content/universities.json')

  const universities = JSON.parse(fs.readFileSync(jsonPath, 'utf8'))

  for (const uni of universities) {
    const record = await prisma.university.upsert({
      where: { slug: uni.slug },
      update: {
        name: uni.name,
        shortName: uni.shortName,
        logoUrl: uni.logoUrl,
        description: uni.description,
        type: uni.type || 'university',
      },
      create: {
        name: uni.name,
        shortName: uni.shortName,
        slug: uni.slug,
        logoUrl: uni.logoUrl,
        description: uni.description,
        type: uni.type || 'university',
      },
    })
    console.log(`[sync-universities] Upserted: ${record.name} (${record.slug})`)
  }
}

main()
  .catch((err) => {
    console.error('[sync-universities] Failed:', err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
