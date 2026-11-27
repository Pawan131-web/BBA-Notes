import pkg from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { PrismaClient } = pkg;

async function run() {
  const connStart = performance.now();
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  const prisma = new PrismaClient({
    adapter,
    log: [{ emit: 'event', level: 'query' }],
  });

  const queries = [];
  prisma.$on('query', (e) => {
    queries.push({ query: e.query, duration: e.duration });
  });

  // Test connection setup
  await prisma.$queryRaw`SELECT 1`;
  const connEnd = performance.now();
  const connSetupTime = Math.round((connEnd - connStart) * 10) / 10;

  console.log(`Connection Setup Time: ${connSetupTime} ms`);

  // Helper to trace queries for an action
  async function trace(name, fn) {
    queries.length = 0;
    const start = performance.now();
    const result = await fn();
    const elapsed = Math.round((performance.now() - start) * 10) / 10;
    const count = queries.length;
    const totalQueryDuration = Math.round(queries.reduce((acc, q) => acc + q.duration, 0) * 10) / 10;
    console.log(`\n--- ${name} ---`);
    console.log(`Queries count: ${count}`);
    console.log(`DB total query duration (Prisma events): ${totalQueryDuration} ms`);
    console.log(`Function elapsed: ${elapsed} ms`);
    queries.forEach((q, i) => {
      console.log(`  Query ${i + 1} (${q.duration}ms): ${q.query.slice(0, 120)}...`);
    });
    return result;
  }

  // 1. /api/subjects?limit=24
  const listResult = await trace('/api/subjects?limit=24', async () => {
    const where = { isPublished: true };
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
      university: { select: { name: true, shortName: true, slug: true } },
      _count: {
        select: {
          units: { where: { isPublished: true } },
          resources: { where: { isApproved: true } },
        },
      },
    };
    const [total, subjects] = await Promise.all([
      prisma.subject.count({ where }),
      prisma.subject.findMany({
        where,
        orderBy: [{ semester: 'asc' }, { sortOrder: 'asc' }, { name: 'asc' }],
        skip: 0,
        take: 24,
        select: selectShape,
      }),
    ]);
    return { total, subjects };
  });

  // Check payload size and excluded fields
  const sampleSubject = listResult.subjects[0];
  console.log('\n--- Payload Inspection for list item ---');
  console.log('Sample subject keys:', Object.keys(sampleSubject));
  console.log('Has overview?', 'overview' in sampleSubject);
  console.log('Has outline?', 'outline' in sampleSubject);
  console.log('Has learningPoints?', 'learningPoints' in sampleSubject);
  console.log('Has content / unit content?', 'content' in sampleSubject || 'units' in sampleSubject);
  const sampleJson = JSON.stringify(sampleSubject);
  console.log(`Sample subject JSON size: ${Buffer.byteLength(sampleJson)} bytes`);

  // 2. /api/subjects/tu-english-i
  await trace('/api/subjects/tu-english-i', async () => {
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
        university: { select: { name: true, shortName: true, slug: true } },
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

  // 3. /api/subjects/tu-english-i/units/1
  await trace('/api/subjects/tu-english-i/units/1', async () => {
    const subject = await prisma.subject.findUnique({
      where: { slug: 'tu-english-i' },
      select: { id: true, name: true, slug: true, isPublished: true },
    });
    if (!subject) return null;
    const unit = await prisma.unit.findUnique({
      where: {
        subjectId_unitNumber: {
          subjectId: subject.id,
          unitNumber: 1,
        },
      },
      select: {
        id: true,
        unitNumber: true,
        title: true,
        summary: true,
        content: true,
        isPublished: true,
      },
    });
    const adjacent = await prisma.unit.findMany({
      where: {
        subjectId: subject.id,
        isPublished: true,
        unitNumber: { in: [0, 2] },
      },
      select: { unitNumber: true },
    });
    return { subject, unit, adjacent };
  });

  // 4. /api/settings
  await trace('/api/settings', async () => {
    return prisma.siteSetting.findMany();
  });

  // 5. /api/content
  await trace('/api/content', async () => {
    return prisma.siteSetting.findMany({
      where: { key: { startsWith: 'content.' } },
    });
  });

  // 6. /api/universities
  await trace('/api/universities', async () => {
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
        _count: {
          select: {
            subjects: { where: { isPublished: true } },
          },
        },
      },
    });
  });

  // 7. /api/notices
  await trace('/api/notices', async () => {
    return prisma.notice.findMany({
      where: { isPublished: true },
      orderBy: [
        { isPinned: 'desc' },
        { publishedAt: 'desc' },
        { createdAt: 'desc' },
      ],
      take: 10,
    });
  });

  // EXPLAIN ANALYZE
  console.log('\n======================================================');
  console.log('EXPLAIN ANALYZE: /api/subjects list queries');
  console.log('======================================================');

  // 1. List query EXPLAIN ANALYZE
  const explainList = await prisma.$queryRawUnsafe(`
    EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
    SELECT s.id, s.name, s.slug, s.semester, s.domain, s.course_code, s.sort_order
    FROM subjects s
    WHERE s.is_published = true
    ORDER BY s.semester ASC, s.sort_order ASC, s.name ASC
    LIMIT 24;
  `);
  console.log('\n--- EXPLAIN ANALYZE: List Subjects ---');
  explainList.forEach(r => console.log(r['QUERY PLAN']));

  // 2. Count query EXPLAIN ANALYZE
  const explainCount = await prisma.$queryRawUnsafe(`
    EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
    SELECT count(*)
    FROM subjects s
    WHERE s.is_published = true;
  `);
  console.log('\n--- EXPLAIN ANALYZE: Count Subjects ---');
  explainCount.forEach(r => console.log(r['QUERY PLAN']));

  // 3. Search query EXPLAIN ANALYZE
  const explainSearch = await prisma.$queryRawUnsafe(`
    EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
    SELECT s.id, s.name, s.slug
    FROM subjects s
    WHERE s.is_published = true
      AND (s.name ILIKE '%english%' OR s.description ILIKE '%english%' OR s.course_code ILIKE '%english%')
    ORDER BY s.semester ASC, s.sort_order ASC, s.name ASC
    LIMIT 24;
  `);
  console.log('\n--- EXPLAIN ANALYZE: Search Subjects ---');
  explainSearch.forEach(r => console.log(r['QUERY PLAN']));

  // 4. Current DB Indexes
  console.log('\n--- Current Database Indexes on subjects, units, resources, notices ---');
  const indexes = await prisma.$queryRawUnsafe(`
    SELECT tablename, indexname, indexdef
    FROM pg_indexes
    WHERE schemaname = 'public' AND tablename IN ('subjects', 'units', 'resources', 'notices', 'site_settings', 'universities')
    ORDER BY tablename, indexname;
  `);
  indexes.forEach(idx => console.log(`${idx.tablename.padEnd(14)} | ${idx.indexname.padEnd(35)} | ${idx.indexdef}`));

  await prisma.$disconnect();
}

run().catch(console.error);
