#!/usr/bin/env node
// backend/scripts/showProblems.js
// Prints [VERIFY] markers and inconsistent Markdown tables in PUBLISHED units.
// Task FX2: Read-only inspection tool for human review.

import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import prisma from "../src/lib/prisma.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");
const FRONTEND_NM = path.resolve(REPO_ROOT, "frontend/node_modules");

// Dynamically load unified, remark-parse, remark-gfm from frontend/node_modules
const { unified } = await import("file:///" + path.join(FRONTEND_NM, "unified/index.js").replace(/\\/g, "/"));
const remarkParse = (await import("file:///" + path.join(FRONTEND_NM, "remark-parse/index.js").replace(/\\/g, "/"))).default;
const remarkGfm = (await import("file:///" + path.join(FRONTEND_NM, "remark-gfm/index.js").replace(/\\/g, "/"))).default;

const processor = unified().use(remarkParse).use(remarkGfm);

async function main() {
  const units = await prisma.unit.findMany({
    where: { isPublished: true },
    select: {
      unitNumber: true,
      content: true,
      subject: { select: { slug: true } },
    },
    orderBy: [{ subject: { slug: "asc" } }, { unitNumber: "asc" }],
  });

  const verifyMarkers = [];
  const inconsistentTables = [];

  for (const u of units) {
    if (!u.content) continue;
    const content = u.content;
    const lines = content.split(/\r?\n/);
    const slug = u.subject.slug;
    const unitNum = u.unitNumber;

    // 1. Find every [VERIFY marker
    for (let i = 0; i < lines.length; i++) {
      if (/\[VERIFY/i.test(lines[i])) {
        const lineNum = i + 1;
        const beforeLines = [];
        for (let b = Math.max(0, i - 3); b < i; b++) {
          beforeLines.push({ line: b + 1, text: lines[b].slice(0, 200) });
        }
        const markerLine = { line: lineNum, text: lines[i].slice(0, 200) };
        const afterLines = [];
        for (let a = i + 1; a <= Math.min(lines.length - 1, i + 3); a++) {
          afterLines.push({ line: a + 1, text: lines[a].slice(0, 200) });
        }

        verifyMarkers.push({
          subjectSlug: slug,
          unitNumber: unitNum,
          lineNum,
          beforeLines,
          markerLine,
          afterLines,
        });
      }
    }

    // 2. Find every Markdown table with inconsistent column count using AST
    const tree = processor.parse(content);
    function walk(node) {
      if (node.type === "table") {
        const rows = (node.children || []).filter((c) => c.type === "tableRow");
        if (rows.length > 0) {
          const expectedCols = (rows[0].children || []).length;
          const hasInconsistentRow = rows.some((r) => (r.children || []).length !== expectedCols);

          if (hasInconsistentRow) {
            const startLine = node.position?.start?.line || rows[0].position?.start?.line || 1;
            const endLine = node.position?.end?.line || rows[rows.length - 1].position?.end?.line || lines.length;

            const headerLineNum = rows[0].position?.start?.line || startLine;
            const headerText = lines[headerLineNum - 1] || "";

            // Context: 2 lines before
            const contextBefore = [];
            for (let b = Math.max(0, startLine - 3); b < startLine - 1; b++) {
              contextBefore.push({ line: b + 1, text: lines[b].slice(0, 200) });
            }

            // Context: 2 lines after
            const contextAfter = [];
            for (let a = endLine; a < Math.min(lines.length, endLine + 2); a++) {
              contextAfter.push({ line: a + 1, text: lines[a].slice(0, 200) });
            }

            // Map all lines in the table range with their cell counts
            const rowMap = new Map();
            for (let rIdx = 0; rIdx < rows.length; rIdx++) {
              const r = rows[rIdx];
              const rLine = r.position?.start?.line;
              const cellCount = (r.children || []).length;
              if (rLine) {
                rowMap.set(rLine, {
                  cellCount,
                  isHeader: rIdx === 0,
                  isMismatch: cellCount !== expectedCols,
                });
              }
            }

            const tableLineDetails = [];
            for (let l = startLine; l <= endLine; l++) {
              const rawText = lines[l - 1] || "";
              const meta = rowMap.get(l);
              tableLineDetails.push({
                line: l,
                text: rawText.slice(0, 200),
                meta: meta || null,
              });
            }

            inconsistentTables.push({
              subjectSlug: slug,
              unitNumber: unitNum,
              startLine,
              endLine,
              expectedCols,
              headerRowText: headerText.slice(0, 200),
              contextBefore,
              tableLineDetails,
              contextAfter,
            });
          }
        }
      }
      if (Array.isArray(node.children)) {
        node.children.forEach(walk);
      }
    }
    walk(tree);
  }

  // ---------------------------------------------------------------------------
  // Output formatting
  // ---------------------------------------------------------------------------

  console.log("================================================================================");
  console.log("                           BBA EASY NOTES PROBLEM REPORT                        ");
  console.log("================================================================================\n");

  console.log("================================================================================");
  console.log(`PART 1: [VERIFY] MARKERS IN PUBLISHED UNITS (${verifyMarkers.length} found)`);
  console.log("================================================================================\n");

  if (verifyMarkers.length === 0) {
    console.log("No [VERIFY] markers found in published units.\n");
  } else {
    for (let i = 0; i < verifyMarkers.length; i++) {
      const v = verifyMarkers[i];
      console.log(`--- [VERIFY #${i + 1}] -----------------------------------------------------------`);
      console.log(`Subject:     ${v.subjectSlug}`);
      console.log(`Unit Number: ${v.unitNumber}`);
      console.log(`Line Number: ${v.lineNum}`);
      console.log("Context (3 lines before, line, 3 lines after):");
      for (const b of v.beforeLines) {
        console.log(`  ${String(b.line).padStart(5, " ")} | ${b.text}`);
      }
      console.log(`> ${String(v.markerLine.line).padStart(5, " ")} | ${v.markerLine.text}`);
      for (const a of v.afterLines) {
        console.log(`  ${String(a.line).padStart(5, " ")} | ${a.text}`);
      }
      console.log("");
    }
  }

  console.log("================================================================================");
  console.log(`PART 2: INCONSISTENT MARKDOWN TABLES IN PUBLISHED UNITS (${inconsistentTables.length} found)`);
  console.log("================================================================================\n");

  if (inconsistentTables.length === 0) {
    console.log("No inconsistent Markdown tables found in published units.\n");
  } else {
    for (let i = 0; i < inconsistentTables.length; i++) {
      const t = inconsistentTables[i];
      console.log(`--- [TABLE #${i + 1}] ------------------------------------------------------------`);
      console.log(`Subject:      ${t.subjectSlug}`);
      console.log(`Unit Number:  ${t.unitNumber}`);
      console.log(`Line Range:   Lines ${t.startLine} to ${t.endLine}`);
      console.log(`Header Row:   ${t.headerRowText} (${t.expectedCols} columns expected)`);
      console.log("");

      if (t.contextBefore.length > 0) {
        console.log("Context (2 lines before table):");
        for (const cb of t.contextBefore) {
          console.log(`  ${String(cb.line).padStart(5, " ")} | ${cb.text}`);
        }
      }

      console.log("Table Rows (with marked cell counts):");
      for (const row of t.tableLineDetails) {
        if (row.meta) {
          if (row.meta.isHeader) {
            console.log(`  ${String(row.line).padStart(5, " ")} | [${row.meta.cellCount} cells] [HEADER]     | ${row.text}`);
          } else if (row.meta.isMismatch) {
            console.log(`> ${String(row.line).padStart(5, " ")} | [${row.meta.cellCount} cells] [MISMATCH]   | ${row.text}`);
          } else {
            console.log(`  ${String(row.line).padStart(5, " ")} | [${row.meta.cellCount} cells]            | ${row.text}`);
          }
        } else {
          // Delimiter line or unparsed internal table line
          console.log(`  ${String(row.line).padStart(5, " ")} | [delimiter/separator]    | ${row.text}`);
        }
      }

      if (t.contextAfter.length > 0) {
        console.log("Context (2 lines after table):");
        for (const ca of t.contextAfter) {
          console.log(`  ${String(ca.line).padStart(5, " ")} | ${ca.text}`);
        }
      }
      console.log("");
    }
  }

  console.log("================================================================================");
  console.log("                             END OF PROBLEM REPORT                              ");
  console.log("================================================================================\n");
}

main()
  .catch((err) => {
    console.error("Fatal error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
