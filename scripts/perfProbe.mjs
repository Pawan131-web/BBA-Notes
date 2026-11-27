import { performance } from 'node:perf_hooks';

const FRONTEND_BASE = process.env.FRONTEND_BASE || 'http://localhost:3000';
const BACKEND_BASE = process.env.BACKEND_BASE || 'http://localhost:4000';

const FRONTEND_TARGETS = [
  '/',
  '/notes',
  '/notes?university=tribhuvan-university',
  '/notes?semester=3',
  '/notes/tu-english-i',
  '/notes/tu-english-i/read?unit=1',
  '/resources/past-questions/tu/semester-3',
];

const BACKEND_TARGETS = [
  '/api/subjects?limit=24',
  '/api/subjects/tu-english-i',
  '/api/subjects/tu-english-i/units/1',
  '/api/settings',
  '/api/content',
  '/api/universities',
  '/api/notices',
];

function calculatePercentiles(latencies) {
  const sorted = [...latencies].sort((a, b) => a - b);
  // p50 is median
  const p50 = sorted[Math.floor(sorted.length * 0.5)];
  // p95 rank
  const p95Index = Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.95) - 1);
  const p95 = sorted[p95Index];
  return { p50, p95, min: sorted[0], max: sorted[sorted.length - 1] };
}

async function probeUrl(fullUrl) {
  const runs = [];
  let bytes = 0;
  let status = 0;
  let encoding = '-';
  let cacheControl = '-';

  for (let i = 0; i < 5; i++) {
    const tStart = performance.now();
    try {
      const res = await fetch(fullUrl, {
        headers: {
          'Accept-Encoding': 'gzip, deflate, br',
        },
      });
      status = res.status;
      encoding = res.headers.get('content-encoding') || 'none';
      cacheControl = res.headers.get('cache-control') || 'none';
      const buf = await res.arrayBuffer();
      const tEnd = performance.now();
      const duration = tEnd - tStart;
      bytes = buf.byteLength;
      runs.push(duration);
    } catch (err) {
      console.error(`Error probing ${fullUrl}:`, err.message);
      runs.push(9999);
    }
  }

  const cold = runs[0];
  const warmRuns = runs.slice(1);
  const stats = calculatePercentiles(runs);

  return {
    url: fullUrl,
    status,
    coldMs: Math.round(cold * 10) / 10,
    p50Ms: Math.round(stats.p50 * 10) / 10,
    p95Ms: Math.round(stats.p95 * 10) / 10,
    bytes,
    encoding,
    cacheControl,
    allRuns: runs.map((r) => Math.round(r * 10) / 10),
  };
}

export async function runProbe() {
  console.log(`\n======================================================`);
  console.log(`BBA Easy Notes Performance Probe`);
  console.log(`Frontend: ${FRONTEND_BASE}`);
  console.log(`Backend:  ${BACKEND_BASE}`);
  console.log(`Timestamp: ${new Date().toISOString()}`);
  console.log(`======================================================\n`);

  console.log(`--- PROBING FRONTEND ROUTES ---`);
  const frontendResults = [];
  for (const path of FRONTEND_TARGETS) {
    const res = await probeUrl(`${FRONTEND_BASE}${path}`);
    frontendResults.push({ path, ...res });
    console.log(
      `[${res.status}] ${path.padEnd(46)} | Cold: ${String(res.coldMs).padStart(6)}ms | p50: ${String(res.p50Ms).padStart(6)}ms | p95: ${String(res.p95Ms).padStart(6)}ms | Bytes: ${String(res.bytes).padStart(7)}`
    );
  }

  console.log(`\n--- PROBING BACKEND ROUTES ---`);
  const backendResults = [];
  for (const path of BACKEND_TARGETS) {
    const res = await probeUrl(`${BACKEND_BASE}${path}`);
    backendResults.push({ path, ...res });
    console.log(
      `[${res.status}] ${path.padEnd(38)} | Cold: ${String(res.coldMs).padStart(6)}ms | p50: ${String(res.p50Ms).padStart(6)}ms | p95: ${String(res.p95Ms).padStart(6)}ms | Bytes: ${String(res.bytes).padStart(6)} | Gzip: ${res.encoding.padEnd(5)} | Cache: ${res.cacheControl}`
    );
  }

  return { frontendResults, backendResults };
}

if (process.argv[1] && process.argv[1].endsWith('perfProbe.mjs')) {
  runProbe().catch(console.error);
}
