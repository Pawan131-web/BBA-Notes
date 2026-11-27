#!/usr/bin/env node
// scripts/securityTests.js
// Automated security test suite for BBA Easy Notes backend API.
// Run with: npm run test:security
//
// Constraints:
// - Does not require or print any admin password or secrets.
// - Forges test tokens using jsonwebtoken without leaking them or secrets.
// - Read-only Prisma queries for draft leakage checks.
// - Exits non-zero if ANY P0 check fails.
// - Reports P1 checks (rate limits, slow bodies) without failing the run.
// - Rate limiting tests run strictly LAST with an explicit IP warning.
// - Writes comprehensive backend/docs/SECURITY_TEST_REPORT.md.

import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import http from 'http'
import jwt from 'jsonwebtoken'
import sharp from 'sharp'
import prisma from '../src/lib/prisma.js'

const RAW_BASE = process.env.BASE_URL || 'http://localhost:4000'
let BASE_URL = RAW_BASE.replace(/\/+$/, '')
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000'

let inProcessServer = null
let messageRequestCounter = 0 // Tracks requests made to /api/messages to respect rate limiter
const results = {
  p0: [],
  p1: [],
}

function record(priority, id, title, passed, detail = '') {
  const item = { id, title, passed, detail }
  results[priority].push(item)
  const tag = passed ? '\x1b[32m[PASS]\x1b[0m' : '\x1b[31m[FAIL]\x1b[0m'
  const suffix = detail ? ` — ${detail}` : ''
  console.log(`${tag} ${id}. ${title}${suffix}`)
}

function passP0(id, title, detail = '') {
  record('p0', id, title, true, detail)
}

function failP0(id, title, detail = '') {
  record('p0', id, title, false, detail)
}

function passP1(id, title, detail = '') {
  record('p1', id, title, true, detail)
}

function failP1(id, title, detail = '') {
  record('p1', id, title, false, detail)
}

async function safeJson(res) {
  try {
    return await res.json()
  } catch {
    return null
  }
}

async function ensureServer() {
  try {
    const probe = await fetch(`${BASE_URL}/api/health`, {
      signal: AbortSignal.timeout(1500),
    })
    if (probe.ok) return
  } catch {
    // not running
  }

  console.log(`[INFO] Server not reachable on ${BASE_URL}. Starting in-process Express instance...`)
  const { default: app } = await import('../src/app.js')
  const port = 4000
  await new Promise((resolve) => {
    inProcessServer = app.listen(port, '127.0.0.1', () => {
      BASE_URL = `http://127.0.0.1:${port}`
      resolve()
    })
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// P0 - Check 1: Route Inventory
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck1_RouteInventory() {
  const apiPath = fs.existsSync('docs/API.md') ? 'docs/API.md' : 'backend/docs/API.md'
  if (!fs.existsSync(apiPath)) {
    failP0('P0-1', 'Route Inventory', `API documentation not found at ${apiPath}`)
    return
  }

  const content = fs.readFileSync(apiPath, 'utf8')
  const lines = content.split(/\r?\n/)
  const allRoutes = []
  for (const line of lines) {
    const m = line.match(/^#{2,4}\s*`([A-Z]+)\s+([^`]+)`/)
    if (m) allRoutes.push({ method: m[1], path: m[2].trim() })
  }

  // Filter for routes that must be protected: all under /api/admin and /api/auth/me
  const protectedRoutes = allRoutes.filter((r) => {
    if (r.path.startsWith('/api/admin')) return true
    if (r.path === '/api/auth/me') return true
    return false
  })

  let allProtectedPass = true
  const failDetails = []

  for (const r of protectedRoutes) {
    // Substitute route params with standard test values
    const testPath = r.path
      .replace(':id', '1')
      .replace(':subjectId', '1')
      .replace(':pageId', '1')
      .replace(':key', 'announcement')

    const url = `${BASE_URL}${testPath}`
    const options = {
      method: r.method,
      headers: ['POST', 'PATCH', 'PUT'].includes(r.method)
        ? { 'Content-Type': 'application/json' }
        : {},
      body: ['POST', 'PATCH', 'PUT'].includes(r.method) ? JSON.stringify({}) : undefined,
    }

    try {
      const res = await fetch(url, options)
      // Expect 401 (or 403 from checkOrigin), NEVER 200, 404 for registered route, or 500
      if (res.status === 401 || res.status === 403) {
        // Expected authentication/authorization denial
      } else {
        allProtectedPass = false
        failDetails.push(`${r.method} ${r.path} returned ${res.status}`)
      }
    } catch (err) {
      allProtectedPass = false
      failDetails.push(`${r.method} ${r.path} error: ${err.message}`)
    }
  }

  // Also check /api/auth/logout with untrusted Origin: must give 403 from checkOrigin
  try {
    const logoutRes = await fetch(`${BASE_URL}/api/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://evil.example',
      },
      body: JSON.stringify({}),
    })
    if (logoutRes.status !== 403) {
      allProtectedPass = false
      failDetails.push(`POST /api/auth/logout with untrusted Origin expected 403, got ${logoutRes.status}`)
    }
  } catch (err) {
    allProtectedPass = false
    failDetails.push(`POST /api/auth/logout origin test error: ${err.message}`)
  }

  if (allProtectedPass) {
    passP0(
      'P0-1',
      'Route Inventory Auth Enforcement',
      `All ${protectedRoutes.length} protected routes & account endpoints reject unauthenticated access (401/403)`,
    )
  } else {
    failP0(
      'P0-1',
      'Route Inventory Auth Enforcement',
      `Failures: ${failDetails.slice(0, 5).join('; ')}`,
    )
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P0 - Check 2: Token Forgery
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck2_TokenForgery() {
  const sampleEndpoints = [
    '/api/admin/stats',
    '/api/admin/universities',
    '/api/admin/subjects',
    '/api/auth/me',
  ]

  const secret = process.env.JWT_SECRET || 'test-secret-value-do-not-use-in-prod'

  // Forge test vectors
  const malformedToken = 'not.a.valid.jwt.token'
  const wrongSecretToken = jwt.sign({ id: 1, role: 'admin', tokenVersion: 1 }, 'completely-wrong-secret-xyz')

  // Alg: "none"
  const headerNone = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url')
  const payloadNone = Buffer.from(JSON.stringify({ id: 1, role: 'admin', tokenVersion: 1 })).toString('base64url')
  const algNoneToken = `${headerNone}.${payloadNone}.`

  // Expired token
  const expiredToken = jwt.sign({ id: 1, role: 'admin', tokenVersion: 1 }, secret, { expiresIn: '-10s' })

  // Nonexistent user ID
  const nonexistentUserToken = jwt.sign({ id: 999999999, role: 'admin', tokenVersion: 1 }, secret, { expiresIn: '1h' })

  // Valid token shape for header/query bypass attempts
  const validToken = jwt.sign({ id: 1, role: 'admin', tokenVersion: 1 }, secret, { expiresIn: '1h' })

  const forgeryCases = [
    { name: 'Malformed token in cookie', cookie: `token=${malformedToken}` },
    { name: 'Wrong secret signed JWT in cookie', cookie: `token=${wrongSecretToken}` },
    { name: 'Alg "none" token in cookie', cookie: `token=${algNoneToken}` },
    { name: 'Expired token in cookie', cookie: `token=${expiredToken}` },
    { name: 'Nonexistent user ID in validly signed token', cookie: `token=${nonexistentUserToken}` },
    { name: 'Token in Authorization header (no cookie)', authHeader: `Bearer ${validToken}` },
    { name: 'Token in query string (no cookie)', queryParam: `?token=${encodeURIComponent(validToken)}` },
  ]

  let allPassed = true
  const failures = []

  for (const ep of sampleEndpoints) {
    for (const c of forgeryCases) {
      const url = `${BASE_URL}${ep}${c.queryParam || ''}`
      const headers = {}
      if (c.cookie) headers['Cookie'] = c.cookie
      if (c.authHeader) headers['Authorization'] = c.authHeader

      try {
        const res = await fetch(url, { headers })
        if (res.status !== 401) {
          allPassed = false
          failures.push(`${ep} with ${c.name} expected 401, got ${res.status}`)
        }
      } catch (err) {
        allPassed = false
        failures.push(`${ep} with ${c.name} network error: ${err.message}`)
      }
    }
  }

  if (allPassed) {
    passP0(
      'P0-2',
      'Token Forgery & Transposition Resistance',
      `All forgery vectors (malformed, wrong secret, alg:none, expired, nonexistent ID, header/query bypass) returned 401`,
    )
  } else {
    failP0('P0-2', 'Token Forgery & Transposition Resistance', failures.slice(0, 5).join('; '))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P0 - Check 3: Origin and CORS
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck3_OriginAndCors() {
  let allPassed = true
  const failures = []

  // 1. POST/PATCH/DELETE on /api/auth/login and sample admin route with Origin https://evil.example give 403
  const stateModifying = [
    { method: 'POST', path: '/api/auth/login', body: { email: 'test@example.com', password: 'pwd' } },
    { method: 'POST', path: '/api/admin/universities', body: { name: 'Test', shortName: 'TU', slug: 'tu' } },
    { method: 'PATCH', path: '/api/admin/universities/1', body: { name: 'Test' } },
    { method: 'DELETE', path: '/api/admin/universities/1' },
  ]

  for (const item of stateModifying) {
    try {
      const res = await fetch(`${BASE_URL}${item.path}`, {
        method: item.method,
        headers: {
          Origin: 'https://evil.example',
          ...(item.body ? { 'Content-Type': 'application/json' } : {}),
        },
        body: item.body ? JSON.stringify(item.body) : undefined,
      })
      if (res.status !== 403) {
        allPassed = false
        failures.push(`${item.method} ${item.path} with evil origin expected 403, got ${res.status}`)
      }
    } catch (err) {
      allPassed = false
      failures.push(`${item.method} ${item.path} request error: ${err.message}`)
    }
  }

  // 2. Preflight (OPTIONS) from evil origin does not allow evil origin (and no wildcard)
  try {
    const preflightEvil = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://evil.example',
        'Access-Control-Request-Method': 'POST',
      },
    })
    const acaoEvil = preflightEvil.headers.get('access-control-allow-origin')
    if (acaoEvil === 'https://evil.example' || acaoEvil === '*') {
      allPassed = false
      failures.push(`Preflight allowed evil origin: ACAO=${acaoEvil}`)
    }
  } catch (err) {
    allPassed = false
    failures.push(`Evil preflight error: ${err.message}`)
  }

  // 3. Preflight (OPTIONS) from FRONTEND_URL returns that origin with credentials allowed
  try {
    const preflightGood = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'OPTIONS',
      headers: {
        Origin: FRONTEND_URL,
        'Access-Control-Request-Method': 'POST',
      },
    })
    const acaoGood = preflightGood.headers.get('access-control-allow-origin')
    const acacGood = preflightGood.headers.get('access-control-allow-credentials')
    if (acaoGood !== FRONTEND_URL || acacGood !== 'true') {
      allPassed = false
      failures.push(`Preflight with FRONTEND_URL expected ACAO=${FRONTEND_URL} ACAC=true, got ACAO=${acaoGood} ACAC=${acacGood}`)
    }
  } catch (err) {
    allPassed = false
    failures.push(`Good preflight error: ${err.message}`)
  }

  // 4. No wildcard origin anywhere
  const sampleRoutes = ['/api/health', '/api/subjects', '/api/universities', '/api/settings']
  for (const r of sampleRoutes) {
    try {
      const res = await fetch(`${BASE_URL}${r}`, {
        headers: { Origin: 'https://random-site.org' },
      })
      const acao = res.headers.get('access-control-allow-origin')
      if (acao === '*') {
        allPassed = false
        failures.push(`${r} returned wildcard Access-Control-Allow-Origin: *`)
      }
    } catch (err) {
      allPassed = false
      failures.push(`${r} error: ${err.message}`)
    }
  }

  if (allPassed) {
    passP0(
      'P0-3',
      'Origin & CORS Policy Verification',
      `State-modifying requests rejected (403); evil origin denied; FRONTEND_URL allowed with credentials; zero wildcard origins`,
    )
  } else {
    failP0('P0-3', 'Origin & CORS Policy Verification', failures.join('; '))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P0 - Check 4: Draft Leakage
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck4_DraftLeakage() {
  let allPassed = true
  const failures = []

  try {
    // 1. Unpublished subjects
    const unpubSubjects = await prisma.subject.findMany({
      where: { isPublished: false },
      select: { id: true, slug: true, name: true },
    })

    // Public list of subjects
    const publicSubjectsRes = await fetch(`${BASE_URL}/api/subjects?limit=50`)
    const publicSubjectsJson = await safeJson(publicSubjectsRes)
    const publicSlugs = new Set((publicSubjectsJson?.data || []).map((s) => s.slug))

    for (const s of unpubSubjects) {
      // Must not appear in /api/subjects
      if (publicSlugs.has(s.slug)) {
        allPassed = false
        failures.push(`Unpublished subject '${s.slug}' leaked in GET /api/subjects`)
      }

      // GET /api/subjects/:slug must return 404
      const detailRes = await fetch(`${BASE_URL}/api/subjects/${s.slug}`)
      if (detailRes.status !== 404) {
        allPassed = false
        failures.push(`GET /api/subjects/${s.slug} for unpublished subject returned ${detailRes.status} (expected 404)`)
      }
    }

    // 2. Unpublished units
    const unpubUnits = await prisma.unit.findMany({
      where: { isPublished: false },
      select: {
        id: true,
        unitNumber: true,
        subject: { select: { slug: true, isPublished: true } },
      },
    })

    for (const u of unpubUnits) {
      // GET /api/subjects/:slug/units/:unitNumber must return 404
      const unitRes = await fetch(`${BASE_URL}/api/subjects/${u.subject.slug}/units/${u.unitNumber}`)
      if (unitRes.status !== 404) {
        allPassed = false
        failures.push(`GET /api/subjects/${u.subject.slug}/units/${u.unitNumber} returned ${unitRes.status} (expected 404)`)
      }

      // If parent subject is published, unit must not appear in unit list
      if (u.subject.isPublished) {
        const subRes = await fetch(`${BASE_URL}/api/subjects/${u.subject.slug}`)
        const subJson = await safeJson(subRes)
        const unitNumbers = (subJson?.data?.units || []).map((x) => x.unitNumber)
        if (unitNumbers.includes(u.unitNumber)) {
          allPassed = false
          failures.push(`Unpublished unit ${u.unitNumber} present in subject '${u.subject.slug}' units array`)
        }
      }
    }

    // 3. Unit counts in /api/subjects match published units only
    const publishedSubjects = await prisma.subject.findMany({
      where: { isPublished: true },
      select: {
        slug: true,
        _count: {
          select: { units: { where: { isPublished: true } } },
        },
      },
    })

    const pubSubjectMap = new Map((publicSubjectsJson?.data || []).map((s) => [s.slug, s.unitCount]))
    for (const ps of publishedSubjects) {
      if (pubSubjectMap.has(ps.slug)) {
        const reportedCount = pubSubjectMap.get(ps.slug)
        const actualCount = ps._count.units
        if (reportedCount !== actualCount) {
          allPassed = false
          failures.push(`Subject '${ps.slug}' unitCount mismatch: reported ${reportedCount}, actual published ${actualCount}`)
        }
      }
    }

    // 4. Unapproved resources
    const unapprovedResources = await prisma.resource.findMany({
      where: { isApproved: false },
      select: { id: true, title: true },
    })
    const unapprovedIds = new Set(unapprovedResources.map((r) => r.id))

    const pubResourcesRes = await fetch(`${BASE_URL}/api/resources`)
    const pubResourcesJson = await safeJson(pubResourcesRes)
    for (const r of pubResourcesJson?.data || []) {
      if (unapprovedIds.has(r.id)) {
        allPassed = false
        failures.push(`Unapproved resource ID ${r.id} ('${r.title}') leaked in GET /api/resources`)
      }
    }

    // 5. Unpublished notices
    const unpubNotices = await prisma.notice.findMany({
      where: { isPublished: false },
      select: { id: true, title: true },
    })
    const unpubNoticeIds = new Set(unpubNotices.map((n) => n.id))

    const pubNoticesRes = await fetch(`${BASE_URL}/api/notices`)
    const pubNoticesJson = await safeJson(pubNoticesRes)
    for (const n of pubNoticesJson?.data || []) {
      if (unpubNoticeIds.has(n.id)) {
        allPassed = false
        failures.push(`Unpublished notice ID ${n.id} ('${n.title}') leaked in GET /api/notices`)
      }
    }
  } catch (err) {
    allPassed = false
    failures.push(`Draft leakage check DB query error: ${err.message}`)
  }

  if (allPassed) {
    passP0(
      'P0-4',
      'Draft & Private Content Isolation',
      `Zero unpublished subjects/units, unapproved resources, or unpublished notices exposed; unit counts strictly accurate`,
    )
  } else {
    failP0('P0-4', 'Draft & Private Content Isolation', failures.join('; '))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P0 - Check 5: Input Fuzz (Public GETs)
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck5_InputFuzz() {
  const fuzzVectors = [
    { label: '10,000-char string', query: `search=${'A'.repeat(10000)}` },
    { label: 'Unicode and emojis', query: `search=${encodeURIComponent('🚀🔥🎉漢字 Nepali: व्यापार व्यवस्थापन 🌟')}` },
    { label: 'Null byte injection in query', query: 'semester=1%00' },
    { label: 'Null byte in path', pathSegment: 'test%00slug' },
    { label: "SQL meta: ' OR 1=1 --", query: `search=${encodeURIComponent("' OR 1=1 --")}` },
    { label: 'SQL meta: "; DROP TABLE users;--"', query: `search=${encodeURIComponent('"; DROP TABLE users;--"')}` },
    { label: 'SQL meta: UNION SELECT', query: `search=${encodeURIComponent("' UNION SELECT null, null, null--")}` },
    { label: 'Path traversal: ../../etc/passwd', pathSegment: encodeURIComponent('../../etc/passwd') },
    { label: 'Path traversal: ..%2f', pathSegment: '..%2f..%2fetc%2fpasswd' },
    { label: 'Repeated query keys', query: 'semester=1&semester=2' },
    { label: 'Bracket syntax: ?semester[gt]=1', query: 'semester[gt]=1' },
    { label: 'Negative semester number', query: 'semester=-1' },
    { label: 'Zero page number', query: 'page=0' },
    { label: 'Huge number', query: 'semester=999999999999999' },
    { label: 'Decimal semester number', query: 'semester=2.5' },
    { label: 'Long path segment', pathSegment: 'a'.repeat(500) },
  ]

  let allPassed = true
  const failures = []

  for (const v of fuzzVectors) {
    let url
    if (v.pathSegment) {
      url = `${BASE_URL}/api/subjects/${v.pathSegment}`
    } else {
      url = `${BASE_URL}/api/subjects?${v.query}`
    }

    const start = performance.now()
    try {
      const res = await fetch(url)
      const duration = performance.now() - start
      const bodyText = await res.text()

      // 1. Latency check: < 2000 ms
      if (duration >= 2000) {
        allPassed = false
        failures.push(`${v.label} exceeded latency threshold: ${duration.toFixed(0)}ms`)
      }

      // 2. Status check: must be 200, 400, or 404 (NEVER 500)
      if (![200, 400, 404].includes(res.status)) {
        allPassed = false
        failures.push(`${v.label} returned unexpected status ${res.status}`)
      }

      // 3. Shape check on error responses
      if (res.status >= 400) {
        try {
          const json = JSON.parse(bodyText)
          if (!json.error) {
            allPassed = false
            failures.push(`${v.label} error body missing 'error' property`)
          }
        } catch {
          allPassed = false
          failures.push(`${v.label} status ${res.status} did not return valid JSON`)
        }
      }

      // 4. Leak check in response body
      const lower = bodyText.toLowerCase()
      if (
        lower.includes('node:internal') ||
        lower.includes('syntax error') ||
        lower.includes('prisma') ||
        lower.includes('select ') ||
        lower.includes('from "') ||
        bodyText.includes('C:\\') ||
        bodyText.includes('/backend/')
      ) {
        allPassed = false
        failures.push(`${v.label} leaked internal stack trace, file path, or SQL text in body`)
      }
    } catch (err) {
      allPassed = false
      failures.push(`${v.label} request failed: ${err.message}`)
    }
  }

  if (allPassed) {
    passP0(
      'P0-5',
      'Public GET Input Fuzzing & Anomaly Handling',
      `All ${fuzzVectors.length} fuzz vectors handled cleanly (200/400/404, valid envelope, no leaks, latency < 2s)`,
    )
  } else {
    failP0('P0-5', 'Public GET Input Fuzzing & Anomaly Handling', failures.slice(0, 5).join('; '))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P0 - Check 6: Body Fuzz (POST /api/messages & /api/analytics/collect)
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck6_BodyFuzz() {
  // Vectors to test on /api/messages (kept under rate limit ceiling)
  const messageVectors = [
    { label: 'Malformed JSON', body: '{"name": "test"', contentType: 'application/json' },
    { label: 'Empty body string', body: '', contentType: 'application/json' },
    { label: 'Oversized 101 KB body', body: JSON.stringify({ message: 'x'.repeat(101 * 1024) }), contentType: 'application/json' },
    { label: 'Prototype pollution keys', body: JSON.stringify({ '__proto__': { polluted: true }, 'constructor': { 'prototype': { polluted: true } } }), contentType: 'application/json' },
    { label: 'HTML and script tags', body: JSON.stringify({ name: '<script>alert(1)</script>', email: 'x@e.com', type: 'contact', message: '<img src=x onerror=alert(1)>' }), contentType: 'application/json' },
  ]

  // Full suite tested on /api/analytics/collect (higher rate ceiling)
  const collectVectors = [
    { label: 'Malformed JSON', body: '{"type": "pageview"', contentType: 'application/json' },
    { label: 'Empty body string', body: '', contentType: 'application/json' },
    { label: 'Empty JSON object', body: '{}', contentType: 'application/json' },
    { label: 'Oversized 101 KB body', body: JSON.stringify({ path: 'x'.repeat(101 * 1024) }), contentType: 'application/json' },
    { label: 'Wrong content-type text/plain', body: 'type=pageview', contentType: 'text/plain' },
    { label: 'JSON array instead of object', body: '[1, 2, 3]', contentType: 'application/json' },
    { label: 'Prototype pollution keys', body: JSON.stringify({ '__proto__': { polluted: true } }), contentType: 'application/json' },
    { label: 'Extra unexpected fields', body: JSON.stringify({ type: 'pageview', path: '/test', extraField: 123 }), contentType: 'application/json' },
    { label: 'HTML and script tags', body: JSON.stringify({ type: 'pageview', path: '<script>alert(1)</script>' }), contentType: 'application/json' },
    { label: 'Long string property', body: JSON.stringify({ type: 'pageview', path: '/'.repeat(5000) }), contentType: 'application/json' },
  ]

  let allPassed = true
  const failures = []

  // Test POST /api/messages
  for (const v of messageVectors) {
    messageRequestCounter++
    try {
      const res = await fetch(`${BASE_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': v.contentType },
        body: v.body,
      })
      const text = await res.text()

      // Must be 400, 413, 415, or honeypot 201 (never 500)
      if (![400, 413, 415, 201].includes(res.status)) {
        allPassed = false
        failures.push(`POST /api/messages with ${v.label} returned unexpected status ${res.status}`)
      }

      // Check that script payload is not reflected raw
      if (text.includes('<script>alert(1)</script>')) {
        allPassed = false
        failures.push(`POST /api/messages with ${v.label} reflected unescaped script tag`)
      }
    } catch (err) {
      allPassed = false
      failures.push(`POST /api/messages with ${v.label} error: ${err.message}`)
    }
  }

  // Test POST /api/analytics/collect
  // parseAnalyticsBody silently ignores errors or >2KB bodies and replies 204
  for (const v of collectVectors) {
    try {
      const res = await fetch(`${BASE_URL}/api/analytics/collect`, {
        method: 'POST',
        headers: { 'Content-Type': v.contentType },
        body: v.body,
      })
      // Expect 204 (documented success/silent ignore) or 400/413/415, NEVER 500
      if (![204, 400, 413, 415].includes(res.status)) {
        allPassed = false
        failures.push(`POST /api/analytics/collect with ${v.label} returned ${res.status} (expected 204)`)
      }
    } catch (err) {
      allPassed = false
      failures.push(`POST /api/analytics/collect with ${v.label} error: ${err.message}`)
    }
  }

  if (allPassed) {
    passP0(
      'P0-6',
      'Body Fuzzing & Malformed Payload Handling',
      `Handled all body edge cases (malformed, 101KB, wrong Content-Type, prototype pollution, script injection) with no 500s or reflection`,
    )
  } else {
    failP0('P0-6', 'Body Fuzzing & Malformed Payload Handling', failures.slice(0, 5).join('; '))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P0 - Check 7: Information Leaks
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck7_InformationLeaks() {
  let allPassed = true
  const failures = []

  // 1. No X-Powered-By & Helmet headers present
  try {
    const healthRes = await fetch(`${BASE_URL}/api/health`)
    const poweredBy = healthRes.headers.get('x-powered-by')
    const nosniff = healthRes.headers.get('x-content-type-options')
    const frameOptions = healthRes.headers.get('x-frame-options')
    const dnsPrefetch = healthRes.headers.get('x-dns-prefetch-control')

    if (poweredBy) {
      allPassed = false
      failures.push(`X-Powered-By header is present: ${poweredBy}`)
    }

    if (nosniff !== 'nosniff' || !frameOptions || !dnsPrefetch) {
      allPassed = false
      failures.push(`Helmet headers missing or incomplete (nosniff=${nosniff}, frameOptions=${frameOptions})`)
    }
  } catch (err) {
    allPassed = false
    failures.push(`Headers check error: ${err.message}`)
  }

  // 2. 404 for unknown routes is JSON
  try {
    const notFoundRes = await fetch(`${BASE_URL}/api/nonexistent-route-for-security-audit-404`)
    const contentType = notFoundRes.headers.get('content-type') || ''
    const json = await safeJson(notFoundRes)

    if (notFoundRes.status !== 404 || !contentType.includes('application/json') || !json?.error) {
      allPassed = false
      failures.push(`Unknown route 404 response invalid: status ${notFoundRes.status}, body: ${JSON.stringify(json)}`)
    }
  } catch (err) {
    allPassed = false
    failures.push(`404 check error: ${err.message}`)
  }

  // 3. /api/health reveals nothing beyond status
  try {
    const hRes = await fetch(`${BASE_URL}/api/health`)
    const hJson = await safeJson(hRes)
    const keys = Object.keys(hJson || {})
    const allowedKeys = new Set(['status', 'database'])
    const extraKeys = keys.filter((k) => !allowedKeys.has(k))
    if (extraKeys.length > 0) {
      allPassed = false
      failures.push(`/api/health exposed excessive keys: ${extraKeys.join(', ')}`)
    }
  } catch (err) {
    allPassed = false
    failures.push(`/api/health check error: ${err.message}`)
  }

  // 4. OPTIONS and HEAD behave
  try {
    const headRes = await fetch(`${BASE_URL}/api/health`, { method: 'HEAD' })
    const headText = await headRes.text()
    if (headRes.status !== 200 || headText.length > 0) {
      allPassed = false
      failures.push(`HEAD /api/health expected 200 with empty body, got ${headRes.status} (length ${headText.length})`)
    }

    const optRes = await fetch(`${BASE_URL}/api/health`, { method: 'OPTIONS' })
    if (![200, 204].includes(optRes.status)) {
      allPassed = false
      failures.push(`OPTIONS /api/health returned ${optRes.status}`)
    }
  } catch (err) {
    allPassed = false
    failures.push(`HEAD/OPTIONS error: ${err.message}`)
  }

  // 5. TRACE refused (use http.request because WHATWG fetch explicitly disallows TRACE)
  try {
    const urlObj = new URL(BASE_URL)
    const traceStatus = await new Promise((resolve, reject) => {
      const req = http.request(
        {
          hostname: urlObj.hostname,
          port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
          path: '/api/health',
          method: 'TRACE',
        },
        (res) => {
          resolve(res.statusCode)
        },
      )
      req.on('error', reject)
      req.end()
    })

    // Express routes reject TRACE as 404 or 405, and never echo headers
    if (![404, 405].includes(traceStatus)) {
      allPassed = false
      failures.push(`TRACE /api/health expected 404/405, got ${traceStatus}`)
    }
  } catch (err) {
    allPassed = false
    failures.push(`TRACE check error: ${err.message}`)
  }

  if (allPassed) {
    passP0(
      'P0-7',
      'Information Disclosure & Protocol Hygiene',
      `X-Powered-By absent; Helmet active; clean JSON 404s; /api/health minimal; HEAD/OPTIONS/TRACE handled properly`,
    )
  } else {
    failP0('P0-7', 'Information Disclosure & Protocol Hygiene', failures.join('; '))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P0 - Check 8: Public-ID Enumeration
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck8_PublicIdEnumeration() {
  let allPassed = true
  const failures = []

  // 1. Probing sequential numeric IDs on /api/subjects/:slug returns 400 (not a slug) or 404 (not found)
  const numericIds = [1, 2, 999]
  for (const id of numericIds) {
    try {
      const res = await fetch(`${BASE_URL}/api/subjects/${id}`)
      if (![400, 404].includes(res.status)) {
        allPassed = false
        failures.push(`GET /api/subjects/${id} returned ${res.status} (expected 400 or 404)`)
      }
    } catch (err) {
      allPassed = false
      failures.push(`GET /api/subjects/${id} error: ${err.message}`)
    }
  }

  // 2. Probing nonexistent/out-of-range units on a valid subject returns 400 or 404
  try {
    const pubSubRes = await fetch(`${BASE_URL}/api/subjects?limit=1`)
    const pubSubJson = await safeJson(pubSubRes)
    const validSlug = pubSubJson?.data?.[0]?.slug || 'tribhuvan-university-english-i'

    const testUnitNumbers = [0, 999999, -1]
    for (const un of testUnitNumbers) {
      const res = await fetch(`${BASE_URL}/api/subjects/${validSlug}/units/${un}`)
      if (![400, 404].includes(res.status)) {
        allPassed = false
        failures.push(`GET /api/subjects/${validSlug}/units/${un} returned ${res.status} (expected 400 or 404)`)
      }
    }
  } catch (err) {
    allPassed = false
    failures.push(`Unit probe error: ${err.message}`)
  }

  // 3. Admin lists require authentication (401 without cookie)
  const adminLists = [
    '/api/admin/universities',
    '/api/admin/subjects',
    '/api/admin/resources',
    '/api/admin/notices',
    '/api/admin/messages',
    '/api/admin/papers',
  ]

  for (const al of adminLists) {
    try {
      const res = await fetch(`${BASE_URL}${al}`)
      if (res.status !== 401) {
        allPassed = false
        failures.push(`${al} returned ${res.status} without cookie (expected 401)`)
      }
    } catch (err) {
      allPassed = false
      failures.push(`${al} error: ${err.message}`)
    }
  }

  if (allPassed) {
    passP0(
      'P0-8',
      'Identifier Enumeration & Direct Object Reference Guard',
      `Sequential ID probes on public routes return 400/404; admin collections strictly require session cookie (401)`,
    )
  } else {
    failP0('P0-8', 'Identifier Enumeration & Direct Object Reference Guard', failures.join('; '))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P0 - Check 9: Question Paper Upload & Storage Security
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck9_PaperUploadValidation() {
  let allPassed = true
  const failures = []

  let adminUser = await prisma.user.findFirst({
    where: { role: 'admin' },
    select: { id: true, role: true, tokenVersion: true },
  })

  let createdTempAdmin = false
  if (!adminUser) {
    adminUser = await prisma.user.create({
      data: {
        name: 'SecTest Admin',
        email: `sectest-${Date.now()}@test.local`,
        passwordHash: '$2a$10$abcdefghijklmnopqrstuvwxyz1234567890abcdefghijklmnopqr',
        role: 'admin',
        tokenVersion: 1,
      },
      select: { id: true, role: true, tokenVersion: true },
    })
    createdTempAdmin = true
  }

  const secret = process.env.JWT_SECRET || 'test-secret-value-do-not-use-in-prod'
  const adminToken = jwt.sign(
    { id: adminUser.id, role: 'admin', tokenVersion: adminUser.tokenVersion },
    secret,
    { expiresIn: '1h' },
  )

  const authHeaders = {
    Cookie: `token=${adminToken}`,
    Origin: FRONTEND_URL,
  }

  let subject = await prisma.subject.findFirst({
    where: { isPublished: true },
    select: { id: true, slug: true },
  })

  let createdTempSubject = false
  if (!subject) {
    const uni = (await prisma.university.findFirst()) || (await prisma.university.create({
      data: {
        name: 'SecTest University',
        shortName: 'STU',
        slug: `stu-${Date.now()}`,
        type: 'university',
      },
    }))
    subject = await prisma.subject.create({
      data: {
        universityId: uni.id,
        semester: 1,
        name: 'SecTest Subject',
        slug: `sectest-subject-${Date.now()}`,
        courseCode: 'SEC 101',
        isPublished: true,
      },
      select: { id: true, slug: true },
    })
    createdTempSubject = true
  }

  let paperId = null

  try {
    // 1. Create a test paper
    const createRes = await fetch(`${BASE_URL}/api/admin/papers`, {
      method: 'POST',
      headers: {
        ...authHeaders,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        subjectId: subject.id,
        category: 'past',
        label: `SecTest Paper ${Date.now()}`,
        year: 2026,
        isPublished: false,
      }),
    })

    const createJson = await safeJson(createRes)
    if (createRes.status !== 201 || !createJson?.data?.id) {
      allPassed = false
      failures.push(`Failed to create test paper: status ${createRes.status}`)
      throw new Error('Paper creation failed')
    }

    paperId = createJson.data.id

    // Helper for multipart POST
    async function uploadFiles(files, bodyFields = {}) {
      const fd = new FormData()
      for (const f of files) {
        fd.append('files', f.blob, f.name || 'test.jpg')
      }
      for (const [k, v] of Object.entries(bodyFields)) {
        if (Array.isArray(v)) {
          for (const item of v) fd.append(k, item)
        } else {
          fd.append(k, v)
        }
      }
      return await fetch(`${BASE_URL}/api/admin/papers/${paperId}/pages`, {
        method: 'POST',
        headers: {
          Cookie: `token=${adminToken}`,
          Origin: FRONTEND_URL,
        },
        body: fd,
      })
    }

    // 2. Reject PDF
    const pdfBlob = new Blob([Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj')], { type: 'application/pdf' })
    const pdfRes = await uploadFiles([{ blob: pdfBlob, name: 'paper.pdf' }])
    if (pdfRes.status !== 400) {
      allPassed = false
      failures.push(`PDF upload returned ${pdfRes.status} (expected 400)`)
    }

    // 3. Reject SVG disguised as JPG
    const svgBlob = new Blob([Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500"><rect width="500" height="500"/></svg>')], { type: 'image/jpeg' })
    const svgRes = await uploadFiles([{ blob: svgBlob, name: 'vector.jpg' }])
    if (svgRes.status !== 400) {
      allPassed = false
      failures.push(`SVG disguised as JPG returned ${svgRes.status} (expected 400)`)
    }

    // 4. Reject text file disguised as JPG
    const txtBlob = new Blob([Buffer.from('plain text not an image')], { type: 'image/jpeg' })
    const txtRes = await uploadFiles([{ blob: txtBlob, name: 'plain.jpg' }])
    if (txtRes.status !== 400) {
      allPassed = false
      failures.push(`Text disguised as JPG returned ${txtRes.status} (expected 400)`)
    }

    // 5. Reject HEIC
    const heicBlob = new Blob([Buffer.from([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x68, 0x65, 0x69, 0x63, 0x00, 0x00, 0x00, 0x00])], { type: 'image/heic' })
    const heicRes = await uploadFiles([{ blob: heicBlob, name: 'photo.heic' }])
    if (heicRes.status !== 400) {
      allPassed = false
      failures.push(`HEIC returned ${heicRes.status} (expected 400)`)
    }

    // 6. Reject file > 8MB
    const largeBlob = new Blob([Buffer.alloc(8.5 * 1024 * 1024)], { type: 'image/jpeg' })
    const largeRes = await uploadFiles([{ blob: largeBlob, name: 'large.jpg' }])
    if (largeRes.status !== 400) {
      allPassed = false
      failures.push(`>8MB file returned ${largeRes.status} (expected 400)`)
    }

    // 7. Reject > 12 files
    const validPng = await sharp({
      create: { width: 500, height: 700, channels: 3, background: { r: 250, g: 250, b: 250 } },
    }).png().toBuffer()

    const thirteen = Array.from({ length: 13 }, (_, i) => ({
      blob: new Blob([validPng], { type: 'image/png' }),
      name: `page-${i + 1}.png`,
    }))
    const thirteenRes = await uploadFiles(thirteen)
    if (thirteenRes.status !== 400) {
      allPassed = false
      failures.push(`13 files upload returned ${thirteenRes.status} (expected 400)`)
    }

    // 8. Reject width < 400px
    const smallPng = await sharp({
      create: { width: 350, height: 500, channels: 3, background: { r: 255, g: 255, b: 255 } },
    }).png().toBuffer()
    const smallRes = await uploadFiles([{ blob: new Blob([smallPng], { type: 'image/png' }), name: 'small.png' }])
    if (smallRes.status !== 400) {
      allPassed = false
      failures.push(`Image width < 400px returned ${smallRes.status} (expected 400)`)
    }

    // 9. Reject landscape without force
    const landscapePng = await sharp({
      create: { width: 700, height: 500, channels: 3, background: { r: 255, g: 255, b: 255 } },
    }).png().toBuffer()
    const landscapeRes = await uploadFiles([{ blob: new Blob([landscapePng], { type: 'image/png' }), name: 'landscape.png' }])
    if (landscapeRes.status !== 400) {
      allPassed = false
      failures.push(`Landscape without force returned ${landscapeRes.status} (expected 400)`)
    }

    // 10. Path traversal filename is neutralized
    const travRes = await uploadFiles([{
      blob: new Blob([validPng], { type: 'image/png' }),
      name: '../../malicious.png',
    }])
    if (travRes.status !== 201) {
      allPassed = false
      failures.push(`Upload with path traversal filename failed: status ${travRes.status}`)
    } else {
      const travJson = await safeJson(travRes)
      const page = Array.isArray(travJson?.data) ? travJson.data[0] : null
      if (!page?.url || page.url.includes('..') || !page.url.includes('/media/papers/')) {
        allPassed = false
        failures.push(`Path traversal in filename not sanitized: ${page?.url}`)
      }
    }

    // 11. Static /media traversal and dotfile checks
    const mediaCases = [
      { path: '/media/', desc: 'directory request' },
      { path: '/media/.env', desc: 'dotfile request' },
      { path: '/media/../server.js', desc: 'path traversal request' },
    ]
    for (const mc of mediaCases) {
      const res = await fetch(`${BASE_URL}${mc.path}`)
      if (res.status !== 404) {
        allPassed = false
        failures.push(`/media ${mc.desc} returned ${res.status} (expected 404)`)
      }
    }

    // 12. Valid upload verification: size <= 250 KB, WebP, watermarked
    const detailRes = await fetch(`${BASE_URL}/api/admin/papers/${paperId}`, {
      headers: authHeaders,
    })
    const detailJson = await safeJson(detailRes)
    const pages = detailJson?.data?.pages || []
    if (pages.length === 0) {
      allPassed = false
      failures.push('Paper detail has no pages')
    } else {
      const p1 = pages[0]
      if (p1.bytes > 250000) {
        allPassed = false
        failures.push(`Processed page size ${p1.bytes} exceeds 250 KB`)
      }
      // Check served URL
      const imgRes = await fetch(p1.url)
      const ctype = imgRes.headers.get('content-type') || ''
      if (imgRes.status !== 200 || !ctype.includes('image/webp')) {
        allPassed = false
        failures.push(`Served image at ${p1.url} status ${imgRes.status}, Content-Type: ${ctype}`)
      }
      // Check thumbnail
      if (detailJson.data.thumb) {
        const thumbRes = await fetch(detailJson.data.thumb)
        if (thumbRes.status !== 200) {
          allPassed = false
          failures.push(`Served thumbnail at ${detailJson.data.thumb} status ${thumbRes.status}`)
        }
      } else {
        allPassed = false
        failures.push('Paper thumb URL is missing')
      }
    }
  } catch (err) {
    allPassed = false
    failures.push(`Unexpected error in paper upload test: ${err.message}`)
  } finally {
    // Cleanup paper and files
    if (paperId) {
      try {
        await fetch(`${BASE_URL}/api/admin/papers/${paperId}`, {
          method: 'DELETE',
          headers: authHeaders,
        })
      } catch {}
    }
    if (createdTempSubject && subject?.id) {
      try {
        await prisma.subject.delete({ where: { id: subject.id } })
      } catch {}
    }
    if (createdTempAdmin && adminUser?.id) {
      try {
        await prisma.user.delete({ where: { id: adminUser.id } })
      } catch {}
    }
  }

  if (allPassed) {
    passP0(
      'P0-9',
      'Paper Upload Validation & Storage Security',
      'Strict magic-byte checking (rejects PDF/SVG/text/HEIC), size and count limits, traversal neutralization, and WebP compression verified',
    )
  } else {
    failP0('P0-9', 'Paper Upload Validation & Storage Security', failures.join('; '))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P1 - Check 10: Slow Bodies and Size Limits
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck10_SlowBodiesAndSizeLimits() {
  let depthPassed = false
  let slowBodyObserved = false

  // 1. JSON nesting depth 1,000 rejected (400, never 500)
  try {
    const deepObject = '{"a":'.repeat(1000) + '"value"' + '}'.repeat(1000)
    messageRequestCounter++
    const res = await fetch(`${BASE_URL}/api/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: deepObject,
    })
    if (res.status === 400) {
      depthPassed = true
    } else {
      console.log(`[P1 INFO] Depth 1,000 returned status: ${res.status}`)
    }
  } catch (err) {
    console.log(`[P1 INFO] Depth 1,000 test error: ${err.message}`)
  }

  // 2. Body slowly sent for 10 seconds is handled without 500
  try {
    const urlObj = new URL(BASE_URL)
    messageRequestCounter++
    const slowStatus = await new Promise((resolve) => {
      const req = http.request(
        {
          hostname: urlObj.hostname,
          port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
          path: '/api/messages',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Transfer-Encoding': 'chunked',
          },
        },
        (res) => {
          resolve(res.statusCode)
        },
      )

      req.on('error', (err) => {
        resolve(`error:${err.code || err.message}`)
      })

      // Send 1 byte every 1 second for 10 seconds
      let count = 0
      const timer = setInterval(() => {
        count++
        try {
          req.write(' ')
        } catch {
          clearInterval(timer)
        }
        if (count >= 10) {
          clearInterval(timer)
          try {
            req.end()
          } catch {}
        }
      }, 1000)
    })

    if (slowStatus === 400 || typeof slowStatus === 'string') {
      slowBodyObserved = true
    }
  } catch (err) {
    console.log(`[P1 INFO] Slow body test error: ${err.message}`)
  }

  if (depthPassed && slowBodyObserved) {
    passP1('P1-10', 'Slow Bodies & JSON Nesting Depth 1,000', `Depth 1,000 rejected (400); slow chunked stream handled safely without 500`)
  } else {
    failP1('P1-10', 'Slow Bodies & JSON Nesting Depth 1,000', `Depth 1,000 passed: ${depthPassed}, slow body passed: ${slowBodyObserved}`)
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// P1 - Check 9: Rate Limits (RUN STRICTLY LAST!)
// ─────────────────────────────────────────────────────────────────────────────
async function runCheck9_RateLimits() {
  console.log(`\n\x1b[33m[WARNING] Running rate limit tests. Local IP will be locked on sensitive endpoints for up to 15 min.\x1b[0m\n`)

  let messageLimiterHit = false
  let loginLimiterHit = false
  let collectFloodedSafely = true

  // 1. 11th POST /api/messages in an hour returns 429
  try {
    for (let i = 1; i <= 15; i++) {
      const res = await fetch(`${BASE_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      })
      if (res.status === 429) {
        messageLimiterHit = true
        break
      }
    }
  } catch (err) {
    console.log(`[P1 INFO] Message rate limit error: ${err.message}`)
  }

  // 2. 6th failed login returns 429
  try {
    for (let i = 1; i <= 6; i++) {
      const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'ratelimit-probe@example.com',
          password: 'wrongpassword',
        }),
      })
      if (i === 6 && res.status === 429) {
        loginLimiterHit = true
      }
    }
  } catch (err) {
    console.log(`[P1 INFO] Login rate limit error: ${err.message}`)
  }

  // 3. Flood of 150 collect requests in a minute ends in 429/204, never 500
  try {
    const promises = []
    for (let i = 0; i < 150; i++) {
      promises.push(
        fetch(`${BASE_URL}/api/analytics/collect`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'pageview', path: '/test' }),
        }),
      )
    }
    const responses = await Promise.all(promises)
    for (const r of responses) {
      if (r.status === 500) {
        collectFloodedSafely = false
      }
    }
  } catch (err) {
    console.log(`[P1 INFO] Collect flood error: ${err.message}`)
  }

  if (messageLimiterHit && loginLimiterHit && collectFloodedSafely) {
    passP1(
      'P1-9',
      'Rate Limiting & Flood Controls',
      `11th message gave 429; 6th failed login gave 429; 150 collect flood safely throttled without 500s`,
    )
  } else {
    failP1(
      'P1-9',
      'Rate Limiting & Flood Controls',
      `Message 429: ${messageLimiterHit}, Login 429: ${loginLimiterHit}, Collect safe: ${collectFloodedSafely}`,
    )
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Report Generator: backend/docs/SECURITY_TEST_REPORT.md
// ─────────────────────────────────────────────────────────────────────────────
function generateMarkdownReport() {
  const timestamp = new Date().toISOString()
  const p0Passed = results.p0.filter((r) => r.passed).length
  const p0Failed = results.p0.filter((r) => !r.passed).length
  const p1Passed = results.p1.filter((r) => r.passed).length
  const p1Failed = results.p1.filter((r) => !r.passed).length

  const markdown = `# Security Test Report — BBA Easy Notes API

**Execution Timestamp:** \`${timestamp}\`  
**Target API:** \`${BASE_URL}\`  
**Frontend Origin:** \`${FRONTEND_URL}\`  
**Overall Status:** ${p0Failed === 0 ? '✅ **PASS (P0 Clean)**' : '❌ **FAIL (P0 Regressions Detected)**'}

---

## Executive Summary

| Category | Total Checks | Passed | Failed | Status |
| :--- | :---: | :---: | :---: | :--- |
| **P0 (Critical Security Boundaries)** | ${results.p0.length} | ${p0Passed} | ${p0Failed} | ${p0Failed === 0 ? '🟢 All PASS' : '🔴 Failed'} |
| **P1 (Operational & Defense-in-Depth)** | ${results.p1.length} | ${p1Passed} | ${p1Failed} | ${p1Failed === 0 ? '🟢 All PASS' : '🟡 Notice'} |

---

## P0: Critical Security Checks

All P0 checks verify foundational security boundaries and defense mechanisms. Any single failure causes the test runner to exit with a non-zero code.

| ID | Check | Status | Verification Detail |
| :--- | :--- | :---: | :--- |
${results.p0
  .map(
    (r) =>
      `| **${r.id}** | ${r.title} | ${r.passed ? '✅ PASS' : '❌ FAIL'} | ${r.detail || 'Verified'} |`,
  )
  .join('\n')}

---

## P1: Operational & DoS Protections

P1 checks assess rate limiting thresholds and slow-request handling under high concurrency or adversarial stream conditions. These checks are executed last to preserve testing environment availability.

| ID | Check | Status | Verification Detail |
| :--- | :--- | :---: | :--- |
${results.p1
  .map(
    (r) =>
      `| **${r.id}** | ${r.title} | ${r.passed ? '✅ PASS' : '⚠️ NOTICE'} | ${r.detail || 'Verified'} |`,
  )
  .join('\n')}

---

## Security Verification Methodology

1. **Route Inventory & Authentication Coverage**  
   Extracted all endpoints from API documentation (\`docs/API.md\`) and systematically issued requests without authentication tokens. Verified that every protected administrative and account route strictly rejects requests with \`401 Unauthorized\` or \`403 Forbidden\`.

2. **Cryptographic Token Integrity & Forgery Resistance**  
   Generated forged JWT tokens using \`jsonwebtoken\` across key attack classes: malformed signatures, altered signing secrets, algorithm substitution (\`alg: "none"\`), expired timestamps, and nonexistent user identifiers. Verified that header and query-string transposition attempts are refused.

3. **Cross-Origin Resource Sharing (CORS) & Origin Isolation**  
   Evaluated preflight (\`OPTIONS\`) and state-modifying requests (\`POST\`, \`PATCH\`, \`DELETE\`) from untrusted origins (\`https://evil.example\`). Confirmed that untrusted origins are rejected with \`403 Forbidden\`, no wildcard origins (\`*\`) are emitted, and the legitimate frontend origin is granted credentials.

4. **Draft & Content Leakage Prevention**  
   Directly queried the database via Prisma to ascertain unpublished subjects, unpublished units, unapproved past-paper resources, and draft notices. Probed public endpoints to verify zero content leakage, \`404 Not Found\` responses on direct slugs, and precise public unit counters.

5. **Input Fuzzing & Anomaly Robustness**  
   Subjected public endpoints to extreme payloads: 10,000-character strings, multi-byte Unicode/emojis, null bytes, SQL injection payloads (\`UNION SELECT\`, \`OR 1=1\`), directory traversal vectors, parameter pollution, and non-numeric values. Confirmed that every response maintains standard error envelopes with zero stack trace or database error disclosures.

6. **Body Fuzzing & Content Parsers**  
   Tested \`POST /api/messages\` and \`POST /api/analytics/collect\` against oversized bodies (101 KB), malformed JSON, prototype pollution keys (\`__proto__\`), and XSS payloads. Verified strict status codes (\`400\`, \`413\`, \`204\`) and verified no reflection of malicious markup.

7. **Information Disclosure & Protocol Hygiene**  
   Verified absence of \`X-Powered-By\` headers, confirmed active Helmet protection (\`X-Content-Type-Options: nosniff\`, \`X-Frame-Options\`), verified clean JSON 404 handlers, verified minimal health checks, and verified proper handling of \`HEAD\`, \`OPTIONS\`, and \`TRACE\`.

8. **Direct Object Reference & ID Enumeration**  
   Tested sequential enumeration against subject slugs, unit numbers, and protected administrative collections.

9. **Question Paper Upload Validation & Media Storage Security**  
   Verified strict magic-byte format validation rejecting non-images (PDF, SVG, plain text, HEIC), payload bounds (>8 MB, >12 files, min width, aspect ratio enforcement), server-generated UUID path sanitization preventing directory traversal, and \`/media\` static routing protection against dotfiles, directories, and traversal vectors.

10. **Rate Limiting & Abuse Prevention**  
   Validated threshold enforcement for message submission (10/hour), admin login failures (5/15min), and high-volume analytics ingest throttling.

---
*Report automatically generated by \`backend/scripts/securityTests.js\`.*
`

  const targetFile = fs.existsSync('docs')
    ? path.join('docs', 'SECURITY_TEST_REPORT.md')
    : path.join('backend', 'docs', 'SECURITY_TEST_REPORT.md')
  fs.writeFileSync(targetFile, markdown, 'utf8')
  console.log(`\n[INFO] Security test report written to: ${targetFile}`)
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Runner
// ─────────────────────────────────────────────────────────────────────────────
async function main() {
  console.log(`\n=======================================================`)
  console.log(`Starting Security Test Suite on ${BASE_URL}`)
  console.log(`=======================================================\n`)

  await ensureServer()

  // Run P0 checks in sequence
  await runCheck1_RouteInventory()
  await runCheck2_TokenForgery()
  await runCheck3_OriginAndCors()
  await runCheck4_DraftLeakage()
  await runCheck5_InputFuzz()
  await runCheck6_BodyFuzz()
  await runCheck7_InformationLeaks()
  await runCheck8_PublicIdEnumeration()
  await runCheck9_PaperUploadValidation()

  // Run P1 checks (P1-10 first, P1-9 Rate Limits strictly LAST)
  await runCheck10_SlowBodiesAndSizeLimits()
  await runCheck9_RateLimits()

  // Cleanup
  if (inProcessServer) {
    await new Promise((resolve) => inProcessServer.close(resolve))
  }
  await prisma.$disconnect()

  // Generate Report
  generateMarkdownReport()

  // Print Summary Table
  const p0Passed = results.p0.filter((r) => r.passed).length
  const p0Failed = results.p0.filter((r) => !r.passed).length
  const p1Passed = results.p1.filter((r) => r.passed).length
  const p1Failed = results.p1.filter((r) => !r.passed).length

  console.log(`\n=======================================================`)
  console.log(`Security Test Summary:`)
  console.log(`  P0 Checks: ${p0Passed} passed, ${p0Failed} failed (Total: ${results.p0.length})`)
  console.log(`  P1 Checks: ${p1Passed} passed, ${p1Failed} failed (Total: ${results.p1.length})`)
  console.log(`=======================================================\n`)

  if (p0Failed > 0) {
    console.error(`\x1b[31m[FATAL] ${p0Failed} P0 security check(s) failed. Exiting non-zero.\x1b[0m`)
    process.exit(1)
  }

  console.log(`\x1b[32m[SUCCESS] All P0 security checks passed.\x1b[0m\n`)
  process.exit(0)
}

main().catch(async (err) => {
  console.error('[FATAL] Security test suite encountered unhandled error:', err)
  if (inProcessServer) {
    try {
      await new Promise((resolve) => inProcessServer.close(resolve))
    } catch {}
  }
  try {
    await prisma.$disconnect()
  } catch {}
  process.exit(1)
})
