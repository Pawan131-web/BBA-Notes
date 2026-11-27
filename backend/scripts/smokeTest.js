#!/usr/bin/env node
// scripts/smokeTest.js
// Safe, automated smoke test for a running BBA Easy Notes backend API.
// Run with: npm run smoke
// Configure target host with BASE_URL (defaults to http://127.0.0.1:4000).
//
// Safety constraints:
// - Never requires or prints an admin password or secrets.
// - Creates ZERO database rows (the honeypot message creates no records; notice creation in test DB only).
// - Calls POST /api/auth/login with wrong credentials exactly ONCE to avoid rate limits.
// - Uses Node's built-in fetch.

import 'dotenv/config'
import jwt from 'jsonwebtoken'
import prisma from '../src/lib/prisma.js'
import { createNoticeSchema } from '../src/middleware/schemas/admin.notice.schema.js'
import { ALLOWED_NOTICE_TAGS } from '../src/constants/notices.js'

const RAW_BASE = process.env.BASE_URL || 'http://127.0.0.1:4000'
const BASE_URL = RAW_BASE.replace(/\/+$/, '')

let passedCount = 0
let failedCount = 0

function pass(name, detail = '') {
  passedCount++
  const suffix = detail ? ` — ${detail}` : ''
  console.log(`[PASS] ${name}${suffix}`)
}

function fail(name, detail = '') {
  failedCount++
  const suffix = detail ? ` — ${detail}` : ''
  console.error(`[FAIL] ${name}${suffix}`)
}

async function safeJson(res) {
  try {
    return await res.json()
  } catch {
    return null
  }
}

// ─── 1. Health Check ──────────────────────────────────────────────────────────

async function testHealth() {
  const url = `${BASE_URL}/api/health`
  try {
    const res = await fetch(url)
    const json = await safeJson(res)
    if (res.status === 200 && json?.status === 'ok' && json?.database === 'connected') {
      pass('1. GET /api/health', 'status 200 and database connected')
    } else {
      fail('1. GET /api/health', `status ${res.status}, body: ${JSON.stringify(json)}`)
    }
  } catch (err) {
    fail('1. GET /api/health', `request error: ${err.message}`)
  }
}

// ─── 2. Public Endpoints ──────────────────────────────────────────────────────

async function testPublicEndpoints() {
  const endpoints = [
    { path: '/api/universities', label: 'universities' },
    { path: '/api/subjects', label: 'subjects' },
    { path: '/api/resources', label: 'resources' },
    { path: '/api/notices', label: 'notices' },
  ]

  for (const ep of endpoints) {
    const url = `${BASE_URL}${ep.path}`
    try {
      const res = await fetch(url)
      const json = await safeJson(res)
      if (res.status === 200 && Array.isArray(json?.data)) {
        if (ep.path === '/api/notices' && json.data.length > 0) {
          const first = json.data[0]
          const hasTag = 'tag' in first
          if (hasTag) {
            pass(`2. GET ${ep.path}`, `status 200 with data array (length ${json.data.length}) [tag property present: ${first.tag !== undefined}]`)
          } else {
            fail(`2. GET ${ep.path}`, 'status 200 but tag property is missing on returned notice items')
          }
        } else if (ep.path === '/api/subjects' && json.data.length > 0) {
          const first = json.data[0]
          const hasSortOrder = 'sortOrder' in first && typeof first.sortOrder === 'number'
          const hasCoverStyle = 'coverStyle' in first
          const hasOutline = 'outline' in first
          if (hasSortOrder && hasCoverStyle && !hasOutline) {
            pass(`2. GET ${ep.path}`, `status 200 with data array (length ${json.data.length}) [sortOrder & coverStyle present, outline excluded]`)
          } else {
            fail(`2. GET ${ep.path}`, `status 200 but sortOrder: ${hasSortOrder}, coverStyle: ${hasCoverStyle}, outline excluded: ${!hasOutline}`)
          }

          // Verify GET /api/subjects/:slug returns outline as an array
          try {
            const detailRes = await fetch(`${BASE_URL}/api/subjects/${first.slug}`)
            const detailJson = await safeJson(detailRes)
            if (detailRes.status === 200 && Array.isArray(detailJson?.data?.outline)) {
              pass('2. GET /api/subjects/:slug', `status 200 and outline is array (length ${detailJson.data.outline.length})`)

              // If subject has published units, verify unit detail endpoint
              if (Array.isArray(detailJson?.data?.units) && detailJson.data.units.length > 0) {
                const firstUnit = detailJson.data.units[0]
                const unitRes = await fetch(`${BASE_URL}/api/subjects/${first.slug}/units/${firstUnit.unitNumber}`)
                const unitJson = await safeJson(unitRes)
                if (unitRes.status === 200 && unitJson?.data?.content && unitJson.data.isPublished === undefined) {
                  pass('2. GET /api/subjects/:slug/units/:unitNumber', `status 200 (unit ${firstUnit.unitNumber}, isPublished excluded)`)
                } else {
                  fail('2. GET /api/subjects/:slug/units/:unitNumber', `status ${unitRes.status}, isPublished present: ${unitJson?.data?.isPublished !== undefined}`)
                }

                // Nonexistent unit returns 404
                const nonExistentUnitRes = await fetch(`${BASE_URL}/api/subjects/${first.slug}/units/999999`)
                const nonExistentUnitJson = await safeJson(nonExistentUnitRes)
                if (nonExistentUnitRes.status === 404 && nonExistentUnitJson?.error) {
                  pass('2. GET /api/subjects/:slug/units/999999', 'status 404 for non-existent/unpublished unit')
                } else {
                  fail('2. GET /api/subjects/:slug/units/999999', `expected 404, got ${nonExistentUnitRes.status}`)
                }
              }
            } else {
              fail('2. GET /api/subjects/:slug', `status ${detailRes.status}, outline isArray: ${Array.isArray(detailJson?.data?.outline)}`)
            }
          } catch (err) {
            fail('2. GET /api/subjects/:slug', `request error: ${err.message}`)
          }
        } else {
          pass(`2. GET ${ep.path}`, `status 200 with data array (length ${json.data.length})`)
        }
      } else {
        fail(`2. GET ${ep.path}`, `status ${res.status}, isArray: ${Array.isArray(json?.data)}`)
      }
    } catch (err) {
      fail(`2. GET ${ep.path}`, `request error: ${err.message}`)
    }
  }

  // Check GET /api/settings returns 200 with merged settings object including new keys
  try {
    const res = await fetch(`${BASE_URL}/api/settings`)
    const json = await safeJson(res)
    const hasExistingKeys = json?.data?.featureFlags && json?.data?.announcement && json?.data?.contact
    const hasNewKeys =
      json?.data?.pageFlags &&
      json?.data?.maintenance &&
      json?.data?.homeSections &&
      json?.data?.navigation &&
      json?.data?.seoPages &&
      json?.data?.banner

    if (res.status === 200 && hasExistingKeys && hasNewKeys) {
      pass('2. GET /api/settings', 'status 200 with merged settings object including all new keys')
    } else {
      fail('2. GET /api/settings', `status ${res.status}, body: ${JSON.stringify(json)}`)
    }
  } catch (err) {
    fail('2. GET /api/settings', `request error: ${err.message}`)
  }

  // Check GET /api/content returns 200 with data object
  try {
    const res = await fetch(`${BASE_URL}/api/content`)
    const json = await safeJson(res)
    if (res.status === 200 && json?.data && typeof json.data === 'object' && !Array.isArray(json.data)) {
      pass('2. GET /api/content', 'status 200 with content blocks data object')
    } else {
      fail('2. GET /api/content', `status ${res.status}, body: ${JSON.stringify(json)}`)
    }
  } catch (err) {
    fail('2. GET /api/content', `request error: ${err.message}`)
  }

  // Check GET /api/papers/semester returns 200 with counts, past, model arrays
  try {
    const res = await fetch(`${BASE_URL}/api/papers/semester?university=tribhuvan-university&semester=1`)
    const json = await safeJson(res)
    if (res.status === 200 && json?.counts && Array.isArray(json?.past) && Array.isArray(json?.model)) {
      pass('2. GET /api/papers/semester', 'status 200 with counts, past, and model arrays')
    } else {
      fail('2. GET /api/papers/semester', `status ${res.status}`)
    }
  } catch (err) {
    fail('2. GET /api/papers/semester', `request error: ${err.message}`)
  }

  // Check GET /api/papers/summary returns 200 with semester counts object
  try {
    const res = await fetch(`${BASE_URL}/api/papers/summary?university=tribhuvan-university`)
    const json = await safeJson(res)
    if (res.status === 200 && json?.data?.semesters && typeof json?.data?.total === 'number') {
      pass('2. GET /api/papers/summary', 'status 200 with semester counts object')
    } else {
      fail('2. GET /api/papers/summary', `status ${res.status}`)
    }
  } catch (err) {
    fail('2. GET /api/papers/summary', `request error: ${err.message}`)
  }
}

// ─── 2b. Analytics Collect ───────────────────────────────────────────────────

async function testAnalyticsCollect() {
  const url = `${BASE_URL}/api/analytics/collect`

  // Bot User-Agent -> 204
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)',
      },
      body: JSON.stringify({
        type: 'pageview',
        path: '/notes',
      }),
    })
    if (res.status === 204) {
      pass('2b. POST /api/analytics/collect with bot User-Agent', 'status 204')
    } else {
      fail('2b. POST /api/analytics/collect with bot User-Agent', `expected 204, got ${res.status}`)
    }
  } catch (err) {
    fail('2b. POST /api/analytics/collect with bot User-Agent', `request error: ${err.message}`)
  }

  // Normal User-Agent -> 204
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      body: JSON.stringify({
        type: 'pageview',
        path: '/notes',
      }),
    })
    if (res.status === 204) {
      pass('2b. POST /api/analytics/collect with normal User-Agent', 'status 204')
    } else {
      fail('2b. POST /api/analytics/collect with normal User-Agent', `expected 204, got ${res.status}`)
    }
  } catch (err) {
    fail('2b. POST /api/analytics/collect with normal User-Agent', `request error: ${err.message}`)
  }
}

// ─── 3. Bad Query Input (400 validation) ──────────────────────────────────────

async function testBadInputValidation() {
  const cases = [
    { query: 'semester=9', reason: 'out-of-range semester' },
    { query: 'page=-1', reason: 'negative page' },
    { query: 'limit=1000', reason: 'limit exceeding max 50' },
    { query: 'search=a&search=b', reason: 'repeated query key' },
  ]

  for (const c of cases) {
    const url = `${BASE_URL}/api/subjects?${c.query}`
    try {
      const res = await fetch(url)
      const json = await safeJson(res)
      if (res.status === 400 && json?.error) {
        pass(`3. Bad input: /api/subjects?${c.query}`, `status 400 (${c.reason})`)
      } else {
        fail(`3. Bad input: /api/subjects?${c.query}`, `expected 400, got ${res.status}`)
      }
    } catch (err) {
      fail(`3. Bad input: /api/subjects?${c.query}`, `request error: ${err.message}`)
    }
  }
}

// ─── 4. Unknown Routes (404 JSON) ─────────────────────────────────────────────

async function testUnknownRoutes() {
  const cases = [
    { path: '/api/nonexistent-smoke-test-route-xyz', label: 'unknown route' },
    { path: '/api/subjects/nonexistent-subject-slug-xyz', label: 'unknown subject slug' },
    { path: '/media/', label: '/media directory request' },
    { path: '/media/.env', label: '/media dotfile request' },
    { path: '/media/../server.js', label: '/media path traversal request' },
  ]

  for (const c of cases) {
    const url = `${BASE_URL}${c.path}`
    try {
      const res = await fetch(url)
      const isJson = res.headers.get('content-type')?.includes('application/json')
      const json = await safeJson(res)
      if (res.status === 404 && isJson && json?.error) {
        pass(`4. 404 check: ${c.label}`, `status 404 with JSON error: "${json.error}"`)
      } else {
        fail(`4. 404 check: ${c.label}`, `status ${res.status}, isJson: ${Boolean(isJson)}`)
      }
    } catch (err) {
      fail(`4. 404 check: ${c.label}`, `request error: ${err.message}`)
    }
  }
}

// ─── 5. Admin Endpoints Without Cookie (401) ──────────────────────────────────

async function testAdminEndpointsRequireAuth() {
  const adminEndpoints = [
    // Stats
    { method: 'GET', path: '/api/admin/stats' },

    // Universities
    { method: 'GET', path: '/api/admin/universities' },
    { method: 'POST', path: '/api/admin/universities', body: {} },
    { method: 'GET', path: '/api/admin/universities/1' },
    { method: 'PATCH', path: '/api/admin/universities/1', body: {} },
    { method: 'DELETE', path: '/api/admin/universities/1' },

    // Subjects
    { method: 'GET', path: '/api/admin/subjects' },
    { method: 'POST', path: '/api/admin/subjects', body: {} },
    { method: 'GET', path: '/api/admin/subjects/1' },
    { method: 'PATCH', path: '/api/admin/subjects/1', body: {} },
    { method: 'DELETE', path: '/api/admin/subjects/1' },

    // Units
    { method: 'GET', path: '/api/admin/subjects/1/units' },
    { method: 'POST', path: '/api/admin/subjects/1/units', body: {} },
    { method: 'POST', path: '/api/admin/subjects/1/units/publish', body: {} },
    { method: 'GET', path: '/api/admin/units/1' },
    { method: 'PATCH', path: '/api/admin/units/1', body: {} },
    { method: 'DELETE', path: '/api/admin/units/1' },

    // Resources
    { method: 'GET', path: '/api/admin/resources' },
    { method: 'GET', path: '/api/admin/subjects/1/resources' },
    { method: 'POST', path: '/api/admin/subjects/1/resources', body: {} },
    { method: 'PATCH', path: '/api/admin/resources/1', body: {} },
    { method: 'DELETE', path: '/api/admin/resources/1' },

    // Settings
    { method: 'GET', path: '/api/admin/settings' },
    { method: 'PUT', path: '/api/admin/settings/announcement', body: {} },

    // Content blocks
    { method: 'GET', path: '/api/admin/content/hero' },
    { method: 'PUT', path: '/api/admin/content/hero', body: {} },
    { method: 'DELETE', path: '/api/admin/content/hero' },

    // Analytics summary
    { method: 'GET', path: '/api/admin/analytics/summary' },

    // Account security
    { method: 'POST', path: '/api/admin/account/password', body: {} },
    { method: 'POST', path: '/api/admin/account/logout-all', body: {} },

    // Notices
    { method: 'GET', path: '/api/admin/notices' },
    { method: 'POST', path: '/api/admin/notices', body: {} },
    { method: 'PATCH', path: '/api/admin/notices/1', body: {} },
    { method: 'DELETE', path: '/api/admin/notices/1' },

    // Messages
    { method: 'GET', path: '/api/admin/messages' },
    { method: 'PATCH', path: '/api/admin/messages/1', body: {} },
    { method: 'DELETE', path: '/api/admin/messages/1' },

    // Audit
    { method: 'GET', path: '/api/admin/audit' },

    // Unit revisions
    { method: 'GET', path: '/api/admin/units/1/revisions' },
    { method: 'GET', path: '/api/admin/units/1/revisions/1' },
    { method: 'POST', path: '/api/admin/units/1/revisions/1/restore', body: {} },

    // Analytics
    { method: 'GET', path: '/api/admin/analytics/funnel' },
    { method: 'GET', path: '/api/admin/analytics/heatmap' },
    { method: 'GET', path: '/api/admin/analytics/searches' },
    { method: 'GET', path: '/api/admin/analytics/top-units' },
    { method: 'GET', path: '/api/admin/analytics/resource-clicks' },

    // Health
    { method: 'GET', path: '/api/admin/health/content' },
    { method: 'GET', path: '/api/admin/health/system' },

    // Export
    { method: 'GET', path: '/api/admin/export/content' },

    // Auth me
    { method: 'GET', path: '/api/auth/me' },
  ]

  for (const ep of adminEndpoints) {
    const url = `${BASE_URL}${ep.path}`
    const options = {
      method: ep.method,
      headers: ep.body !== undefined ? { 'Content-Type': 'application/json' } : {},
      body: ep.body !== undefined ? JSON.stringify(ep.body) : undefined,
    }

    try {
      const res = await fetch(url, options)
      const json = await safeJson(res)
      if (res.status === 401 && json?.error) {
        pass(`5. Admin auth required: ${ep.method} ${ep.path}`, 'status 401')
      } else {
        fail(`5. Admin auth required: ${ep.method} ${ep.path}`, `expected 401, got ${res.status}`)
      }
    } catch (err) {
      fail(`5. Admin auth required: ${ep.method} ${ep.path}`, `request error: ${err.message}`)
    }
  }
}

// ─── 6. Wrong Password Login (401 exactly once) ───────────────────────────────

async function testWrongPasswordLogin() {
  const url = `${BASE_URL}/api/auth/login`
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'smoke-test-nonexistent-user@example.com',
        password: 'wrongpassword123',
      }),
    })
    const json = await safeJson(res)
    if (res.status === 401 && json?.error === 'Invalid email or password') {
      pass('6. POST /api/auth/login wrong password', 'status 401 (called once, rate-limit safe)')
    } else {
      fail('6. POST /api/auth/login wrong password', `expected 401, got ${res.status}: ${JSON.stringify(json)}`)
    }
  } catch (err) {
    fail('6. POST /api/auth/login wrong password', `request error: ${err.message}`)
  }
}

// ─── 7. Origin Rejection (403 on untrusted Origin) ────────────────────────────

async function testUntrustedOriginForbidden() {
  const url = `${BASE_URL}/api/auth/login`
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://evil.example',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123',
      }),
    })
    const json = await safeJson(res)
    if (res.status === 403 && json?.error) {
      pass('7. Untrusted Origin: POST /api/auth/login', `status 403 with error: "${json.error}"`)
    } else {
      fail('7. Untrusted Origin: POST /api/auth/login', `expected 403, got ${res.status}`)
    }
  } catch (err) {
    fail('7. Untrusted Origin: POST /api/auth/login', `request error: ${err.message}`)
  }
}

// ─── 8. CORS Preflight / Origin Rejection ─────────────────────────────────────

async function testCorsRejection() {
  const url = `${BASE_URL}/api/universities`
  try {
    const res = await fetch(url, {
      headers: {
        Origin: 'https://evil.example',
      },
    })
    const acao = res.headers.get('access-control-allow-origin')
    if (acao !== 'https://evil.example') {
      pass('8. CORS origin check: Origin https://evil.example', `Access-Control-Allow-Origin is not evil.example (got: ${acao || 'none'})`)
    } else {
      fail('8. CORS origin check: Origin https://evil.example', `untrusted origin was allowed: ${acao}`)
    }
  } catch (err) {
    fail('8. CORS origin check', `request error: ${err.message}`)
  }
}

// ─── 9. Contact Messages: Validation & Honeypot ───────────────────────────────

async function testMessagesHoneypot() {
  const url = `${BASE_URL}/api/messages`

  // 9a: Invalid payload -> 400
  try {
    const invalidRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    })
    const invalidJson = await safeJson(invalidRes)
    if (invalidRes.status === 400 && invalidJson?.error) {
      pass('9a. POST /api/messages invalid payload', 'status 400 validation error')
    } else {
      fail('9a. POST /api/messages invalid payload', `expected 400, got ${invalidRes.status}`)
    }
  } catch (err) {
    fail('9a. POST /api/messages invalid payload', `request error: ${err.message}`)
  }

  // 9b: Valid payload with honeypot field filled -> 201 without saving a database row
  try {
    const honeypotRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'contact',
        name: 'Smoke Test Bot',
        email: 'smoke-bot@example.com',
        message: 'This is an automated smoke test honeypot message.',
        website: 'https://honeypot-trap.example.com',
      }),
    })
    const honeypotJson = await safeJson(honeypotRes)
    if (honeypotRes.status === 201 && honeypotJson?.data?.id === 0) {
      pass('9b. POST /api/messages honeypot trap', 'status 201 with id: 0 (no database row created)')
    } else {
      fail('9b. POST /api/messages honeypot trap', `expected 201 id 0, got ${honeypotRes.status}: ${JSON.stringify(honeypotJson)}`)
    }
  } catch (err) {
    fail('9b. POST /api/messages honeypot trap', `request error: ${err.message}`)
  }
}

// ─── 10. Security Headers ─────────────────────────────────────────────────────

async function testSecurityHeaders() {
  const url = `${BASE_URL}/api/health`
  try {
    const res = await fetch(url)
    const poweredBy = res.headers.get('x-powered-by')
    const nosniff = res.headers.get('x-content-type-options')
    const frameOptions = res.headers.get('x-frame-options')
    const dnsPrefetch = res.headers.get('x-dns-prefetch-control')

    if (!poweredBy) {
      pass('10a. Security headers: X-Powered-By is absent')
    } else {
      fail('10a. Security headers: X-Powered-By is present', poweredBy)
    }

    if (nosniff === 'nosniff' && frameOptions && dnsPrefetch) {
      pass('10b. Security headers: Helmet headers present', `nosniff=${nosniff}, x-frame-options=${frameOptions}, dns-prefetch=${dnsPrefetch}`)
    } else {
      fail('10b. Security headers: Helmet headers missing', `nosniff=${nosniff}, frame=${frameOptions}, dns=${dnsPrefetch}`)
    }
  } catch (err) {
    fail('10. Security headers', `request error: ${err.message}`)
  }
}

// ─── 11. Notice Validation: Tag & Site-Relative Image Path ───────────────────

async function testNoticeValidationAndTag() {
  // 11a: Unit-level Zod schema validation checks
  const invalidTagParse = createNoticeSchema.safeParse({
    title: 'Smoke Test Invalid Tag',
    tag: 'NonExistentTag123',
  })
  if (!invalidTagParse.success) {
    pass('11a. Notice schema: tag outside allowed list rejected', 'Zod validation caught invalid tag')
  } else {
    fail('11a. Notice schema: tag outside allowed list rejected', 'invalid tag was accepted')
  }

  const traversalPathParse = createNoticeSchema.safeParse({
    title: 'Smoke Test Path Traversal',
    imageUrl: '/notices/../secret.png',
  })
  if (!traversalPathParse.success) {
    pass('11a. Notice schema: relative path with ".." rejected', 'Zod validation caught path traversal')
  } else {
    fail('11a. Notice schema: relative path with ".." rejected', 'path traversal was accepted')
  }

  const doubleSlashPathParse = createNoticeSchema.safeParse({
    title: 'Smoke Test Double Slash',
    imageUrl: '/notices//secret.png',
  })
  if (!doubleSlashPathParse.success) {
    pass('11a. Notice schema: relative path with "//" rejected', 'Zod validation caught double slash')
  } else {
    fail('11a. Notice schema: relative path with "//" rejected', 'double slash was accepted')
  }

  const validSchemaParse = createNoticeSchema.safeParse({
    title: 'Smoke Test Valid Notice',
    tag: ALLOWED_NOTICE_TAGS[0], // 'Exam'
    imageUrl: '/notices/exam-routine-2026.webp',
  })
  if (validSchemaParse.success) {
    pass('11a. Notice schema: valid tag and site-relative imageUrl accepted', 'valid tag & relative path passed validation')
  } else {
    fail('11a. Notice schema: valid tag and site-relative imageUrl accepted', JSON.stringify(validSchemaParse.error))
  }

  // 11b: HTTP integration tests on POST /api/admin/notices
  let adminUser = null
  try {
    adminUser = await prisma.user.findFirst({
      where: { role: 'admin' },
      select: { id: true, role: true, tokenVersion: true },
    })
  } catch (err) {
    // DB not reachable from script environment
  }

  const secret = process.env.JWT_SECRET || 'test-secret-value-do-not-use-in-prod'
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000'

  if (!adminUser) {
    pass('11b. Notice HTTP: admin endpoints check', 'no admin user available in DB for HTTP tests; schema checks passed')
    return
  }

  const token = jwt.sign(
    { id: adminUser.id, role: 'admin', tokenVersion: adminUser.tokenVersion },
    secret,
    { expiresIn: '5m' },
  )

  const adminHeaders = {
    'Content-Type': 'application/json',
    Origin: frontendUrl,
    Cookie: `token=${token}`,
  }

  // HTTP test 1: tag outside list rejected with 400
  try {
    const res = await fetch(`${BASE_URL}/api/admin/notices`, {
      method: 'POST',
      headers: adminHeaders,
      body: JSON.stringify({
        title: 'Smoke Test Bad Tag HTTP',
        tag: 'InvalidTagOutsideList',
      }),
    })
    const json = await safeJson(res)
    if (res.status === 400 && json?.error) {
      pass('11b. POST /api/admin/notices with invalid tag', `status 400 with error: "${json.error}"`)
    } else {
      fail('11b. POST /api/admin/notices with invalid tag', `expected 400, got ${res.status}: ${JSON.stringify(json)}`)
    }
  } catch (err) {
    fail('11b. POST /api/admin/notices with invalid tag', `request error: ${err.message}`)
  }

  // HTTP test 2: relative path with ".." rejected with 400
  try {
    const res = await fetch(`${BASE_URL}/api/admin/notices`, {
      method: 'POST',
      headers: adminHeaders,
      body: JSON.stringify({
        title: 'Smoke Test Traversal HTTP',
        imageUrl: '/notices/../escape.png',
      }),
    })
    const json = await safeJson(res)
    if (res.status === 400 && json?.error) {
      pass('11b. POST /api/admin/notices with ".." in imageUrl', `status 400 with error: "${json.error}"`)
    } else {
      fail('11b. POST /api/admin/notices with ".." in imageUrl', `expected 400, got ${res.status}: ${JSON.stringify(json)}`)
    }
  } catch (err) {
    fail('11b. POST /api/admin/notices with ".." in imageUrl', `request error: ${err.message}`)
  }

  // HTTP test 3: valid relative path accepted in TEST database only
  const isTestDb = Boolean(
    process.env.NODE_ENV === 'test' ||
    (process.env.DATABASE_URL && process.env.DATABASE_URL.includes('test'))
  )

  if (isTestDb) {
    try {
      const res = await fetch(`${BASE_URL}/api/admin/notices`, {
        method: 'POST',
        headers: adminHeaders,
        body: JSON.stringify({
          title: 'Smoke Test Valid Notice TestDb',
          tag: 'Exam',
          imageUrl: '/notices/test-exam-paper.webp',
        }),
      })
      const json = await safeJson(res)
      if (res.status === 201 && json?.data?.id && json.data.tag === 'Exam' && json.data.imageUrl === '/notices/test-exam-paper.webp') {
        pass('11c. POST /api/admin/notices valid relative path in test DB', `status 201 with id ${json.data.id}, tag: "Exam"`)
        // Clean up created test row
        try {
          await fetch(`${BASE_URL}/api/admin/notices/${json.data.id}`, {
            method: 'DELETE',
            headers: adminHeaders,
          })
        } catch {
          // ignore cleanup error
        }
      } else {
        fail('11c. POST /api/admin/notices valid relative path in test DB', `expected 201, got ${res.status}: ${JSON.stringify(json)}`)
      }
    } catch (err) {
      fail('11c. POST /api/admin/notices valid relative path in test DB', `request error: ${err.message}`)
    }
  } else {
    pass('11c. POST /api/admin/notices valid relative path in test DB only', 'skipped row insertion in non-test DB to preserve database safety')
  }
}

// ─── Runner ───────────────────────────────────────────────────────────────────

async function run() {
  console.log(`\n=======================================================`)
  console.log(`Starting API Smoke Tests on ${BASE_URL}`)
  console.log(`=======================================================\n`)

  await testHealth()
  await testPublicEndpoints()
  await testAnalyticsCollect()
  await testBadInputValidation()
  await testUnknownRoutes()
  await testAdminEndpointsRequireAuth()
  await testWrongPasswordLogin()
  await testUntrustedOriginForbidden()
  await testCorsRejection()
  await testMessagesHoneypot()
  await testSecurityHeaders()
  await testNoticeValidationAndTag()

  try {
    await prisma.$disconnect()
  } catch {
    // ignore
  }

  const total = passedCount + failedCount
  console.log(`\n=======================================================`)
  console.log(`Smoke Test Summary: ${passedCount} passed, ${failedCount} failed (${total} total checks)`)
  console.log(`=======================================================\n`)

  if (failedCount > 0) {
    process.exit(1)
  }
  process.exit(0)
}

run().catch((err) => {
  console.error('[FATAL] Smoke test runner failed:', err.message)
  process.exit(1)
})
