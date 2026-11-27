#!/usr/bin/env node
// backend/scripts/exportVerify.js
// Task FX5 (Part 1): Export all [VERIFY markers in published units for human review.

import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import prisma from "../src/lib/prisma.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");

const LAW_REGEX = /\b(?:Act|Acts|Regulation|Regulations|guideline|guidelines|Code|Codes|SEBON|Companies|Constitution|statute|statutes|statutory)\b/i;
const DATE_REGEX = /\b(?:\d{4}|century|era|in the \d{4}s|\d{4}s|historical year)\b/i;
const STAT_REGEX = /(?:%|percent|\bGDP\b|\bmillion\b|\bbillion\b|\bcrore\b|\bNPR\b|\brate\b|\bstatistics?\b)/i;
const CULTURE_REGEX = /\b(?:afno\s+manche|culture|norms?|traditional|power\s+distance|collectivism)\b/i;
const ENTITY_REGEX = /\b(?:Group|Organisations?|Organizations?|Bank|Banks|Ltd|Pvt|Corporations?)\b/i;

/**
 * Categorizes a marker based on sentence and reason text.
 */
export function categorize(sentence, reason) {
  const combined = `${sentence} ${reason}`;
  if (LAW_REGEX.test(combined)) return "law";
  if (DATE_REGEX.test(combined)) return "date";
  if (STAT_REGEX.test(combined)) return "statistic";
  if (CULTURE_REGEX.test(combined)) return "culture";
  if (ENTITY_REGEX.test(combined)) return "named-entity";
  return "other";
}

/**
 * Extracts the full sentence containing the marker.
 * For list items or headings, returns the entire list item line.
 */
export function extractSentence(lineText) {
  const trimmed = lineText.trim();
  if (/^(?:[-*+]|\d+\.|#+)\s+/.test(trimmed)) {
    return trimmed;
  }
  const markerMatch = trimmed.match(/\[VERIFY:?[^\]]*\]/i);
  if (!markerMatch) return trimmed;

  const marker = markerMatch[0];
  const placeholder = "___VERIFY_PLACEHOLDER___";
  const temp = trimmed.replace(marker, placeholder);

  const parts = temp.split(/(?<=[.?!])\s+(?=[A-Z"'\(\[])/);
  const matchedPart = parts.find((p) => p.includes(placeholder));
  if (matchedPart) {
    return matchedPart.replace(placeholder, marker).trim();
  }
  return trimmed;
}

async function main() {
  console.log("================================================================================");
  console.log("             BBA EASY NOTES: EXPORT [VERIFY] REVIEW SHEET (FX5)                 ");
  console.log("================================================================================\n");

  const units = await prisma.unit.findMany({
    where: {
      isPublished: true,
      content: { contains: "[VERIFY" },
    },
    select: {
      id: true,
      unitNumber: true,
      content: true,
      subject: { select: { slug: true, name: true } },
    },
    orderBy: [{ subject: { slug: "asc" } }, { unitNumber: "asc" }],
  });

  console.log(`Found ${units.length} published unit(s) containing '[VERIFY' markers.\n`);

  const entries = [];
  const countsByCategory = {
    law: 0,
    date: 0,
    statistic: 0,
    culture: 0,
    "named-entity": 0,
    other: 0,
  };
  const countsBySubject = {};

  for (const u of units) {
    const slug = u.subject.slug;
    const unitNum = u.unitNumber;
    const lines = (u.content || "").split(/\r?\n/);
    let markerIdx = 0;

    for (let i = 0; i < lines.length; i++) {
      const lineText = lines[i];
      const match = lineText.match(/\[VERIFY:?\s*([^\]]*)\]/i);
      if (match) {
        markerIdx++;
        const id = `${slug}-u${unitNum}-m${markerIdx}`;
        const reason = match[1].trim();
        const fullSentence = extractSentence(lineText);
        const category = categorize(fullSentence, reason);

        countsByCategory[category] = (countsByCategory[category] || 0) + 1;
        countsBySubject[slug] = (countsBySubject[slug] || 0) + 1;

        entries.push({
          id,
          subject: slug,
          subjectName: u.subject.name,
          unit: unitNum,
          line: i + 1,
          category,
          reason,
          sentence: fullSentence,
          decision: "undecided",
          replacement: "",
        });
      }
    }
  }

  // 1. Write content/verify-decisions.json
  const decisionsPath = path.resolve(REPO_ROOT, "content/verify-decisions.json");
  const decisionsData = entries.map((e) => ({
    id: e.id,
    subject: e.subject,
    unit: e.unit,
    line: e.line,
    category: e.category,
    reason: e.reason,
    sentence: e.sentence,
    decision: e.decision,
    replacement: e.replacement,
  }));

  fs.writeFileSync(decisionsPath, JSON.stringify(decisionsData, null, 2), "utf-8");
  console.log(`Exported decisions file: "${path.relative(REPO_ROOT, decisionsPath)}" (${entries.length} markers)`);

  // 2. Write content/verify-review.md
  const reviewPath = path.resolve(REPO_ROOT, "content/verify-review.md");
  const reviewLines = [];

  reviewLines.push("# [VERIFY] Markers Review Sheet");
  reviewLines.push("");
  reviewLines.push(`**Generated:** ${new Date().toISOString()}`);
  reviewLines.push(`**Total Markers:** ${entries.length}`);
  reviewLines.push("");
  reviewLines.push("## Instructions for Decision-Making");
  reviewLines.push("");
  reviewLines.push("Edit `content/verify-decisions.json` and set the `decision` field for every marker:");
  reviewLines.push("- `\"remove-marker\"`: Keep the sentence, delete only the `[VERIFY: ...]` placeholder.");
  reviewLines.push("- `\"delete-sentence\"`: Delete the sentence (if it forms the entire list item or paragraph, deletes the whole line).");
  reviewLines.push("- `\"replace-sentence\"`: Replace the sentence with the text provided in `replacement` (max 600 characters, no HTML).");
  reviewLines.push("");
  reviewLines.push("---");
  reviewLines.push("");

  reviewLines.push("## Category Summary");
  reviewLines.push("");
  reviewLines.push("| Category | Marker Count |");
  reviewLines.push("| :--- | :--- |");
  for (const [cat, cnt] of Object.entries(countsByCategory)) {
    reviewLines.push(`| **${cat}** | ${cnt} |`);
  }
  reviewLines.push("");

  reviewLines.push("## Subject Summary");
  reviewLines.push("");
  reviewLines.push("| Subject Slug | Subject Name | Marker Count |");
  reviewLines.push("| :--- | :--- | :--- |");
  for (const [subj, cnt] of Object.entries(countsBySubject)) {
    const sName = entries.find((e) => e.subject === subj)?.subjectName || subj;
    reviewLines.push(`| \`${subj}\` | ${sName} | ${cnt} |`);
  }
  reviewLines.push("");

  // Group entries by Category, then Subject and Unit
  const categoryOrder = ["law", "date", "statistic", "culture", "named-entity", "other"];
  for (const cat of categoryOrder) {
    const catEntries = entries.filter((e) => e.category === cat);
    if (catEntries.length === 0) continue;

    reviewLines.push(`## Category: ${cat.toUpperCase()} (${catEntries.length})`);
    reviewLines.push("");

    for (const e of catEntries) {
      reviewLines.push(`### [${e.id}] ${e.subject} — Unit ${e.unit} (Line ${e.line})`);
      reviewLines.push(`- **Subject:** ${e.subjectName} (\`${e.subject}\`)`);
      reviewLines.push(`- **Line:** ${e.line}`);
      reviewLines.push(`- **Reason:** ${e.reason}`);
      reviewLines.push(`- **Current Sentence:**`);
      reviewLines.push("");
      reviewLines.push(`> ${e.sentence}`);
      reviewLines.push("");
    }
    reviewLines.push("---");
    reviewLines.push("");
  }

  fs.writeFileSync(reviewPath, reviewLines.join("\n"), "utf-8");
  console.log(`Exported review markdown: "${path.relative(REPO_ROOT, reviewPath)}"\n`);

  // 3. Print counts and first 10 entries to console
  console.log("================================================================================");
  console.log("                          COUNTS PER CATEGORY                                   ");
  console.log("================================================================================");
  for (const [cat, cnt] of Object.entries(countsByCategory)) {
    console.log(`  ${cat.padEnd(15, " ")}: ${cnt}`);
  }
  console.log(`  ${"TOTAL".padEnd(15, " ")}: ${entries.length}\n`);

  console.log("================================================================================");
  console.log("                          COUNTS PER SUBJECT                                    ");
  console.log("================================================================================");
  for (const [subj, cnt] of Object.entries(countsBySubject)) {
    console.log(`  ${subj.padEnd(45, " ")}: ${cnt}`);
  }
  console.log(`  ${"TOTAL".padEnd(45, " ")}: ${entries.length}\n`);

  console.log("================================================================================");
  console.log("                      FIRST 10 [VERIFY] ENTRIES                                 ");
  console.log("================================================================================\n");

  const preview = entries.slice(0, 10);
  preview.forEach((e, idx) => {
    console.log(`[#${idx + 1}] ID:       ${e.id}`);
    console.log(`     Subject:  ${e.subject} (Unit ${e.unit}, Line ${e.line})`);
    console.log(`     Category: ${e.category}`);
    console.log(`     Reason:   ${e.reason}`);
    console.log(`     Sentence: ${e.sentence}`);
    console.log("");
  });

  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error("FATAL ERROR in exportVerify:", err);
  await prisma.$disconnect();
  process.exit(1);
});
