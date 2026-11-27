#!/usr/bin/env node
// backend/scripts/publishUnits.js
// Safe bulk publish tool for BBA Easy Notes units.
// Task PUB1: Bulk publish script with safety guardrails and dry-run by default.

import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import prisma from "../src/lib/prisma.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");

function parseArgs() {
  const args = process.argv.slice(2);
  let semester = null;
  let subject = null;
  let apply = false;
  let allowVerify = false;
  let includeSubjects = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith("--semester=")) {
      const val = parseInt(arg.split("=")[1], 10);
      if (!isNaN(val)) semester = val;
    } else if (arg === "--semester" && i + 1 < args.length) {
      const val = parseInt(args[++i], 10);
      if (!isNaN(val)) semester = val;
    } else if (arg.startsWith("--subject=")) {
      subject = arg.split("=")[1].trim();
    } else if (arg === "--subject" && i + 1 < args.length) {
      subject = args[++i].trim();
    } else if (arg === "--apply") {
      apply = true;
    } else if (arg === "--allow-verify") {
      allowVerify = true;
    } else if (arg === "--include-subjects") {
      includeSubjects = true;
    }
  }

  return { semester, subject, apply, allowVerify, includeSubjects };
}

function pad(str, len, align = "left") {
  const s = String(str ?? "");
  if (s.length >= len) return s.slice(0, len);
  const diff = len - s.length;
  return align === "right" ? " ".repeat(diff) + s : s + " ".repeat(diff);
}

async function main() {
  const options = parseArgs();
  const isDryRun = !options.apply;

  console.log("================================================================================");
  console.log("                   BBA EASY NOTES: BULK PUBLISH SCRIPT                          ");
  console.log("================================================================================");
  console.log(`Execution Mode:    ${isDryRun ? "DRY RUN (Simulating changes, no database writes)" : "APPLY (Writing changes to database)"}`);
  console.log(`Filter Semester:   ${options.semester !== null ? options.semester : "All Semesters"}`);
  console.log(`Filter Subject:    ${options.subject !== null ? options.subject : "All Subjects"}`);
  console.log(`Allow [VERIFY]:    ${options.allowVerify ? "YES (Units with [VERIFY] will be published)" : "NO (Units with [VERIFY] will be skipped)"}`);
  console.log(`Include Subjects:  ${options.includeSubjects ? "YES (Unpublished subjects will also be published)" : "NO (Units in unpublished subjects will be skipped)"}`);
  console.log("================================================================================\n");

  const whereSubject = {};
  if (options.semester !== null) {
    whereSubject.semester = options.semester;
  }
  if (options.subject !== null) {
    whereSubject.slug = options.subject;
  }

  // Fetch subjects with their units
  const subjects = await prisma.subject.findMany({
    where: whereSubject,
    include: {
      units: {
        orderBy: { unitNumber: "asc" },
        select: {
          id: true,
          unitNumber: true,
          title: true,
          content: true,
          isPublished: true,
        },
      },
    },
    orderBy: [
      { semester: "asc" },
      { name: "asc" },
    ],
  });

  if (subjects.length === 0) {
    console.log("No matching subjects found in database.");
    await prisma.$disconnect();
    return;
  }

  // Grand totals tracking
  let grandTotalUnits = 0;
  let grandAlreadyPublished = 0;
  let grandPublishedNow = 0;
  let grandTotalSkipped = 0;

  const skipReasonCounts = {
    shortContent: 0,
    hasVerify: 0,
    unpublishedSubject: 0,
  };

  const allVerifyUnits = [];
  const publishedTuples = [];
  let newlyPublishedSubjectsCount = 0;

  for (const subject of subjects) {
    const totalUnits = subject.units.length;
    grandTotalUnits += totalUnits;

    // Track verify markers across ALL units for audit report
    for (const u of subject.units) {
      const vMatches = (u.content || "").match(/\[VERIFY/g);
      const count = vMatches ? vMatches.length : 0;
      if (count > 0) {
        allVerifyUnits.push({
          subjectSlug: subject.slug,
          subjectName: subject.name,
          semester: subject.semester,
          unitNumber: u.unitNumber,
          title: u.title,
          markerCount: count,
          isPublished: u.isPublished,
        });
      }
    }

    if (totalUnits === 0) {
      continue;
    }

    const unitsToPublishInSubject = [];
    const unitEvaluations = [];

    for (const unit of subject.units) {
      if (unit.isPublished) {
        grandAlreadyPublished++;
        unitEvaluations.push({
          unitNumber: unit.unitNumber,
          title: unit.title,
          action: "Already Published",
          reason: "Active on public reader",
          isPublished: true,
        });
        continue;
      }

      // Check content length
      const contentLen = (unit.content || "").trim().length;
      if (contentLen < 500) {
        grandTotalSkipped++;
        skipReasonCounts.shortContent++;
        unitEvaluations.push({
          unitNumber: unit.unitNumber,
          title: unit.title,
          action: "SKIPPED",
          reason: `Content too short (${contentLen} chars < 500 min)`,
          isPublished: false,
        });
        continue;
      }

      // Check subject publication status
      if (!subject.isPublished && !options.includeSubjects) {
        grandTotalSkipped++;
        skipReasonCounts.unpublishedSubject++;
        const reason = totalUnits === 1
          ? "Only unit of unpublished subject (requires --include-subjects)"
          : "Subject is unpublished (requires --include-subjects)";
        unitEvaluations.push({
          unitNumber: unit.unitNumber,
          title: unit.title,
          action: "SKIPPED",
          reason,
          isPublished: false,
        });
        continue;
      }

      // Check [VERIFY markers
      const vMatches = (unit.content || "").match(/\[VERIFY/g);
      const verifyCount = vMatches ? vMatches.length : 0;
      if (verifyCount > 0 && !options.allowVerify) {
        grandTotalSkipped++;
        skipReasonCounts.hasVerify++;
        unitEvaluations.push({
          unitNumber: unit.unitNumber,
          title: unit.title,
          action: "SKIPPED",
          reason: `Contains ${verifyCount} [VERIFY] marker(s) (requires --allow-verify)`,
          isPublished: false,
        });
        continue;
      }

      // Candidate approved for publishing
      unitsToPublishInSubject.push(unit);
      unitEvaluations.push({
        unitNumber: unit.unitNumber,
        title: unit.title,
        action: isDryRun ? "Would Publish" : "Published Now",
        reason: verifyCount > 0
          ? `Approved with --allow-verify (${verifyCount} marker(s), ${contentLen} chars)`
          : `Valid (${contentLen} chars, 0 [VERIFY])`,
        isPublished: false,
      });
    }

    const alreadyPublishedCount = subject.units.filter((u) => u.isPublished).length;
    const publishedNowCount = unitsToPublishInSubject.length;
    const skippedCount = totalUnits - alreadyPublishedCount - publishedNowCount;

    grandPublishedNow += publishedNowCount;

    // Execute transaction per subject if --apply
    if (!isDryRun && unitsToPublishInSubject.length > 0) {
      await prisma.$transaction(async (tx) => {
        if (!subject.isPublished && options.includeSubjects) {
          await tx.subject.update({
            where: { id: subject.id },
            data: { isPublished: true },
          });
          newlyPublishedSubjectsCount++;
        }

        for (const u of unitsToPublishInSubject) {
          await tx.unit.update({
            where: { id: u.id },
            data: { isPublished: true },
          });
          publishedTuples.push({
            subjectSlug: subject.slug,
            unitNumber: u.unitNumber,
          });
        }
      });
    } else if (isDryRun && unitsToPublishInSubject.length > 0) {
      if (!subject.isPublished && options.includeSubjects) {
        newlyPublishedSubjectsCount++;
      }
      for (const u of unitsToPublishInSubject) {
        publishedTuples.push({
          subjectSlug: subject.slug,
          unitNumber: u.unitNumber,
        });
      }
    }

    // Print table for this subject
    const subjectStatusText = subject.isPublished
      ? "Published"
      : options.includeSubjects && publishedNowCount > 0
      ? (isDryRun ? "Would Publish Subject" : "Published Subject")
      : "Draft (Unpublished)";

    const subjNameTrunc = pad(`${subject.name} (${subject.slug})`, 61);
    const summaryPrefix = `Total: ${pad(totalUnits, 3)} | Already Published: ${pad(alreadyPublishedCount, 3)} | ${pad(isDryRun ? "Would Publish:" : "Published Now:", 15)} ${pad(publishedNowCount, 3)} | Skipped: ${pad(skippedCount, 3)}`;
    const summarySpaces = 109 - summaryPrefix.length;

    console.log(`┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────┐`);
    console.log(`│ SUBJECT: ${subjNameTrunc} │ SEM: ${pad(subject.semester, 2)} │ STATUS: ${pad(subjectStatusText, 15)} │`);
    console.log(`├─────────────────────────────────────────────────────────────────────────────────────────────────────────────┤`);
    console.log(`│ ${summaryPrefix}${" ".repeat(Math.max(0, summarySpaces))} │`);
    console.log(`├──────────┬────────────────────────────────────┬──────────────────────┬──────────────────────────────────────┤`);
    console.log(`│ Unit #   │ Unit Title                         │ Action               │ Details / Reason                     │`);
    console.log(`├──────────┼────────────────────────────────────┼──────────────────────┼──────────────────────────────────────┤`);

    for (const evalItem of unitEvaluations) {
      const uLabel = pad(`Unit ${evalItem.unitNumber}`, 8);
      const titleLabel = pad(evalItem.title, 34);
      const actionLabel = pad(evalItem.action, 20);
      const reasonLabel = pad(evalItem.reason, 36);
      console.log(`│ ${uLabel} │ ${titleLabel} │ ${actionLabel} │ ${reasonLabel} │`);
    }

    console.log(`└──────────┴────────────────────────────────────┴──────────────────────┴──────────────────────────────────────┘\n`);
  }

  // Update content/tu/notes-progress.json if a real run was executed
  if (!isDryRun && publishedTuples.length > 0) {
    const progressPath = path.resolve(REPO_ROOT, "content/tu/notes-progress.json");
    if (fs.existsSync(progressPath)) {
      try {
        const progressData = JSON.parse(fs.readFileSync(progressPath, "utf-8"));
        let updatedCount = 0;
        for (const item of progressData) {
          const match = publishedTuples.some(
            (t) => t.subjectSlug === item.subjectSlug && t.unitNumber === item.unitNumber
          );
          if (match && item.status !== "published") {
            item.status = "published";
            updatedCount++;
          }
        }
        fs.writeFileSync(progressPath, JSON.stringify(progressData, null, 2) + "\n", "utf-8");
        console.log(`[PROGRESS UPDATED] Successfully updated ${updatedCount} unit record(s) to "published" in notes-progress.json.\n`);
      } catch (err) {
        console.error(`[PROGRESS ERROR] Could not update notes-progress.json: ${err.message}\n`);
      }
    }
  }

  // Print Grand Total Summary
  console.log("================================================================================");
  console.log("                           GRAND TOTAL SUMMARY                                  ");
  console.log("================================================================================");
  console.log(`Mode:                      ${isDryRun ? "DRY RUN (no changes written)" : "APPLIED (changes committed)"}`);
  console.log(`Subjects Evaluated:        ${subjects.length}`);
  if (options.includeSubjects) {
    console.log(`Subjects ${isDryRun ? "to Publish" : "Published"}:        ${newlyPublishedSubjectsCount}`);
  }
  console.log(`Total Units in DB:         ${grandTotalUnits}`);
  console.log(`Already Published:         ${grandAlreadyPublished}`);
  console.log(`${isDryRun ? "Would Publish Now" : "Published Now"}:          ${grandPublishedNow}`);
  console.log(`Total Skipped:             ${grandTotalSkipped}`);
  console.log(`  - Content < 500 chars:   ${skipReasonCounts.shortContent}`);
  console.log(`  - Contains [VERIFY]:     ${skipReasonCounts.hasVerify}`);
  console.log(`  - Subject Unpublished:   ${skipReasonCounts.unpublishedSubject}`);
  console.log("================================================================================");

  // List every unit containing [VERIFY
  console.log("\n================================================================================");
  console.log("                   UNITS CONTAINING [VERIFY] MARKERS                            ");
  console.log("================================================================================");
  if (allVerifyUnits.length === 0) {
    console.log("None! All units in evaluated subjects are 100% free of [VERIFY] markers.");
  } else {
    console.log(`Found ${allVerifyUnits.length} unit(s) containing [VERIFY] marker(s):`);
    for (const item of allVerifyUnits) {
      const pubStatus = item.isPublished ? "Published" : "Unpublished";
      console.log(`  • ${item.subjectSlug} (Sem ${item.semester}) — Unit ${item.unitNumber}: "${item.title}"`);
      console.log(`    ↳ ${item.markerCount} marker(s) | Current Status: ${pubStatus}`);
    }
  }
  console.log("================================================================================\n");

  console.log("--------------------------------------------------------------------------------");
  console.log("CACHE NOTICE: The public site caches API data for 60 seconds (revalidate = 60s).");
  console.log("Any published units may take up to 1 minute to reflect on live reader routes.");
  console.log("--------------------------------------------------------------------------------\n");

  if (isDryRun) {
    console.log("[DRY RUN COMPLETE] To apply these changes to the database, run with --apply.");
  } else {
    console.log(`[APPLY COMPLETE] Successfully published ${grandPublishedNow} unit(s) in the database.`);
  }

  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error("Fatal error during publishUnits execution:", err);
  await prisma.$disconnect();
  process.exit(1);
});
