#!/usr/bin/env node
// backend/scripts/applyVerifyDecisions.js
// Task FX5 (Part 2): Safely apply human-reviewed decisions for [VERIFY markers.
// Options:
//   --dry-run (default)
//   --apply

import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import prisma from "../src/lib/prisma.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");
const FRONTEND_NM = path.resolve(REPO_ROOT, "frontend/node_modules");

// Dynamically load unified, remark-parse, remark-gfm, katex from frontend/node_modules
let unified, remarkParse, remarkGfm, katex;
try {
  const unifiedMod = await import(
    "file:///" + path.join(FRONTEND_NM, "unified/index.js").replace(/\\/g, "/")
  );
  unified = unifiedMod.unified || unifiedMod.default;

  const rParseMod = await import(
    "file:///" + path.join(FRONTEND_NM, "remark-parse/index.js").replace(/\\/g, "/")
  );
  remarkParse = rParseMod.default || rParseMod;

  const rGfmMod = await import(
    "file:///" + path.join(FRONTEND_NM, "remark-gfm/index.js").replace(/\\/g, "/")
  );
  remarkGfm = rGfmMod.default || rGfmMod;

  const katexMod = await import(
    "file:///" + path.join(FRONTEND_NM, "katex/dist/katex.mjs").replace(/\\/g, "/")
  );
  katex = katexMod.default || katexMod;
} catch (err) {
  console.error(
    "Failed to load required packages (unified, remark-parse, remark-gfm, katex) from frontend/node_modules:",
    err.message
  );
  process.exit(1);
}

const processor = unified().use(remarkParse).use(remarkGfm);

/**
 * Validates table consistency in markdown.
 */
function validateTables(content) {
  const tree = processor.parse(content);
  let inconsistentCount = 0;
  function walk(node) {
    if (node.type === "table") {
      const rows = (node.children || []).filter((c) => c.type === "tableRow");
      if (rows.length > 0) {
        const expectedCols = (rows[0].children || []).length;
        if (rows.some((r) => (r.children || []).length !== expectedCols)) {
          inconsistentCount++;
        }
      }
    }
    if (Array.isArray(node.children)) node.children.forEach(walk);
  }
  walk(tree);
  return inconsistentCount === 0;
}

/**
 * Validates that every math segment in markdown renders cleanly with KaTeX (throwOnError: true).
 */
function validateMath(content) {
  // Extract math segments outside code blocks
  let inCodeBlock = false;
  let codeFence = "";
  let i = 0;
  const len = content.length;

  while (i < len) {
    if (i === 0 || content[i - 1] === "\n") {
      const lineSlice = content.slice(i, i + 10);
      const fenceMatch = lineSlice.match(/^(?:```+|~~~+)/);
      if (fenceMatch) {
        const fence = fenceMatch[0];
        const endOfLine = content.indexOf("\n", i);
        const nextPos = endOfLine === -1 ? len : endOfLine + 1;
        if (!inCodeBlock) {
          inCodeBlock = true;
          codeFence = fence.slice(0, 3);
        } else if (fence.startsWith(codeFence)) {
          inCodeBlock = false;
        }
        i = nextPos;
        continue;
      }
    }

    if (inCodeBlock) {
      const nextLine = content.indexOf("\n", i);
      i = nextLine === -1 ? len : nextLine + 1;
      continue;
    }

    if (content[i] === "`") {
      const codeEnd = content.indexOf("`", i + 1);
      if (codeEnd !== -1) {
        i = codeEnd + 1;
        continue;
      }
    }

    // Block math $$ ... $$
    if (content.startsWith("$$", i)) {
      const end = content.indexOf("$$", i + 2);
      if (end !== -1) {
        const math = content.slice(i + 2, end);
        try {
          katex.renderToString(math, {
            displayMode: true,
            throwOnError: true,
            strict: "warn",
            trust: false,
          });
        } catch {
          return false;
        }
        i = end + 2;
        continue;
      }
    }

    // Inline math $ ... $
    if (
      content[i] === "$" &&
      i + 1 < len &&
      content[i + 1] !== " " &&
      content[i + 1] !== "\t" &&
      content[i + 1] !== "\n" &&
      content[i + 1] !== "$"
    ) {
      let closing = -1;
      for (let j = i + 1; j < len; j++) {
        if (content[j] === "\n" && content[j - 1] === "\n") break;
        if (content[j] === "$" && content[j - 1] !== "\\") {
          if (content[j - 1] !== " " && content[j - 1] !== "\t" && content[j - 1] !== "\n") {
            if (j + 1 >= len || !/\d/.test(content[j + 1])) {
              closing = j;
              break;
            }
          }
        }
      }
      if (closing !== -1) {
        const math = content.slice(i + 1, closing);
        try {
          katex.renderToString(math, {
            displayMode: false,
            throwOnError: true,
            strict: "warn",
            trust: false,
          });
        } catch {
          return false;
        }
        i = closing + 1;
        continue;
      }
    }

    i++;
  }

  return true;
}

/**
 * Executes decision transform on a sentence/line.
 */
function transformSentence(sentence, decision, replacement) {
  if (decision === "remove-marker") {
    // Delete only the [VERIFY: ...] text and tidy preceding space
    return sentence.replace(/\s*\[VERIFY:?[^\]]*\]/gi, "");
  }
  if (decision === "delete-sentence") {
    return "";
  }
  if (decision === "replace-sentence") {
    return replacement.trim();
  }
  return sentence;
}

async function main() {
  const args = process.argv.slice(2);
  const isApply = args.includes("--apply");

  console.log("================================================================================");
  console.log("             BBA EASY NOTES: APPLY [VERIFY] DECISIONS (FX5)                     ");
  console.log("================================================================================\n");
  console.log(`Mode: ${isApply ? "APPLY (database will be updated)" : "DRY-RUN (read-only preview)"}\n`);

  const decisionsPath = path.resolve(REPO_ROOT, "content/verify-decisions.json");
  if (!fs.existsSync(decisionsPath)) {
    console.error(`FATAL: Decisions file not found at "${path.relative(REPO_ROOT, decisionsPath)}". Run "npm run export-verify" first.`);
    process.exit(1);
  }

  let decisions;
  try {
    const raw = fs.readFileSync(decisionsPath, "utf-8");
    decisions = JSON.parse(raw);
    if (!Array.isArray(decisions)) throw new Error("Expected an array of decision objects");
  } catch (err) {
    console.error("FATAL: Failed to read or parse decisions file:", err.message);
    process.exit(1);
  }

  console.log(`Loaded ${decisions.length} entries from "${path.relative(REPO_ROOT, decisionsPath)}".\n`);

  // 1. Refuse to run if any entry is still "undecided"
  const undecidedEntries = decisions.filter((d) => !d.decision || d.decision === "undecided");
  if (undecidedEntries.length > 0) {
    console.error("================================================================================");
    console.error(`REFUSING TO RUN: ${undecidedEntries.length} entry/entries are still UNDECIDED:`);
    console.error("================================================================================");
    for (const u of undecidedEntries) {
      console.error(`  - ID: ${u.id.padEnd(42, " ")} (${u.subject} unit ${u.unit}, line ${u.line})`);
      console.error(`    Reason: ${u.reason}`);
    }
    console.error("\nPlease fill in the 'decision' field in content/verify-decisions.json with one of:");
    console.error('  - "remove-marker"');
    console.error('  - "delete-sentence"');
    console.error('  - "replace-sentence" (with "replacement" text filled in)');
    process.exit(1);
  }

  // Validate allowed values and replacement constraints
  for (const d of decisions) {
    if (!["remove-marker", "delete-sentence", "replace-sentence"].includes(d.decision)) {
      console.error(`FATAL: Invalid decision "${d.decision}" for ID ${d.id}. Allowed values: remove-marker, delete-sentence, replace-sentence.`);
      process.exit(1);
    }
    if (d.decision === "replace-sentence") {
      if (!d.replacement || typeof d.replacement !== "string" || !d.replacement.trim()) {
        console.error(`FATAL: Decision "replace-sentence" for ID ${d.id} requires non-empty "replacement" text.`);
        process.exit(1);
      }
      if (d.replacement.length > 600) {
        console.error(`FATAL: Replacement text for ID ${d.id} exceeds 600 characters (${d.replacement.length} chars).`);
        process.exit(1);
      }
      if (/<[a-z][\s\S]*>/i.test(d.replacement)) {
        console.error(`FATAL: Replacement text for ID ${d.id} contains disallowed HTML tags.`);
        process.exit(1);
      }
    }
  }

  // 2. Group decisions by Subject and Unit
  const decisionsByUnit = new Map();
  for (const d of decisions) {
    const key = `${d.subject}::${d.unit}`;
    if (!decisionsByUnit.has(key)) {
      decisionsByUnit.set(key, []);
    }
    decisionsByUnit.get(key).push(d);
  }

  // 3. Process each unit on CURRENT database content
  const unitsToUpdate = [];
  const skippedItems = [];
  const processedEntries = [];

  for (const [key, unitDecisions] of decisionsByUnit.entries()) {
    const [subjectSlug, unitNumStr] = key.split("::");
    const unitNumber = parseInt(unitNumStr, 10);

    const dbUnit = await prisma.unit.findFirst({
      where: {
        unitNumber,
        subject: { slug: subjectSlug },
        isPublished: true,
      },
      select: {
        id: true,
        unitNumber: true,
        content: true,
        subject: { select: { slug: true } },
      },
    });

    if (!dbUnit || !dbUnit.content) {
      for (const d of unitDecisions) {
        skippedItems.push({
          id: d.id,
          subject: subjectSlug,
          unit: unitNumber,
          reason: "Published unit not found in database or has empty content",
        });
      }
      continue;
    }

    let modifiedContent = dbUnit.content;
    const eol = modifiedContent.includes("\r\n") ? "\r\n" : "\n";
    let unitHadErrors = false;

    // Apply each decision to modifiedContent
    for (const d of unitDecisions) {
      if (!modifiedContent.includes(d.sentence)) {
        skippedItems.push({
          id: d.id,
          subject: subjectSlug,
          unit: unitNumber,
          reason: `Exact sentence text not found in current database content for ${subjectSlug} unit ${unitNumber}`,
        });
        unitHadErrors = true;
        continue;
      }

      const beforeText = d.sentence;
      const afterText = transformSentence(d.sentence, d.decision, d.replacement);

      processedEntries.push({
        id: d.id,
        subject: subjectSlug,
        unit: unitNumber,
        decision: d.decision,
        before: beforeText,
        after: afterText,
      });

      if (d.decision === "delete-sentence") {
        // If whole line matches trimmed target, remove whole line
        const lines = modifiedContent.split(/\r?\n/);
        const trimmedTarget = d.sentence.trim();
        const lineIdx = lines.findIndex((l) => l.trim() === trimmedTarget);
        if (lineIdx !== -1) {
          lines.splice(lineIdx, 1);
          modifiedContent = lines.join(eol);
        } else {
          // Part of line
          modifiedContent = modifiedContent.replace(d.sentence, "").replace(/\s\s+/g, " ");
        }
      } else {
        // Replace exact sentence text
        modifiedContent = modifiedContent.replace(d.sentence, afterText);
      }
    }

    if (unitHadErrors) {
      continue;
    }

    // 4. Validate unit after edits
    // a. No "[VERIFY" remains in it
    if (modifiedContent.includes("[VERIFY")) {
      skippedItems.push({
        subject: subjectSlug,
        unit: unitNumber,
        reason: "Unit still contains '[VERIFY' marker after edits",
      });
      continue;
    }

    // b. Markdown tables still have consistent columns
    if (!validateTables(modifiedContent)) {
      skippedItems.push({
        subject: subjectSlug,
        unit: unitNumber,
        reason: "Markdown tables have inconsistent column counts after edits",
      });
      continue;
    }

    // c. Every math segment still renders with KaTeX (throwOnError true)
    if (!validateMath(modifiedContent)) {
      skippedItems.push({
        subject: subjectSlug,
        unit: unitNumber,
        reason: "A math formula failed KaTeX validation after edits",
      });
      continue;
    }

    // d. Unit is still at least 1,500 characters
    if (modifiedContent.length < 1500) {
      skippedItems.push({
        subject: subjectSlug,
        unit: unitNumber,
        reason: `Unit length fell below 1,500 characters (now ${modifiedContent.length} chars)`,
      });
      continue;
    }

    unitsToUpdate.push({
      id: dbUnit.id,
      subjectSlug,
      unitNumber,
      originalContent: dbUnit.content,
      newContent: modifiedContent,
    });
  }

  // 5. Dry-run output: print before and after of changed sentences
  console.log("================================================================================");
  console.log("                       DECISION TRANSFORM PREVIEWS                              ");
  console.log("================================================================================\n");

  for (const p of processedEntries) {
    console.log(`--- [${p.id}] ${p.subject} (Unit ${p.unit}) — Decision: ${p.decision} ---`);
    console.log(`BEFORE: "${p.before}"`);
    console.log(`AFTER:  "${p.after || "(line deleted)"}"`);
    console.log("");
  }

  if (skippedItems.length > 0) {
    console.log("================================================================================");
    console.log(`                      SKIPPED ENTRIES / UNITS (${skippedItems.length})          `);
    console.log("================================================================================\n");
    for (const s of skippedItems) {
      console.log(`  - [SKIPPED] ${s.id ? `Entry ${s.id}` : `${s.subject} Unit ${s.unit}`}: ${s.reason}`);
    }
    console.log("");
  }

  // 6. If --apply, perform backup and update units
  if (isApply) {
    if (unitsToUpdate.length === 0) {
      console.log("No units to update in database.");
    } else {
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      const backupDir = path.resolve(REPO_ROOT, "content/backups");
      const backupFile = path.join(backupDir, `units-before-verify-${timestamp}.json`);

      console.log(`Preparing backup before apply: "${path.relative(REPO_ROOT, backupFile)}"...`);

      const backupData = unitsToUpdate.map((u) => ({
        subjectSlug: u.subjectSlug,
        unitNumber: u.unitNumber,
        content: u.originalContent,
      }));

      try {
        if (!fs.existsSync(backupDir)) {
          fs.mkdirSync(backupDir, { recursive: true });
        }
        fs.writeFileSync(backupFile, JSON.stringify(backupData, null, 2), "utf-8");

        const checkBackup = fs.readFileSync(backupFile, "utf-8");
        const parsed = JSON.parse(checkBackup);
        if (!Array.isArray(parsed) || parsed.length !== backupData.length) {
          throw new Error("Backup file verification failed: entry count mismatch");
        }
        console.log(`Backup written and verified successfully (${backupData.length} units saved).\n`);
      } catch (err) {
        console.error("FATAL: Failed to write backup file! Refusing to apply changes:", err.message);
        process.exit(1);
      }

      console.log(`Applying updates to ${unitsToUpdate.length} database unit(s)...`);
      let appliedCount = 0;
      for (const u of unitsToUpdate) {
        await prisma.$transaction(async (tx) => {
          await tx.unit.update({
            where: { id: u.id },
            data: { content: u.newContent },
          });
        });
        appliedCount++;
      }
      console.log(`Successfully updated ${appliedCount} unit(s) in the database.`);
    }
  }

  // 7. Write content/verify-apply-report.md
  const reportPath = path.resolve(REPO_ROOT, "content/verify-apply-report.md");
  const reportLines = [];

  reportLines.push("# [VERIFY] Decisions Application Report");
  reportLines.push("");
  reportLines.push(`**Generated:** ${new Date().toISOString()}`);
  reportLines.push(`**Execution Mode:** ${isApply ? "APPLY (Changes Persisted)" : "DRY-RUN (Simulated)"}`);
  reportLines.push("");
  reportLines.push("## Summary");
  reportLines.push("");
  reportLines.push(`- **Total Decisions Evaluated:** ${decisions.length}`);
  reportLines.push(`- **Decisions Processed:** ${processedEntries.length}`);
  reportLines.push(`- **Database Units Updated:** ${isApply ? unitsToUpdate.length : `0 (${unitsToUpdate.length} pending)`}`);
  reportLines.push(`- **Entries/Units Skipped:** ${skippedItems.length}`);
  reportLines.push("");

  reportLines.push("## Action Breakdown");
  reportLines.push("");
  const actionCounts = {
    "remove-marker": processedEntries.filter((p) => p.decision === "remove-marker").length,
    "delete-sentence": processedEntries.filter((p) => p.decision === "delete-sentence").length,
    "replace-sentence": processedEntries.filter((p) => p.decision === "replace-sentence").length,
  };
  reportLines.push(`- \`remove-marker\`: ${actionCounts["remove-marker"]}`);
  reportLines.push(`- \`delete-sentence\`: ${actionCounts["delete-sentence"]}`);
  reportLines.push(`- \`replace-sentence\`: ${actionCounts["replace-sentence"]}`);
  reportLines.push("");

  if (skippedItems.length > 0) {
    reportLines.push("## Skipped Items");
    reportLines.push("");
    reportLines.push("| Identifier | Reason |");
    reportLines.push("| :--- | :--- |");
    for (const s of skippedItems) {
      reportLines.push(`| \`${s.id || `${s.subject}-u${s.unit}`}\` | ${s.reason} |`);
    }
    reportLines.push("");
  }

  fs.writeFileSync(reportPath, reportLines.join("\n"), "utf-8");
  console.log(`\nDetailed apply report written to: "${path.relative(REPO_ROOT, reportPath)}"`);
  console.log("================================================================================\n");

  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error("FATAL ERROR in applyVerifyDecisions:", err);
  await prisma.$disconnect();
  process.exit(1);
});
