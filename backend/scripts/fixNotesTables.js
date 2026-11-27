#!/usr/bin/env node
// backend/scripts/fixNotesTables.js
// Task FX4: Fix Markdown tables that swallow the stray sentence directly following them.
// Options:
//   --dry-run (default)
//   --apply
//   --subject=<slug>
//   --files (also process content/tu/notes/**/*.md)

import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import prisma from "../src/lib/prisma.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");
const FRONTEND_NM = path.resolve(REPO_ROOT, "frontend/node_modules");

// Dynamically load unified, remark-parse, remark-gfm from frontend/node_modules
let unified, remarkParse, remarkGfm;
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
} catch (err) {
  console.error(
    "Failed to load required parser packages (unified, remark-parse, remark-gfm) from frontend/node_modules:",
    err.message
  );
  process.exit(1);
}

const processor = unified().use(remarkParse).use(remarkGfm);

/**
 * Extracts raw text from an mdast node tree.
 */
function stringifyNode(node) {
  if (!node) return "";
  if (typeof node.value === "string") return node.value;
  if (Array.isArray(node.children)) {
    return node.children.map(stringifyNode).join("");
  }
  return "";
}

/**
 * Processes a single unit or file content for table issues.
 *
 * Rule:
 *   Find every table where a row has fewer cells than the header AND the source line
 *   of that row does not start with "|" (after trimming leading spaces). That line is
 *   a stray sentence glued to the table.
 *   Fix: insert one blank line (preserving the line's indentation context) between the
 *   last real table row and that line, so it becomes a normal paragraph.
 *   Never change any other character.
 *   Rows that DO start with "|" but have wrong number of cells -> MANUAL.
 *
 * Validation:
 *   Re-parse repaired text: every table must have consistent rows, and the stray sentence
 *   must be a paragraph.
 *
 * @param {string} rawContent
 * @param {string} unitIdentifier
 * @returns {{
 *   hasChanges: boolean,
 *   newContent: string,
 *   fixes: Array<{ lineNum: number, lineText: string }>,
 *   manualList: Array<{ unit: string, line: number, text: string, reason: string }>,
 *   valid: boolean,
 *   validationError?: string
 * }}
 */
export function processUnitTables(rawContent, unitIdentifier) {
  const content = rawContent || "";
  if (!content.trim()) {
    return {
      hasChanges: false,
      newContent: content,
      fixes: [],
      manualList: [],
      valid: true,
    };
  }

  const eol = content.includes("\r\n") ? "\r\n" : "\n";
  const lines = content.split(/\r?\n/);

  let tree;
  try {
    tree = processor.parse(content);
  } catch (err) {
    return {
      hasChanges: false,
      newContent: content,
      fixes: [],
      manualList: [
        {
          unit: unitIdentifier,
          line: 1,
          text: `Parse failure: ${err.message}`.slice(0, 200),
          reason: "Failed to parse markdown AST",
        },
      ],
      valid: false,
      validationError: err.message,
    };
  }

  const fixes = [];
  const manualList = [];

  function walk(node) {
    if (node.type === "table") {
      const rows = (node.children || []).filter((c) => c.type === "tableRow");
      if (rows.length > 0) {
        const expectedCols = (rows[0].children || []).length;
        for (let rIdx = 0; rIdx < rows.length; rIdx++) {
          const r = rows[rIdx];
          const cellCount = (r.children || []).length;
          if (cellCount !== expectedCols) {
            const lineNum = r.position?.start?.line;
            const lineIdx = typeof lineNum === "number" ? lineNum - 1 : -1;
            const lineText = lineIdx >= 0 && lineIdx < lines.length ? lines[lineIdx] : "";
            const trimmed = lineText.trim();
            const startsWithPipe = trimmed.startsWith("|");

            if (cellCount < expectedCols && !startsWithPipe && lineIdx >= 0) {
              // Stray sentence glued to table row
              fixes.push({
                lineIdx,
                lineNum,
                lineText,
              });
            } else {
              // Rows that DO start with "|" but have wrong number of cells, or other mismatches
              manualList.push({
                unit: unitIdentifier,
                line: lineNum || 1,
                text: lineText.slice(0, 200),
                reason: startsWithPipe
                  ? `Row starts with '|' but has ${cellCount} cell(s) instead of ${expectedCols}`
                  : `Row has ${cellCount} cell(s) instead of ${expectedCols}`,
              });
            }
          }
        }
      }
    }
    if (Array.isArray(node.children)) {
      node.children.forEach(walk);
    }
  }
  walk(tree);

  if (fixes.length === 0) {
    return {
      hasChanges: false,
      newContent: content,
      fixes: [],
      manualList,
      valid: true,
    };
  }

  // Deduplicate and sort fixes descending by lineIdx so insertions do not disturb earlier line indices
  const uniqueFixesMap = new Map();
  for (const f of fixes) {
    if (!uniqueFixesMap.has(f.lineIdx)) {
      uniqueFixesMap.set(f.lineIdx, f);
    }
  }
  const sortedFixes = Array.from(uniqueFixesMap.values()).sort(
    (a, b) => b.lineIdx - a.lineIdx
  );

  // Insert exactly one blank line before each stray sentence line
  const newLines = [...lines];
  for (const f of sortedFixes) {
    newLines.splice(f.lineIdx, 0, "");
  }
  const repairedContent = newLines.join(eol);

  // Validation after the fix:
  // 1. Re-parse the repaired text
  let repairedTree;
  try {
    repairedTree = processor.parse(repairedContent);
  } catch (err) {
    return {
      hasChanges: false,
      newContent: content,
      fixes: [],
      manualList,
      valid: false,
      validationError: `Re-parse error after fix: ${err.message}`,
    };
  }

  // 2. Every table must now have consistent rows
  let inconsistentTables = 0;
  function checkTables(node) {
    if (node.type === "table") {
      const rows = (node.children || []).filter((c) => c.type === "tableRow");
      if (rows.length > 0) {
        const expectedCols = (rows[0].children || []).length;
        if (rows.some((r) => (r.children || []).length !== expectedCols)) {
          inconsistentTables++;
        }
      }
    }
    if (Array.isArray(node.children)) {
      node.children.forEach(checkTables);
    }
  }
  checkTables(repairedTree);

  if (inconsistentTables > 0) {
    return {
      hasChanges: false,
      newContent: content,
      fixes: [],
      manualList,
      valid: false,
      validationError: `Table still has ${inconsistentTables} inconsistent row(s) after inserting blank line.`,
    };
  }

  // 3. The stray sentence must now be a paragraph
  const paragraphs = [];
  function collectParagraphs(node) {
    if (node.type === "paragraph") {
      paragraphs.push(stringifyNode(node).trim());
    }
    if (Array.isArray(node.children)) {
      node.children.forEach(collectParagraphs);
    }
  }
  collectParagraphs(repairedTree);

  for (const f of sortedFixes) {
    const rawSnippet = f.lineText.replace(/[*_#`]/g, "").trim().slice(0, 30);
    const isNowParagraph = paragraphs.some((p) => p.includes(rawSnippet));
    if (!isNowParagraph) {
      return {
        hasChanges: false,
        newContent: content,
        fixes: [],
        manualList,
        valid: false,
        validationError: `Stray line ${f.lineNum} did not resolve into a paragraph node after fix.`,
      };
    }
  }

  // Return original line numbers sorted ascending for reporting
  const reportedFixes = Array.from(uniqueFixesMap.values())
    .map((f) => ({ lineNum: f.lineNum, lineText: f.lineText }))
    .sort((a, b) => a.lineNum - b.lineNum);

  return {
    hasChanges: true,
    newContent: repairedContent,
    fixes: reportedFixes,
    manualList,
    valid: true,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const isApply = args.includes("--apply");
  const isFiles = args.includes("--files");

  let filterSubject = null;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith("--subject=")) {
      filterSubject = arg.split("=")[1].trim();
    } else if (arg === "--subject" && i + 1 < args.length) {
      filterSubject = args[++i].trim();
    }
  }

  console.log("================================================================================");
  console.log("                BBA EASY NOTES: MARKDOWN TABLE REPAIR TOOL (FX4)                ");
  console.log("================================================================================\n");
  console.log(`Mode:            ${isApply ? "APPLY (database and files will be updated)" : "DRY-RUN (read-only)"}`);
  console.log(`Include files:   ${isFiles ? "YES (content/tu/notes/**/*.md will also be processed)" : "NO"}`);
  if (filterSubject) console.log(`Filter subject:  ${filterSubject}`);
  console.log("--------------------------------------------------------------------------------\n");

  // 1. Fetch published units from database
  const whereClause = {
    isPublished: true,
    ...(filterSubject ? { subject: { slug: filterSubject } } : {}),
  };

  const dbUnits = await prisma.unit.findMany({
    where: whereClause,
    select: {
      id: true,
      unitNumber: true,
      content: true,
      subject: { select: { slug: true } },
    },
    orderBy: [{ subject: { slug: "asc" } }, { unitNumber: "asc" }],
  });

  console.log(`Found ${dbUnits.length} published unit(s) in database to evaluate.`);

  const dbUnitsToUpdate = [];
  const dbUnitResults = [];
  const allManualItems = [];
  const skippedUnits = [];

  for (const u of dbUnits) {
    const unitIdent = `${u.subject.slug} unit ${u.unitNumber}`;
    const res = processUnitTables(u.content, unitIdent);

    if (!res.valid) {
      skippedUnits.push({
        type: "DB_UNIT",
        identifier: unitIdent,
        error: res.validationError || "Validation failed",
      });
      continue;
    }

    if (res.hasChanges) {
      dbUnitsToUpdate.push({
        id: u.id,
        subjectSlug: u.subject.slug,
        unitNumber: u.unitNumber,
        originalContent: u.content,
        newContent: res.newContent,
        fixes: res.fixes,
      });

      dbUnitResults.push({
        type: "DB_UNIT",
        identifier: unitIdent,
        subjectSlug: u.subject.slug,
        unitNumber: u.unitNumber,
        fixes: res.fixes,
      });
    }

    if (res.manualList.length > 0) {
      allManualItems.push(...res.manualList);
    }
  }

  // 2. Optionally process markdown files under content/tu/notes/**/*.md
  const fileResults = [];
  const filesToUpdate = [];

  if (isFiles) {
    const baseNotesDir = path.resolve(REPO_ROOT, "content/tu/notes");
    if (fs.existsSync(baseNotesDir)) {
      const subjectDirs = fs
        .readdirSync(baseNotesDir, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort();

      for (const sDir of subjectDirs) {
        if (filterSubject && sDir !== filterSubject) continue;
        const subDirPath = path.join(baseNotesDir, sDir);
        const mdFiles = fs
          .readdirSync(subDirPath)
          .filter((f) => f.endsWith(".md"))
          .sort();

        for (const f of mdFiles) {
          const filePath = path.join(subDirPath, f);
          const rawContent = fs.readFileSync(filePath, "utf-8");
          const fileIdent = `${sDir}/${f}`;

          const res = processUnitTables(rawContent, fileIdent);

          if (!res.valid) {
            skippedUnits.push({
              type: "FILE",
              identifier: fileIdent,
              filePath,
              error: res.validationError || "Validation failed",
            });
            continue;
          }

          if (res.hasChanges) {
            fileResults.push({
              type: "FILE",
              identifier: fileIdent,
              filePath,
              fixes: res.fixes,
            });

            filesToUpdate.push({
              filePath,
              identifier: fileIdent,
              originalContent: rawContent,
              newContent: res.newContent,
              fixes: res.fixes,
            });
          }

          if (res.manualList.length > 0) {
            allManualItems.push(...res.manualList);
          }
        }
      }
    }
  }

  // 3. Print Console Summary
  console.log("\n================================================================================");
  console.log("                           TABLE REPAIR SUMMARY                                 ");
  console.log("================================================================================\n");

  const totalFixedDbUnits = dbUnitResults.length;
  const totalDbLinesFixed = dbUnitResults.reduce((sum, u) => sum + u.fixes.length, 0);
  const totalFixedFiles = fileResults.length;
  const totalFileLinesFixed = fileResults.reduce((sum, f) => sum + f.fixes.length, 0);

  console.log(`Database Units to Fix: ${totalFixedDbUnits} unit(s) (${totalDbLinesFixed} stray line(s) to separate)`);
  if (isFiles) {
    console.log(`Markdown Files to Fix:  ${totalFixedFiles} file(s) (${totalFileLinesFixed} stray line(s) to separate)`);
  }
  console.log(`Manual Review Rows:     ${allManualItems.length} row(s)`);
  console.log(`Skipped / Invalid:      ${skippedUnits.length} unit(s)\n`);

  if (dbUnitResults.length > 0) {
    console.log("Database Units with Table Fixes:");
    for (const r of dbUnitResults) {
      const lineList = r.fixes.map((f) => `line ${f.lineNum}`).join(", ");
      console.log(`  - [DB]   ${r.identifier}: inserted blank line before ${lineList}`);
      for (const f of r.fixes) {
        const preview = f.lineText.trim().slice(0, 100);
        console.log(`           ↳ Line ${f.lineNum}: "${preview}"`);
      }
    }
    console.log("");
  }

  if (isFiles && fileResults.length > 0) {
    console.log("Markdown Files with Table Fixes:");
    for (const r of fileResults) {
      const lineList = r.fixes.map((f) => `line ${f.lineNum}`).join(", ");
      console.log(`  - [FILE] ${r.identifier}: inserted blank line before ${lineList}`);
      for (const f of r.fixes) {
        const preview = f.lineText.trim().slice(0, 100);
        console.log(`           ↳ Line ${f.lineNum}: "${preview}"`);
      }
    }
    console.log("");
  }

  if (allManualItems.length > 0) {
    console.log("Rows Requiring Manual Review (| with mismatched cell count):");
    for (const m of allManualItems) {
      console.log(`  - ${m.unit} (line ${m.line}): ${m.reason}`);
      console.log(`    "${m.text}"`);
    }
    console.log("");
  }

  if (skippedUnits.length > 0) {
    console.log("Skipped Units (Validation Failed):");
    for (const s of skippedUnits) {
      console.log(`  - ${s.identifier}: ${s.error}`);
    }
    console.log("");
  }

  // 4. If --apply, perform backup first and update database & files
  if (isApply) {
    if (dbUnitsToUpdate.length === 0 && filesToUpdate.length === 0) {
      console.log("No database units or markdown files need table repairs.");
    } else {
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      const backupDir = path.resolve(REPO_ROOT, "content/backups");
      const backupFile = path.join(
        backupDir,
        `units-before-table-fix-${timestamp}.json`
      );

      console.log(`Preparing backup before apply: "${path.relative(REPO_ROOT, backupFile)}"...`);

      const backupData = dbUnitsToUpdate.map((u) => ({
        subjectSlug: u.subjectSlug,
        unitNumber: u.unitNumber,
        content: u.originalContent,
      }));

      try {
        if (!fs.existsSync(backupDir)) {
          fs.mkdirSync(backupDir, { recursive: true });
        }
        fs.writeFileSync(backupFile, JSON.stringify(backupData, null, 2), "utf-8");

        // Verify backup file was written successfully
        const checkBackup = fs.readFileSync(backupFile, "utf-8");
        const parsedBackup = JSON.parse(checkBackup);
        if (!Array.isArray(parsedBackup) || parsedBackup.length !== backupData.length) {
          throw new Error("Backup file verification failed: entry count mismatch");
        }
        console.log(`Backup written and verified successfully (${backupData.length} units saved).\n`);
      } catch (err) {
        console.error(
          "FATAL: Failed to write backup file! Refusing to apply changes:",
          err.message
        );
        process.exit(1);
      }

      // Apply DB updates: in a transaction per unit, updating ONLY content
      console.log(`Applying updates to ${dbUnitsToUpdate.length} database unit(s)...`);
      let appliedCount = 0;
      for (const u of dbUnitsToUpdate) {
        await prisma.$transaction(async (tx) => {
          await tx.unit.update({
            where: { id: u.id },
            data: { content: u.newContent },
          });
        });
        appliedCount++;
      }
      console.log(`Successfully updated ${appliedCount} unit(s) in the database.`);

      // If --files, write updated files
      if (isFiles && filesToUpdate.length > 0) {
        console.log(`Writing updates to ${filesToUpdate.length} markdown file(s)...`);
        for (const f of filesToUpdate) {
          fs.writeFileSync(f.filePath, f.newContent, "utf-8");
        }
        console.log(`Successfully updated ${filesToUpdate.length} markdown file(s).`);
      }
    }
  }

  // 5. Generate content/table-fix-report.md
  const reportPath = path.resolve(REPO_ROOT, "content/table-fix-report.md");
  const reportLines = [];

  reportLines.push("# Markdown Table Repair Report");
  reportLines.push("");
  reportLines.push(`**Generated:** ${new Date().toISOString()}`);
  reportLines.push(`**Execution Mode:** ${isApply ? "APPLY (Changes Persisted)" : "DRY-RUN (Simulated)"}`);
  reportLines.push(`**Include Files:** ${isFiles ? "Yes" : "No"}`);
  if (filterSubject) {
    reportLines.push(`**Subject Filter:** \`${filterSubject}\``);
  }
  reportLines.push("");
  reportLines.push("## Summary");
  reportLines.push("");
  reportLines.push(`- **Database Units Evaluated:** ${dbUnits.length}`);
  reportLines.push(`- **Database Units Repaired:** ${totalFixedDbUnits}`);
  reportLines.push(`- **Database Stray Sentence Lines Fixed:** ${totalDbLinesFixed}`);
  if (isFiles) {
    reportLines.push(`- **Markdown Files Repaired:** ${totalFixedFiles}`);
    reportLines.push(`- **Markdown File Lines Fixed:** ${totalFileLinesFixed}`);
  }
  reportLines.push(`- **Rows Requiring Manual Review:** ${allManualItems.length}`);
  reportLines.push(`- **Units Skipped (Failed Validation):** ${skippedUnits.length}`);
  reportLines.push("");

  reportLines.push("## Fixed Units and Lines");
  reportLines.push("");
  if (dbUnitResults.length === 0 && fileResults.length === 0) {
    reportLines.push("No table row inconsistencies found.");
    reportLines.push("");
  } else {
    if (dbUnitResults.length > 0) {
      reportLines.push("### Database Units");
      reportLines.push("");
      reportLines.push("| Subject Slug | Unit Number | Fixed Source Line(s) | Summary |");
      reportLines.push("| :--- | :--- | :--- | :--- |");
      for (const r of dbUnitResults) {
        const lineStr = r.fixes.map((f) => f.lineNum).join(", ");
        reportLines.push(
          `| \`${r.subjectSlug}\` | Unit ${r.unitNumber} | ${lineStr} | Inserted blank line before stray sentence |`
        );
      }
      reportLines.push("");
    }

    if (isFiles && fileResults.length > 0) {
      reportLines.push("### Markdown Files");
      reportLines.push("");
      reportLines.push("| File Path | Fixed Source Line(s) | Summary |");
      reportLines.push("| :--- | :--- | :--- |");
      for (const r of fileResults) {
        const lineStr = r.fixes.map((f) => f.lineNum).join(", ");
        reportLines.push(
          `| \`${r.identifier}\` | ${lineStr} | Inserted blank line before stray sentence |`
        );
      }
      reportLines.push("");
    }
  }

  reportLines.push("## Manual Review List");
  reportLines.push("");
  if (allManualItems.length === 0) {
    reportLines.push("None. No pipe-prefixed rows with invalid column counts were encountered.");
    reportLines.push("");
  } else {
    reportLines.push("| Target Unit | Line | Issue Description | Row Preview |");
    reportLines.push("| :--- | :--- | :--- | :--- |");
    for (const m of allManualItems) {
      const cleanSnippet = m.text.replace(/\|/g, "\\|").trim();
      reportLines.push(
        `| \`${m.unit}\` | ${m.line} | ${m.reason} | \`${cleanSnippet.slice(0, 100)}\` |`
      );
    }
    reportLines.push("");
  }

  if (skippedUnits.length > 0) {
    reportLines.push("## Skipped Units (Validation Failures)");
    reportLines.push("");
    reportLines.push("| Unit Identifier | Reason / Error |");
    reportLines.push("| :--- | :--- |");
    for (const s of skippedUnits) {
      reportLines.push(`| \`${s.identifier}\` | ${s.error} |`);
    }
    reportLines.push("");
  }

  fs.writeFileSync(reportPath, reportLines.join("\n"), "utf-8");
  console.log(`Detailed report written to: "${path.relative(REPO_ROOT, reportPath)}"`);
  console.log("================================================================================\n");

  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error("FATAL ERROR:", err);
  await prisma.$disconnect();
  process.exit(1);
});
