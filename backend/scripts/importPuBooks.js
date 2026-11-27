#!/usr/bin/env node
// backend/scripts/importPuBooks.js
// Imports Pokhara University BBA General subjects into the database.

import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import prisma from '../src/lib/prisma.js';

async function main() {
  console.log('=== Importing Pokhara University BBA General Subjects ===\n');

  const candidatePaths = [
    path.resolve(process.cwd(), 'content/pu/bba-general-subjects.json'),
    path.resolve(process.cwd(), '../content/pu/bba-general-subjects.json'),
  ];
  const jsonPath = candidatePaths.find((p) => fs.existsSync(p));
  if (!jsonPath) {
    console.error('Could not find content/pu/bba-general-subjects.json');
    process.exit(1);
  }

  const rawData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const subjects = rawData.subjects || [];
  console.log(`Found ${subjects.length} subjects in ${jsonPath}`);

  // Find Pokhara University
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

  console.log(`Matched University: ${pu.name} (ID: ${pu.id}, Slug: ${pu.slug})`);

  let created = 0;
  let updated = 0;

  for (const item of subjects) {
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
      coverStyle: item.coverStyle || 'A',
      coverImageUrl: item.coverImage || null,
      sortOrder: item.semester * 100 + item.order,
      isPublished: true,
    };

    if (existing) {
      await prisma.subject.update({
        where: { id: existing.id },
        data,
      });
      updated++;
      console.log(`  [UPDATE] Sem ${item.semester} | ${item.courseCode || '---'} | ${item.name} (${item.slug})`);
    } else {
      await prisma.subject.create({
        data,
      });
      created++;
      console.log(`  [CREATE] Sem ${item.semester} | ${item.courseCode || '---'} | ${item.name} (${item.slug})`);
    }
  }

  console.log(`\nImport complete! Created: ${created}, Updated: ${updated}, Total: ${subjects.length}`);
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error('Import failed:', err);
  process.exit(1);
});
