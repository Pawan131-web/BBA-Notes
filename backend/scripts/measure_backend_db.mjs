import { performance } from 'node:perf_hooks';
import pg from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("No DATABASE_URL found.");
  process.exit(1);
}

const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

// Prisma with query event logging
const prisma = new PrismaClient({
  adapter,
  log: [
    { emit: 'event', level: 'query' },
  ],
});

let queryLog = [];
prisma.$on('query', (e) => {
  queryLog.push({
    duration: e.duration,
    query: e.query.slice(0, 120),
  });
});

async function measureEndpoint(label, fn) {
  queryLog = [];
  const start = performance.now();
  const result = await fn();
  const duration = performance.now() - start;
  console.log(`\n--- Endpoint: ${label} ---`);
  console.log(`Total JS time: ${Math.round(duration * 10) / 10} ms`);
  console.log(`Query count: ${queryLog.length}`);
  const totalDbTime = queryLog.reduce((acc, q) => acc + q.duration, 0);
  console.log(`Total DB query time: ${totalDbTime} ms`);
  queryLog.forEach((q, i) => {
    console.log(`  Query ${i + 1} (${q.duration}ms): ${q.query}...`);
  });
  return result;
}

async function run() {
  console.log('=== DATABASE BENCHMARK & QUERY ANALYSIS ===\n');

  // Measure connection setup cost
  const connStart = performance.now();
  const client = await pool.connect();
  const connDuration = performance.now() - connStart;
  client.release();
  console.log(`Pool connection checkout cost: ${Math.round(connDuration * 10) / 10} ms`);

  // 1. GET /api/universities
  await measureEndpoint('GET /api/universities', async () => {
    return prisma.university.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        shortName: true,
        slug: true,
        logoUrl: true,
        description: true,
        type: true,
        _count: { select: { subjects: { where: { isPublished: true } } } },
      },
    });
  });

  // 2. GET /api/subjects?limit=24
  await measureEndpoint('GET /api/subjects?limit=24', async () => {
    const where = { isPublished: true };
    const universitySelect = { id: true, name: true, shortName: true, slug: true, logoUrl: true };
    const selectShape = {
      id: true,
      name: true,
      slug: true,
      semester: true,
      domain: true,
      courseCode: true,
      creditHours: true,
      description: true,
      coverImageUrl: true,
      coverStyle: true,
      sortOrder: true,
      university: { select: universitySelect },
      _count: {
        select: {
          units: { where: { isPublished: true } },
          resources: { where: { isApproved: true } },
        },
      },
    };
    return Promise.all([
      prisma.subject.count({ where }),
      prisma.subject.findMany({
        where,
        orderBy: [{ semester: 'asc' }, { sortOrder: 'asc' }, { name: 'asc' }],
        take: 24,
        select: selectShape,
      }),
    ]);
  });

  // 3. GET /api/subjects/tu-english-i
  await measureEndpoint('GET /api/subjects/tu-english-i', async () => {
    const universitySelect = { id: true, name: true, shortName: true, slug: true, logoUrl: true };
    return prisma.subject.findUnique({
      where: { slug: 'tu-english-i' },
      select: {
        id: true,
        name: true,
        slug: true,
        semester: true,
        domain: true,
        courseCode: true,
        creditHours: true,
        internalMarks: true,
        boardMarks: true,
        description: true,
        outline: true,
        coverImageUrl: true,
        coverStyle: true,
        sortOrder: true,
        isPublished: true,
        university: { select: universitySelect },
        units: {
          where: { isPublished: true },
          orderBy: { unitNumber: 'asc' },
          select: { id: true, unitNumber: true, title: true, summary: true },
        },
        resources: {
          where: { isApproved: true },
          orderBy: [{ type: 'asc' }, { year: 'desc' }],
          select: { id: true, type: true, title: true, url: true, year: true, sharedBy: true },
        },
      },
    });
  });

  // 4. GET /api/subjects/tu-english-i/units/1
  await measureEndpoint('GET /api/subjects/tu-english-i/units/1', async () => {
    const subject = await prisma.subject.findUnique({
      where: { slug: 'tu-english-i' },
      select: { id: true, name: true, slug: true, isPublished: true },
    });
    if (!subject) return null;
    return prisma.unit.findUnique({
      where: { subjectId_unitNumber: { subjectId: subject.id, unitNumber: 1 } },
      select: {
        id: true,
        unitNumber: true,
        title: true,
        summary: true,
        content: true,
        isPublished: true,
      },
    });
  });

  // 5. GET /api/settings
  await measureEndpoint('GET /api/settings', async () => {
    return prisma.siteSetting.findMany();
  });

  // 6. GET /api/content
  await measureEndpoint('GET /api/content', async () => {
    return prisma.siteSetting.findMany();
  });

  // 7. GET /api/notices
  await measureEndpoint('GET /api/notices', async () => {
    return prisma.notice.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: 'desc' },
      take: 20,
    });
  });

  // EXPLAIN ANALYZE for subject queries
  console.log('\n=== EXPLAIN ANALYZE: Subject List Query ===');
  const explainList = await pool.query(`
    EXPLAIN ANALYZE
    SELECT s.id, s.name, s.slug, s.semester, s.domain, s.course_code, s.credit_hours, s.description,
           s.cover_image_url, s.cover_style, s.sort_order, u.name as uni_name
    FROM subjects s
    JOIN universities u ON s.university_id = u.id
    WHERE s.is_published = true
    ORDER BY s.semester ASC, s.sort_order ASC, s.name ASC
    LIMIT 24;
  `);
  console.log(explainList.rows.map(r => r['QUERY PLAN']).join('\n'));

  console.log('\n=== EXPLAIN ANALYZE: Subject Search Query (case-insensitive) ===');
  const explainSearch = await pool.query(`
    EXPLAIN ANALYZE
    SELECT s.id, s.name, s.slug
    FROM subjects s
    WHERE s.is_published = true
      AND (s.name ILIKE '%math%' OR s.description ILIKE '%math%' OR s.course_code ILIKE '%math%')
    LIMIT 24;
  `);
  console.log(explainSearch.rows.map(r => r['QUERY PLAN']).join('\n'));

  // Indexes on subjects, units, resources
  console.log('\n=== EXISTING INDEXES ON KEY TABLES ===');
  const indexes = await pool.query(`
    SELECT tablename, indexname, indexdef
    FROM pg_indexes
    WHERE schemaname = 'public' AND tablename IN ('subjects', 'units', 'resources', 'universities')
    ORDER BY tablename, indexname;
  `);
  indexes.rows.forEach(r => {
    console.log(`[${r.tablename}] ${r.indexname}: ${r.indexdef}`);
  });

  await prisma.$disconnect();
  await pool.end();
}

run().catch(console.error);
