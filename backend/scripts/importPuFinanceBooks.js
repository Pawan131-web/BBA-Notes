#!/usr/bin/env node
// backend/scripts/importPuFinanceBooks.js
// Sets program tags ('both', 'bba-general', 'bba-finance') for Pokhara University subjects
// and imports the specialized BBA-Finance subjects.

import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import prisma from '../src/lib/prisma.js';

// Subjects exclusive to BBA General (not in BBA Finance core)
const GENERAL_ONLY_SLUGS = new Set([
  'pu-business-and-society', // MGT 113 (Sem 4)
  'pu-introduction-to-financial-management', // FIN 111 (Sem 4)
  'pu-project-management', // MGT 117 (Sem 5)
  'pu-management-information-system', // MIS 110 (Sem 5 in General; Finance has it in Sem 4 as pu-finance-management-information-system)
  'pu-international-business', // MGT 118 (Sem 6)
  'pu-business-development-project', // PRJ 111 (Sem 6)
  'pu-business-law', // LAW 110 (Sem 7; Finance has LAW 211 Financial Law)
  'pu-management-of-technology', // MOT 110 (Sem 7)
]);

async function main() {
  console.log('=== Configuring PU Programs: BBA General & BBA Finance ===\n');

  const pu = await prisma.university.findFirst({
    where: {
      OR: [
        { slug: 'pu' },
        { slug: 'pokhara-university' },
        { shortName: { equals: 'pu', mode: 'insensitive' } },
        { name: { contains: 'Pokhara', mode: 'insensitive' } },
      ],
    },
  });

  if (!pu) {
    console.error('Pokhara University not found in database.');
    process.exit(1);
  }

  // 1. Tag existing PU subjects: 'bba-general' if in GENERAL_ONLY_SLUGS, else 'both'
  const existingPuSubjects = await prisma.subject.findMany({
    where: { universityId: pu.id },
  });

  console.log(`Auditing ${existingPuSubjects.length} existing PU subjects...`);
  let markedGeneral = 0;
  let markedBoth = 0;

  for (const s of existingPuSubjects) {
    const prog = GENERAL_ONLY_SLUGS.has(s.slug) ? 'bba-general' : 'both';
    await prisma.subject.update({
      where: { id: s.id },
      data: { program: prog },
    });
    if (prog === 'bba-general') markedGeneral++;
    else markedBoth++;
  }

  console.log(`  -> Marked ${markedBoth} common subjects as 'both'`);
  console.log(`  -> Marked ${markedGeneral} general-only subjects as 'bba-general'\n`);

  // 2. Insert specialized BBA-Finance subjects
  const jsonPath = path.resolve(process.cwd(), 'content/pu/bba-finance-subjects.json');
  const financeData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const financeSubjects = financeData.subjects || [];

  console.log(`Importing ${financeSubjects.length} specialized BBA-Finance subjects...`);
  let createdFin = 0;
  let updatedFin = 0;

  for (const item of financeSubjects) {
    const existing = await prisma.subject.findUnique({
      where: { slug: item.slug },
    });

    const data = {
      universityId: pu.id,
      semester: item.semester,
      name: item.name,
      slug: item.slug,
      courseCode: item.courseCode || null,
      creditHours: item.creditHours || null,
      domain: item.domain || null,
      coverStyle: item.coverStyle || 'B',
      coverImageUrl: item.coverImage || null,
      sortOrder: item.semester * 100 + item.order,
      program: 'bba-finance',
      isPublished: true,
    };

    if (existing) {
      await prisma.subject.update({
        where: { id: existing.id },
        data,
      });
      updatedFin++;
      console.log(`  [UPDATE] Sem ${item.semester} | ${item.courseCode} | ${item.name} (${item.slug})`);
    } else {
      await prisma.subject.create({
        data,
      });
      createdFin++;
      console.log(`  [CREATE] Sem ${item.semester} | ${item.courseCode} | ${item.name} (${item.slug})`);
    }
  }

  // 3. Print final tally
  const totalGeneral = await prisma.subject.count({
    where: { universityId: pu.id, isPublished: true, program: { in: ['bba-general', 'both'] } },
  });
  const totalFinance = await prisma.subject.count({
    where: { universityId: pu.id, isPublished: true, program: { in: ['bba-finance', 'both'] } },
  });
  const totalPuAll = await prisma.subject.count({
    where: { universityId: pu.id, isPublished: true },
  });

  console.log(`\n=== Configuration Complete ===`);
  console.log(`Total BBA General subjects visible: ${totalGeneral}`);
  console.log(`Total BBA Finance subjects visible: ${totalFinance}`);
  console.log(`Total Pokhara University subjects in DB: ${totalPuAll}`);

  await prisma.$disconnect();
}

main().catch((err) => {
  console.error('Failed:', err);
  process.exit(1);
});
