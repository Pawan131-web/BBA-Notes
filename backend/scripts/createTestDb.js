// backend/scripts/createTestDb.js
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import pg from 'pg'
import crypto from 'crypto'

const envPath = fs.existsSync('.env') ? '.env' : 'backend/.env'
dotenv.config({ path: envPath })

const { Client } = pg

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not defined in environment')
    process.exit(1)
  }

  const url = new URL(process.env.DATABASE_URL)
  url.pathname = '/postgres'

  const client = new Client({ connectionString: url.toString() })

  try {
    await client.connect()
    const checkRes = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = 'bbaeasynotes_test'",
    )
    if (checkRes.rows.length === 0) {
      await client.query('CREATE DATABASE bbaeasynotes_test')
      console.log('[db] Database bbaeasynotes_test created successfully.')
    } else {
      console.log('[db] Database bbaeasynotes_test already exists.')
    }
  } catch (err) {
    console.error('[db] Error connecting to PostgreSQL or creating database:', err.message)
    process.exit(1)
  } finally {
    await client.end()
  }

  // Create backend/.env.test if it doesn't exist
  const testUrl = new URL(process.env.DATABASE_URL)
  testUrl.pathname = '/bbaeasynotes_test'

  const baseDir = fs.existsSync('backend') ? 'backend' : '.'
  const testEnvPath = path.resolve(baseDir, '.env.test')
  const testEnvExamplePath = path.resolve(baseDir, '.env.test.example')

  // Example file with placeholders
  const exampleContent = `# Test Environment Configuration (Example with placeholders)
DATABASE_URL=postgresql://postgres:password@localhost:5432/bbaeasynotes_test
PORT=4100
FRONTEND_URL=http://localhost:3100
NODE_ENV=test
TRUST_PROXY=0
JWT_SECRET=supersecretjwtkeyfortestingpurposesonly123456789
JWT_EXPIRES_IN=8h
COOKIE_SAMESITE=lax
ANALYTICS_SECRET=supersecretanalyticskeyfortestingonly123456789
TEST_ADMIN_EMAIL=admin@test.com
TEST_ADMIN_PASSWORD=TestAdminPassword123!
`
  fs.writeFileSync(testEnvExamplePath, exampleContent, 'utf8')
  console.log('[env] backend/.env.test.example written with placeholders.')

  // Actual .env.test using real local credentials pointing to bbaeasynotes_test
  const jwtSecret = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex')
  const analyticsSecret = process.env.ANALYTICS_SECRET || crypto.randomBytes(32).toString('hex')

  const realTestContent = `# Generated test environment
DATABASE_URL=${testUrl.toString()}
PORT=4100
FRONTEND_URL=http://localhost:3100
NODE_ENV=test
TRUST_PROXY=0
JWT_SECRET=${jwtSecret}
JWT_EXPIRES_IN=8h
COOKIE_SAMESITE=lax
ANALYTICS_SECRET=${analyticsSecret}
TEST_ADMIN_EMAIL=admin@test.com
TEST_ADMIN_PASSWORD=TestAdminPassword123!
`
  fs.writeFileSync(testEnvPath, realTestContent, 'utf8')
  console.log('[env] backend/.env.test generated successfully.')
}

main().catch((err) => {
  console.error('[error]', err.message)
  process.exit(1)
})
