#!/usr/bin/env node
// backend/scripts/fixNotesMath.js
// Safe deterministic repair tool for broken math formulas in notes.
// Options:
//   --dry-run (default)
//   --apply
//   --subject=<slug>
//   --files (also process content/tu/notes/**/*.md)
//   --max-snippet=120

import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import prisma from "../src/lib/prisma.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");
const FRONTEND_NM = path.resolve(REPO_ROOT, "frontend/node_modules");

// Dynamically resolve unified, remark-parse, remark-gfm, remark-math, katex from frontend
let unified, remarkParse, remarkGfm, remarkMath, katex;

try {
  const unifiedMod = await import("file:///" + path.join(FRONTEND_NM, "unified/index.js").replace(/\\/g, "/"));
  unified = unifiedMod.unified || unifiedMod.default;

  const rParseMod = await import("file:///" + path.join(FRONTEND_NM, "remark-parse/index.js").replace(/\\/g, "/"));
  remarkParse = rParseMod.default || rParseMod;

  const rGfmMod = await import("file:///" + path.join(FRONTEND_NM, "remark-gfm/index.js").replace(/\\/g, "/"));
  remarkGfm = rGfmMod.default || rGfmMod;

  const rMathMod = await import("file:///" + path.join(FRONTEND_NM, "remark-math/index.js").replace(/\\/g, "/"));
  remarkMath = rMathMod.default || rMathMod;

  const katexMod = await import("file:///" + path.join(FRONTEND_NM, "katex/dist/katex.mjs").replace(/\\/g, "/"));
  katex = katexMod.default || katexMod;
} catch (err) {
  console.error("Failed to load required parser/katex packages from frontend/node_modules:", err.message);
  process.exit(1);
}

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkMath);

// Allowed math environments where unescaped & is permitted as alignment separator
export const ALLOWED_ENVS = new Set([
  "aligned",
  "align",
  "align*",
  "array",
  "matrix",
  "pmatrix",
  "bmatrix",
  "vmatrix",
  "cases",
  "gathered",
  "split",
  "eqnarray",
  "smallmatrix",
]);

// Text macros where & must be escaped as \&
export const TEXT_MACROS = new Set([
  "text",
  "textbf",
  "textit",
  "textrm",
  "mathrm",
  "mbox",
  "operatorname",
]);

/**
 * Deterministically detects and repairs corruptions inside a single math segment.
 * Returns { repaired, repCounts, reports }
 */
export function repairMathSegment(rawMath) {
  let math = rawMath;
  const repCounts = {
    u000c: 0,
    u0008: 0,
    u000b: 0,
    u0007: 0,
    tab: 0,
    cr: 0,
    ampersand: 0,
  };
  const reports = [];

  // 2a. U+000C -> \f, U+0008 -> \b, U+000B -> \v, U+0007 -> \a
  math = math.replace(/\u000C/g, () => {
    repCounts.u000c++;
    return "\\f";
  });
  math = math.replace(/\u0008/g, () => {
    repCounts.u0008++;
    return "\\b";
  });
  math = math.replace(/\u000B/g, () => {
    repCounts.u000b++;
    return "\\v";
  });
  math = math.replace(/\u0007/g, () => {
    repCounts.u0007++;
    return "\\a";
  });

  // 2b. TAB (U+0009) -> \t ONLY when previous char is not a letter and following characters start one of:
  // ext, extbf, extit, extrm, imes, heta, au, an, ilde, riangle, herefore, op, or "o" not followed by a letter.
  // Any other TAB inside math is reported, not changed.
  let resTab = "";
  for (let idx = 0; idx < math.length; idx++) {
    if (math[idx] === "\t") {
      const prev = idx > 0 ? math[idx - 1] : "";
      const isPrevLetter = /[a-zA-Z]/.test(prev);
      const following = math.slice(idx + 1);
      const isWord = /^(?:extbf|extit|extrm|ext|imes|heta|au|an|ilde|riangle|herefore|op|o(?![a-zA-Z]))/.test(following);
      if (!isPrevLetter && isWord) {
        resTab += "\\t";
        repCounts.tab++;
      } else {
        resTab += "\t";
        reports.push({
          type: "UNHANDLED_TAB",
          reason: "TAB inside math not matching escape candidate pattern",
          snippet: math.slice(Math.max(0, idx - 15), Math.min(math.length, idx + 25)),
        });
      }
    } else {
      resTab += math[idx];
    }
  }
  math = resTab;

  // 2c. CR (U+000D) not followed by LF -> \r ONLY when followed by:
  // ho, ight, ightarrow, angle, floor, ceil, m{. Otherwise report.
  let resCr = "";
  for (let idx = 0; idx < math.length; idx++) {
    if (math[idx] === "\r" && math[idx + 1] !== "\n") {
      const following = math.slice(idx + 1);
      const isWord = /^(?:ho|ightarrow|ight|angle|floor|ceil|m\{)/.test(following);
      if (isWord) {
        resCr += "\\r";
        repCounts.cr++;
      } else {
        resCr += "\r";
        reports.push({
          type: "UNHANDLED_CR",
          reason: "CR (not followed by LF) inside math not matching escape candidate pattern",
          snippet: math.slice(Math.max(0, idx - 15), Math.min(math.length, idx + 25)),
        });
      }
    } else {
      resCr += math[idx];
    }
  }
  math = resCr;

  // 2d. LF followed by eq, abla, eg, ewline, otin, or ot inside math
  for (let idx = 0; idx < math.length; idx++) {
    if (math[idx] === "\n") {
      const following = math.slice(idx + 1);
      const match = following.match(/^(?:eq|abla|eg|ewline|otin|ot(?![a-zA-Z]))/);
      if (match) {
        reports.push({
          type: "SUSPECT_LF",
          reason: `LF followed by "${match[0]}" inside math (possible corrupted \\${match[0]})`,
          snippet: math.slice(Math.max(0, idx - 15), Math.min(math.length, idx + 25)),
        });
      }
    }
  }

  // 2e. Ampersands: An "&" inside text macros or outside allowed array-like environments -> \&
  let resAmp = "";
  let i = 0;
  const envStack = [];
  const textMacroDepths = [];
  let braceDepth = 0;

  while (i < math.length) {
    // Escaped double backslash \\ (e.g. table row break)
    if (math[i] === "\\" && math[i + 1] === "\\") {
      resAmp += "\\\\";
      i += 2;
      continue;
    }
    // Already escaped ampersand \&
    if (math[i] === "\\" && math[i + 1] === "&") {
      resAmp += "\\&";
      i += 2;
      continue;
    }

    // \begin{env}
    const beginMatch = math.slice(i).match(/^\\begin\{([a-zA-Z*]+)\}/);
    if (beginMatch) {
      envStack.push(beginMatch[1]);
      resAmp += beginMatch[0];
      i += beginMatch[0].length;
      continue;
    }

    // \end{env}
    const endMatch = math.slice(i).match(/^\\end\{([a-zA-Z*]+)\}/);
    if (endMatch) {
      if (envStack.length > 0 && envStack[envStack.length - 1] === endMatch[1]) {
        envStack.pop();
      }
      resAmp += endMatch[0];
      i += endMatch[0].length;
      continue;
    }

    // Text macros like \text{...}, \textbf{...}, \mathrm{...}
    const macroMatch = math.slice(i).match(/^\\([a-zA-Z]+)\s*\{/);
    if (macroMatch && TEXT_MACROS.has(macroMatch[1])) {
      braceDepth++;
      textMacroDepths.push(braceDepth);
      resAmp += macroMatch[0];
      i += macroMatch[0].length;
      continue;
    }

    if (math[i] === "{") {
      braceDepth++;
      resAmp += "{";
      i++;
      continue;
    }

    if (math[i] === "}") {
      if (textMacroDepths.length > 0 && textMacroDepths[textMacroDepths.length - 1] === braceDepth) {
        textMacroDepths.pop();
      }
      braceDepth = Math.max(0, braceDepth - 1);
      resAmp += "}";
      i++;
      continue;
    }

    if (math[i] === "&") {
      const isInsideText = textMacroDepths.length > 0;
      const currentEnv = envStack.length > 0 ? envStack[envStack.length - 1] : null;
      const isInsideAllowedEnv = currentEnv && ALLOWED_ENVS.has(currentEnv);

      if (isInsideText || !isInsideAllowedEnv) {
        resAmp += "\\&";
        repCounts.ampersand++;
      } else {
        resAmp += "&";
      }
      i++;
      continue;
    }

    resAmp += math[i];
    i++;
  }
  math = resAmp;

  return { repaired: math, repCounts, reports };
}

/**
 * Finds control characters U+0000..U+001F other than \n, \r, \t anywhere in the unit text.
 */
export function findControlCharsInContent(content) {
  const reports = [];
  const forbiddenRegex = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
  let match;
  while ((match = forbiddenRegex.exec(content)) !== null) {
    const code = match[0].charCodeAt(0);
    const hex = "U+" + code.toString(16).toUpperCase().padStart(4, "0");
    const line = content.slice(0, match.index).split(/\r?\n/).length;
    reports.push({
      type: "CONTROL_CHAR",
      reason: `Forbidden control character ${hex} found in text`,
      line,
      snippet: hex,
    });
  }
  return reports;
}

/**
 * Processes a single unit/file content:
 * parses math nodes, applies deterministic repairs, validates each with KaTeX,
 * falls back to original for still-failing segments, and collects reports & manual list.
 */
export function processUnitContent(rawContent, unitIdentifier, maxSnippet = 120) {
  const content = rawContent || "";
  const tree = processor.parse(content);

  const mathNodes = [];
  function walk(node) {
    if (node.type === "inlineMath" || node.type === "math") {
      mathNodes.push(node);
    }
    if (Array.isArray(node.children)) {
      node.children.forEach(walk);
    }
  }
  walk(tree);

  const unitFixCounts = {
    u000c: 0,
    u0008: 0,
    u000b: 0,
    u0007: 0,
    tab: 0,
    cr: 0,
    ampersand: 0,
  };

  const manualList = [];
  const reportOnlyList = [];

  // Check whole-unit control characters (2d)
  const ctrlReports = findControlCharsInContent(content);
  for (const c of ctrlReports) {
    reportOnlyList.push({
      unit: unitIdentifier,
      line: c.line,
      type: c.type,
      reason: c.reason,
      snippet: c.snippet,
    });
  }

  // Pre-calculate line start offsets for context lookups
  const lines = content.split(/\r?\n/);

  let failingBefore = 0;
  let failingAfter = 0;

  // We will build the new content by applying replacements in descending offset order
  const replacements = [];

  for (const m of mathNodes) {
    const isBlock = m.type === "math";
    const startLine = m.position?.start?.line || 1;
    const rawSnippet = content.slice(m.position.start.offset, m.position.end.offset);

    // Context line (the line containing the start of the formula or previous line)
    const contextLine = lines[Math.max(0, startLine - 1)] || "";

    // Test before repair
    let beforeErr = null;
    try {
      katex.renderToString(m.value, {
        displayMode: isBlock,
        throwOnError: true,
        strict: "warn",
        trust: false,
      });
    } catch (e) {
      beforeErr = e.message;
      failingBefore++;
    }

    const { repaired, repCounts, reports } = repairMathSegment(m.value);

    // Record any report-only findings
    for (const r of reports) {
      reportOnlyList.push({
        unit: unitIdentifier,
        line: startLine,
        type: r.type,
        reason: r.reason,
        snippet: r.snippet.slice(0, maxSnippet),
      });
    }

    const hadFix = Object.values(repCounts).some((v) => v > 0);

    let afterErr = null;
    if (hadFix) {
      try {
        katex.renderToString(repaired, {
          displayMode: isBlock,
          throwOnError: true,
          strict: "warn",
          trust: false,
        });
      } catch (e) {
        afterErr = e.message;
      }
    } else {
      afterErr = beforeErr;
    }

    if (afterErr) {
      failingAfter++;
      // Still failing: stays unchanged and goes to MANUAL
      manualList.push({
        unit: unitIdentifier,
        line: startLine,
        error: afterErr,
        snippet: m.value.slice(0, maxSnippet).replace(/\r?\n/g, " "),
        context: contextLine.slice(0, maxSnippet).replace(/\r?\n/g, " "),
      });
    } else if (hadFix) {
      // Repaired segment renders successfully!
      // Find where m.value begins inside rawSnippet to preserve $$ / $ delimiters and surrounding whitespace
      const innerStart = rawSnippet.indexOf(m.value);
      if (innerStart !== -1) {
        const leading = rawSnippet.slice(0, innerStart);
        const trailing = rawSnippet.slice(innerStart + m.value.length);
        const newRaw = leading + repaired + trailing;

        replacements.push({
          startOffset: m.position.start.offset,
          endOffset: m.position.end.offset,
          newText: newRaw,
        });

        for (const [k, v] of Object.entries(repCounts)) {
          unitFixCounts[k] += v;
        }
      }
    }
  }

  // Sort replacements descending by startOffset so earlier offsets remain invariant
  replacements.sort((a, b) => b.startOffset - a.startOffset);

  let newContent = content;
  for (const rep of replacements) {
    newContent =
      newContent.slice(0, rep.startOffset) +
      rep.newText +
      newContent.slice(rep.endOffset);
  }

  const totalRepairs = Object.values(unitFixCounts).reduce((a, b) => a + b, 0);

  return {
    hasChanges: totalRepairs > 0 && newContent !== content,
    newContent,
    unitFixCounts,
    totalRepairs,
    failingBefore,
    failingAfter,
    manualList,
    reportOnlyList,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const isApply = args.includes("--apply");
  const isFiles = args.includes("--files");

  let filterSubject = null;
  let maxSnippet = 120;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith("--subject=")) {
      filterSubject = arg.split("=")[1].trim();
    } else if (arg === "--subject" && i + 1 < args.length) {
      filterSubject = args[++i].trim();
    } else if (arg.startsWith("--max-snippet=")) {
      maxSnippet = parseInt(arg.split("=")[1], 10) || 120;
    } else if (arg === "--max-snippet" && i + 1 < args.length) {
      maxSnippet = parseInt(args[++i], 10) || 120;
    }
  }

  console.log("=== BBA Easy Notes: Math Formula Repair Tool ===");
  console.log(`Mode:            ${isApply ? "APPLY (database and files will be updated)" : "DRY-RUN (read-only)"}`);
  console.log(`Include files:   ${isFiles ? "YES (content/tu/notes/**/*.md will also be processed)" : "NO"}`);
  if (filterSubject) console.log(`Filter subject:  ${filterSubject}`);
  console.log(`Max snippet:     ${maxSnippet} characters`);
  console.log("--------------------------------------------------\n");

  // 1. Fetch units from database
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

  const unitResults = [];
  const globalFixTotals = {
    u000c: 0,
    u0008: 0,
    u000b: 0,
    u0007: 0,
    tab: 0,
    cr: 0,
    ampersand: 0,
  };

  let globalFailingBefore = 0;
  let globalFailingAfter = 0;
  const allManualItems = [];
  const allReportOnlyItems = [];

  const dbUnitsToUpdate = [];

  for (const u of dbUnits) {
    const unitIdent = `${u.subject.slug} unit ${u.unitNumber}`;
    const result = processUnitContent(u.content, unitIdent, maxSnippet);

    globalFailingBefore += result.failingBefore;
    globalFailingAfter += result.failingAfter;

    if (result.hasChanges) {
      for (const [k, v] of Object.entries(result.unitFixCounts)) {
        globalFixTotals[k] += v;
      }
      unitResults.push({
        type: "DB_UNIT",
        identifier: unitIdent,
        subjectSlug: u.subject.slug,
        unitNumber: u.unitNumber,
        unitFixCounts: result.unitFixCounts,
        totalRepairs: result.totalRepairs,
      });

      dbUnitsToUpdate.push({
        id: u.id,
        subjectSlug: u.subject.slug,
        unitNumber: u.unitNumber,
        originalContent: u.content,
        newContent: result.newContent,
      });
    }

    allManualItems.push(...result.manualList);
    allReportOnlyItems.push(...result.reportOnlyList);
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
        .map((d) => d.name);

      for (const sDir of subjectDirs) {
        if (filterSubject && sDir !== filterSubject) continue;
        const subDirPath = path.join(baseNotesDir, sDir);
        const files = fs.readdirSync(subDirPath).filter((f) => f.endsWith(".md"));

        for (const f of files) {
          const filePath = path.join(subDirPath, f);
          const rawContent = fs.readFileSync(filePath, "utf-8");
          const fileIdent = `${sDir}/${f}`;

          const result = processUnitContent(rawContent, fileIdent, maxSnippet);

          if (result.hasChanges) {
            fileResults.push({
              type: "FILE",
              identifier: fileIdent,
              filePath,
              unitFixCounts: result.unitFixCounts,
              totalRepairs: result.totalRepairs,
            });

            filesToUpdate.push({
              filePath,
              identifier: fileIdent,
              originalContent: rawContent,
              newContent: result.newContent,
            });
          }
        }
      }
    }
  }

  // 3. If --apply, perform backup first and update database & files
  if (isApply) {
    if (dbUnitsToUpdate.length === 0 && filesToUpdate.length === 0) {
      console.log("No units or files need updates.");
    } else {
      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      const backupDir = path.resolve(REPO_ROOT, "content/backups");
      const backupFile = path.join(backupDir, `units-before-math-fix-${timestamp}.json`);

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
        console.error("FATAL: Failed to write backup file! Refusing to apply changes:", err.message);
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

  // 4. Generate content/math-fix-report.md
  const reportPath = path.resolve(REPO_ROOT, "content/math-fix-report.md");
  const reportLines = [];

  reportLines.push("# Notes Math Repair Report");
  reportLines.push("");
  reportLines.push(`- **Date:** ${new Date().toISOString()}`);
  reportLines.push(`- **Execution Mode:** ${isApply ? "APPLY" : "DRY RUN"}`);
  reportLines.push(`- **Units Evaluated:** ${dbUnits.length}`);
  reportLines.push(`- **Units With Repairs:** ${dbUnitsToUpdate.length}`);
  if (isFiles) {
    reportLines.push(`- **Files With Repairs:** ${filesToUpdate.length}`);
  }
  reportLines.push(`- **Math Segments Failing KaTeX Before:** ${globalFailingBefore}`);
  reportLines.push(`- **Math Segments Failing KaTeX After:** ${globalFailingAfter}`);
  reportLines.push("");

  reportLines.push("## Summary of Applied Repairs");
  reportLines.push("");
  reportLines.push("| Repair Type | Description | Count |");
  reportLines.push("| :--- | :--- | :--- |");
  reportLines.push(`| U+000C | Form feed restored to \\\\f (\\\\frac, \\\\forall, etc.) | ${globalFixTotals.u000c} |`);
  reportLines.push(`| U+0008 | Backspace restored to \\\\b (\\\\beta, \\\\begin, \\\\bar, etc.) | ${globalFixTotals.u0008} |`);
  reportLines.push(`| U+000B | Vertical tab restored to \\\\v (\\\\vec, etc.) | ${globalFixTotals.u000b} |`);
  reportLines.push(`| U+0007 | Bell character restored to \\\\a (\\\\alpha, \\\\approx, etc.) | ${globalFixTotals.u0007} |`);
  reportLines.push(`| TAB | Tab restored to \\\\t (\\\\text, \\\\times, \\\\theta, etc.) | ${globalFixTotals.tab} |`);
  reportLines.push(`| CR | Carriage return restored to \\\\r (\\\\rho, \\\\right, etc.) | ${globalFixTotals.cr} |`);
  reportLines.push(`| & | Unescaped ampersand escaped to \\\\& (in text or outside arrays) | ${globalFixTotals.ampersand} |`);
  const totalRepairsSum = Object.values(globalFixTotals).reduce((a, b) => a + b, 0);
  reportLines.push(`| **Total Repairs** | **Deterministic replacements performed** | **${totalRepairsSum}** |`);
  reportLines.push("");

  reportLines.push("## Per-Unit Repair Breakdown");
  reportLines.push("");
  if (unitResults.length === 0) {
    reportLines.push("No units required repairs.");
  } else {
    reportLines.push("| Unit | U+000C | U+0008 | U+000B | U+0007 | TAB | CR | & | Total Repairs |");
    reportLines.push("| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |");
    for (const r of unitResults) {
      const c = r.unitFixCounts;
      reportLines.push(
        `| ${r.identifier} | ${c.u000c} | ${c.u0008} | ${c.u000b} | ${c.u0007} | ${c.tab} | ${c.cr} | ${c.ampersand} | ${r.totalRepairs} |`
      );
    }
  }
  reportLines.push("");

  if (isFiles && fileResults.length > 0) {
    reportLines.push("## Per-File Repair Breakdown");
    reportLines.push("");
    reportLines.push("| File | U+000C | U+0008 | U+000B | U+0007 | TAB | CR | & | Total Repairs |");
    reportLines.push("| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |");
    for (const r of fileResults) {
      const c = r.unitFixCounts;
      reportLines.push(
        `| ${r.identifier} | ${c.u000c} | ${c.u0008} | ${c.u000b} | ${c.u0007} | ${c.tab} | ${c.cr} | ${c.ampersand} | ${r.totalRepairs} |`
      );
    }
    reportLines.push("");
  }

  reportLines.push(`## REPORT-ONLY List (${allReportOnlyItems.length} findings)`);
  reportLines.push("");
  if (allReportOnlyItems.length === 0) {
    reportLines.push("None found. No unhandled control characters or suspicious line-starts detected.");
  } else {
    reportLines.push("| Unit | Line | Finding | Reason | Snippet |");
    reportLines.push("| :--- | :---: | :--- | :--- | :--- |");
    for (const item of allReportOnlyItems) {
      const cleanSnippet = (item.snippet || "").replace(/[`|]/g, "\\$0");
      reportLines.push(`| ${item.unit} | ${item.line} | ${item.type} | ${item.reason} | \`${cleanSnippet}\` |`);
    }
  }
  reportLines.push("");

  reportLines.push(`## MANUAL List (${allManualItems.length} formulas requiring human review)`);
  reportLines.push("");
  if (allManualItems.length === 0) {
    reportLines.push("None! All math formulas render cleanly with KaTeX.");
  } else {
    reportLines.push("| Unit | Line | Error | Offending Snippet | Context |");
    reportLines.push("| :--- | :---: | :--- | :--- | :--- |");
    for (const item of allManualItems) {
      const cleanSnippet = (item.snippet || "").replace(/[`|]/g, "\\$0");
      const cleanContext = (item.context || "").replace(/[`|]/g, "\\$0");
      const cleanErr = (item.error || "").replace(/[`|]/g, "\\$0");
      reportLines.push(
        `| ${item.unit} | ${item.line} | ${cleanErr} | \`${cleanSnippet}\` | \`${cleanContext}\` |`
      );
    }
  }
  reportLines.push("");

  fs.writeFileSync(reportPath, reportLines.join("\n"), "utf-8");
  console.log(`\nReport written to: "${path.relative(REPO_ROOT, reportPath)}"`);

  // 5. Print Summary to stdout
  console.log("\n=================== EXECUTION SUMMARY ===================");
  console.log(`Execution Mode:                             ${isApply ? "APPLY" : "DRY RUN"}`);
  console.log(`Units evaluated in DB:                      ${dbUnits.length}`);
  console.log(`Units with repairs:                         ${dbUnitsToUpdate.length}`);
  if (isFiles) {
    console.log(`Files with repairs:                         ${filesToUpdate.length}`);
  }
  console.log(`Math segments failing KaTeX before repair:  ${globalFailingBefore}`);
  console.log(`Math segments failing KaTeX after repair:   ${globalFailingAfter}`);
  console.log(`Deterministic repairs performed:            ${totalRepairsSum}`);
  console.log(`  - U+000C (form feed -> \\f):                ${globalFixTotals.u000c}`);
  console.log(`  - U+0008 (backspace -> \\b):                ${globalFixTotals.u0008}`);
  console.log(`  - U+000B (vertical tab -> \\v):             ${globalFixTotals.u000b}`);
  console.log(`  - U+0007 (bell -> \\a):                     ${globalFixTotals.u0007}`);
  console.log(`  - TAB (tab -> \\t):                         ${globalFixTotals.tab}`);
  console.log(`  - CR (carriage return -> \\r):              ${globalFixTotals.cr}`);
  console.log(`  - & (unescaped ampersand -> \\&):           ${globalFixTotals.ampersand}`);
  console.log(`REPORT-ONLY findings:                       ${allReportOnlyItems.length}`);
  console.log(`MANUAL review items (still failing):        ${allManualItems.length}`);
  console.log("=========================================================\n");

  if (allManualItems.length > 0) {
    console.log(`First ${Math.min(10, allManualItems.length)} MANUAL review item(s):`);
    for (let idx = 0; idx < Math.min(10, allManualItems.length); idx++) {
      const m = allManualItems[idx];
      console.log(`  ${idx + 1}. [${m.unit}] line ${m.line}: ${m.error}`);
      console.log(`     Snippet: ${m.snippet}`);
      if (m.context) console.log(`     Context: ${m.context}`);
    }
    if (allManualItems.length > 10) {
      console.log(`     ... and ${allManualItems.length - 10} more in ${path.relative(REPO_ROOT, reportPath)}.`);
    }
  }
}

// Only invoke CLI runner when executed directly
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main()
    .catch((err) => {
      console.error("Fatal error:", err);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
