// lib/prisma.js
// Creates a single shared PrismaClient instance using the pg driver adapter.
// Import this module anywhere you need database access.

import pkg from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const { PrismaClient } = pkg

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })

const prisma = new PrismaClient({ adapter })

export default prisma
