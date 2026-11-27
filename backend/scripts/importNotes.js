#!/usr/bin/env node
// backend/scripts/importNotes.js
// Validates and imports study notes markdown into the database.
// Options:
//   --dry-run
//   --subject=<slug>
//   --semester=N
//   --overwrite

import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import prisma from "../src/lib/prisma.js";
import {
  validateUnitNotes,
  extractTopicsFromBlurb,
} from "./checkNotes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");

async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes("--dry-run");
  const isOverwrite = args.includes("--overwrite");
  const isPublish = args.includes("--publish");

  let filterSubject = null;
  let filterSemester = null;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith("--subject=")) {
      filterSubject = arg.split("=")[1].trim();
    } else if (arg === "--subject" && i + 1 < args.length) {
      filterSubject = args[++i].trim();
    } else if (arg.startsWith("--semester=")) {
      filterSemester = parseInt(arg.split("=")[1], 10);
    } else if (arg === "--semester" && i + 1 < args.length) {
      filterSemester = parseInt(args[++i], 10);
    }
  }

  console.log("=== BBA Easy Notes: Notes Import Tool ===");
  console.log("Integrity: Enforcing KaTeX rendering, math syntax, control character, and table consistency checks.");
  if (isDryRun) console.log("MODE: Dry Run (no database changes will be written)");
  if (isOverwrite) console.log("OVERWRITE: Enabled (existing unit title/summary/content will be updated)");
  if (filterSubject) console.log(`Filter subject: ${filterSubject}`);
  if (filterSemester) console.log(`Filter semester: ${filterSemester}`);

  // Check older script scripts/importContent.js as per requirements
  const olderScriptPath = path.resolve(REPO_ROOT, "scripts/importContent.js");
  if (fs.existsSync(olderScriptPath)) {
    console.log("Note: Older script scripts/importContent.js exists and is left untouched.");
  } else {
    console.log("Older script scripts/importContent.js does not exist.");
  }

  // Load summaries.json and subjects-final.json
  const summariesPath = path.resolve(REPO_ROOT, "content/tu/summaries.json");
  const subjectsPath = path.resolve(REPO_ROOT, "content/tu/subjects-final.json");
  const progressPath = path.resolve(REPO_ROOT, "content/tu/notes-progress.json");

  let summaries = [];
  let subjectsFinal = [];
  let progressData = [];

  if (fs.existsSync(summariesPath)) {
    summaries = JSON.parse(fs.readFileSync(summariesPath, "utf-8"));
  }
  if (fs.existsSync(subjectsPath)) {
    subjectsFinal = JSON.parse(fs.readFileSync(subjectsPath, "utf-8")).subjects || [];
  }
  if (fs.existsSync(progressPath)) {
    progressData = JSON.parse(fs.readFileSync(progressPath, "utf-8"));
  }

  const summariesMap = new Map(summaries.map((s) => [s.slug, s]));
  const subjectsMap = new Map(subjectsFinal.map((s) => [s.slug, s]));

  const baseNotesDir = path.resolve(REPO_ROOT, "content/tu/notes");
  if (!fs.existsSync(baseNotesDir)) {
    console.log(`Notes directory not found: "${baseNotesDir}". Exiting.`);
    return;
  }

  // Discover candidate unit files
  const subjectDirs = fs
    .readdirSync(baseNotesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const unitsToProcess = [];

  for (const sDir of subjectDirs) {
    if (filterSubject && sDir !== filterSubject) continue;

    const subMeta = subjectsMap.get(sDir);
    if (filterSemester && subMeta && subMeta.semester !== filterSemester) continue;

    const subDirPath = path.join(baseNotesDir, sDir);
    const files = fs.readdirSync(subDirPath);

    for (const file of files) {
      const match = file.match(/^unit-(\d+)\.md$/i);
      if (match) {
        const uNum = parseInt(match[1], 10);
        unitsToProcess.push({
          subjectSlug: sDir,
          unitNumber: uNum,
          filePath: path.join(subDirPath, file),
        });
      }
    }
  }

  if (unitsToProcess.length === 0) {
    console.log("No notes files found matching the specified criteria.");
    return;
  }

  unitsToProcess.sort((a, b) => {
    if (a.subjectSlug !== b.subjectSlug) return a.subjectSlug.localeCompare(b.subjectSlug);
    return a.unitNumber - b.unitNumber;
  });

  console.log(`Found ${unitsToProcess.length} unit(s) to evaluate.\n`);

  let countCreated = 0;
  let countUpdated = 0;
  let countSkippedExisting = 0;
  let countSkippedErrors = 0;
  let countSkippedNoSubject = 0;

  let progressChanged = false;

  for (const item of unitsToProcess) {
    let outlineTopics = [];
    let unitTitle = `Unit ${item.unitNumber}`;
    let unitSummary = "";

    if (item.subjectSlug === "_test") {
      outlineTopics = ["Topic A", "Topic B"];
      unitTitle = "Test Unit 1";
      unitSummary = "Test unit outline blurb for automated validation.";
    } else {
      const subSummary = summariesMap.get(item.subjectSlug);
      const unitMeta = subSummary?.outline?.find((u) => u.unitNumber === item.unitNumber);
      if (unitMeta) {
        if (unitMeta.title) unitTitle = unitMeta.title;
        if (unitMeta.blurb) {
          unitSummary = unitMeta.blurb;
          outlineTopics = extractTopicsFromBlurb(unitMeta.blurb);
        }
      }
    }

    // 1. Run validation check first
    const checkRes = await validateUnitNotes({
      notesFilePath: item.filePath,
      subjectSlug: item.subjectSlug,
      unitNumber: item.unitNumber,
      outlineTopics,
    });

    if (!checkRes.valid) {
      countSkippedErrors++;
      console.log(`[SKIP-ERROR] ${item.subjectSlug}/Unit ${item.unitNumber}: validation failed with ${checkRes.errors.length} error(s):`);
      for (const err of checkRes.errors) {
        console.log(`             - ${err}`);
      }
      continue;
    }

    // 2. Read markdown file content
    const markdownContent = fs.readFileSync(item.filePath, "utf-8");

    // 3. Find subject in database
    const dbSubject = await prisma.subject.findUnique({
      where: { slug: item.subjectSlug },
      select: { id: true, name: true, slug: true },
    });

    if (!dbSubject) {
      countSkippedNoSubject++;
      console.log(`[SKIP-NO-SUBJECT] Subject slug "${item.subjectSlug}" not found in database.`);
      continue;
    }

    // 4. Check existing unit in database
    const existingUnit = await prisma.unit.findUnique({
      where: {
        subjectId_unitNumber: {
          subjectId: dbSubject.id,
          unitNumber: item.unitNumber,
        },
      },
      select: { id: true, isPublished: true },
    });

    if (!existingUnit) {
      if (isDryRun) {
        console.log(`[DRY-RUN CREATE] ${dbSubject.name} — Unit ${item.unitNumber}: "${unitTitle}" (isPublished: ${isPublish})`);
      } else {
        await prisma.unit.create({
          data: {
            subjectId: dbSubject.id,
            unitNumber: item.unitNumber,
            title: unitTitle,
            summary: unitSummary,
            content: markdownContent,
            isPublished: isPublish,
          },
        });
        console.log(`[CREATED] ${dbSubject.name} — Unit ${item.unitNumber}: "${unitTitle}" (isPublished: ${isPublish})`);
      }
      countCreated++;

      // Update status in progress
      const pEntry = progressData.find(
        (p) => p.subjectSlug === item.subjectSlug && p.unitNumber === item.unitNumber
      );
      const targetStatus = isPublish ? "published" : "imported";
      if (pEntry && pEntry.status !== targetStatus) {
        pEntry.status = targetStatus;
        progressChanged = true;
      }
    } else {
      if (!isOverwrite) {
        countSkippedExisting++;
        console.log(`[EXISTS-SKIPPED] ${dbSubject.name} — Unit ${item.unitNumber} already exists. (Use --overwrite to update)`);
        // If it exists in DB, ensure progress reflects imported/published status
        const pEntry = progressData.find(
          (p) => p.subjectSlug === item.subjectSlug && p.unitNumber === item.unitNumber
        );
        const targetStatus = (existingUnit.isPublished || isPublish) ? "published" : "imported";
        if (pEntry && pEntry.status !== targetStatus && pEntry.status !== "published") {
          pEntry.status = targetStatus;
          progressChanged = true;
        }
      } else {
        const newPublishedState = isPublish ? true : existingUnit.isPublished;
        if (isDryRun) {
          console.log(`[DRY-RUN UPDATE] ${dbSubject.name} — Unit ${item.unitNumber}: "${unitTitle}" (isPublished: ${newPublishedState})`);
        } else {
          await prisma.unit.update({
            where: { id: existingUnit.id },
            data: {
              title: unitTitle,
              summary: unitSummary,
              content: markdownContent,
              isPublished: newPublishedState,
            },
          });
          console.log(`[UPDATED] ${dbSubject.name} — Unit ${item.unitNumber}: "${unitTitle}" (isPublished: ${newPublishedState})`);
        }
        countUpdated++;

        const pEntry = progressData.find(
          (p) => p.subjectSlug === item.subjectSlug && p.unitNumber === item.unitNumber
        );
        const targetStatus = newPublishedState ? "published" : "imported";
        if (pEntry && pEntry.status !== targetStatus) {
          pEntry.status = targetStatus;
          progressChanged = true;
        }
      }
    }
  }

  // Persist updated progress data if any statuses changed
  if (progressChanged && !isDryRun) {
    fs.writeFileSync(progressPath, JSON.stringify(progressData, null, 2) + "\n", "utf-8");
    console.log(`\nUpdated status in "${path.relative(REPO_ROOT, progressPath)}".`);
  }

  console.log("\n--------------------------------------------------");
  console.log("Import Summary:");
  console.log(`  Units evaluated:          ${unitsToProcess.length}`);
  console.log(`  Created:                  ${countCreated}`);
  console.log(`  Updated (--overwrite):    ${countUpdated}`);
  console.log(`  Skipped (already exists): ${countSkippedExisting}`);
  console.log(`  Skipped (validation err): ${countSkippedErrors}`);
  console.log(`  Skipped (no subject DB):  ${countSkippedNoSubject}`);
  console.log("--------------------------------------------------");
}

main()
  .catch((err) => {
    console.error("Fatal error during import:", err.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

