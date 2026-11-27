// backend/scripts/checkNotes.js
// Automated validator for TU BBA study notes files supporting Full and Legacy profiles.
// Usage: node backend/scripts/checkNotes.js [--profile=full|legacy] [--subject=<slug>] [--semester=N]

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");

// Try loading sharp for SVG raster verification
let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch (e1) {
  try {
    const sharpPath = path.resolve(REPO_ROOT, "frontend/node_modules/sharp");
    if (fs.existsSync(sharpPath)) {
      sharp = (await import(sharpPath)).default;
    }
  } catch (e2) {
    sharp = null;
  }
}

// Load unified, remark, and KaTeX for math integrity verification
const FRONTEND_NM = path.resolve(REPO_ROOT, "frontend/node_modules");
let unified = null;
let remarkParse = null;
let remarkGfm = null;
let remarkMath = null;
let katex = null;
let mathProcessor = null;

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

  if (unified && remarkParse && remarkGfm && remarkMath) {
    mathProcessor = unified().use(remarkParse).use(remarkGfm).use(remarkMath);
  }
} catch (err) {
  // If packages not found, parser remains null
}

const ALLOWED_MATH_ENVS = new Set([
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

const TEXT_MACROS = new Set([
  "text",
  "textbf",
  "textit",
  "textrm",
  "mathrm",
  "mbox",
  "operatorname",
]);

export function extractTopicsFromBlurb(blurb) {
  if (!blurb || typeof blurb !== "string") return [];
  let text = blurb.trim().replace(/\.$/, "");
  text = text.replace(/^(?:covers|examines|introduces|explores)\s+/i, "");
  const rawParts = text.split(/,\s*(?:and\s+)?|\s+and\s+/i);
  return rawParts.map((p) => p.trim()).filter((p) => p.length > 0);
}

export function normalizeText(s) {
  return (s || "")
    .trim()
    .toLowerCase()
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ");
}

/**
 * Strips fenced code blocks (``` ... ``` or ~~~ ... ~~~) from markdown content.
 */
export function stripCodeBlocks(markdown) {
  return markdown
    .replace(/^```[\s\S]*?^```/gm, "")
    .replace(/^~~~[\s\S]*?^~~~/gm, "")
    .replace(/`[^`\n]+`/g, "");
}

/**
 * Counts structured markdown tables outside code blocks.
 */
export function countTables(codeStripped) {
  const tableLines = codeStripped.split(/\r?\n/);
  let tableCount = 0;
  let inTable = false;
  let hasDelimiter = false;

  for (let i = 0; i < tableLines.length; i++) {
    const line = tableLines[i].trim();
    if (line.startsWith("|") && line.endsWith("|")) {
      inTable = true;
      if (/^\|(?:\s*:?-+:?\s*\|)+$/.test(line)) {
        hasDelimiter = true;
      }
    } else {
      if (inTable) {
        if (hasDelimiter) tableCount++;
        inTable = false;
        hasDelimiter = false;
      }
    }
  }
  if (inTable && hasDelimiter) {
    tableCount++;
  }
  return tableCount;
}

/**
 * Validates a single unit notes file and its map file against Full or Legacy profile.
 * Returns { valid: boolean, errors: string[], warnings: string[], stats: object }
 */
export async function validateUnitNotes({
  notesFilePath,
  subjectSlug,
  unitNumber,
  outlineTopics = [],
  profile = "full", // "full" or "legacy"
  subjectMeta = null,
  sharpInstance = sharp,
}) {
  const errors = [];
  const warnings = [];

  const unitDir = path.dirname(notesFilePath);
  const baseName = path.basename(notesFilePath, ".md");
  const mapFilePath = path.join(unitDir, `${baseName}.map.json`);
  const unitPad = String(unitNumber).padStart(2, "0");

  let content = "";
  try {
    content = fs.readFileSync(notesFilePath, "utf-8");
  } catch (err) {
    return {
      valid: false,
      errors: [`Could not read notes file "${notesFilePath}": ${err.message}`],
      warnings: [],
      stats: {},
    };
  }

  // 1. Map file validation
  let mapData = null;
  if (!fs.existsSync(mapFilePath)) {
    errors.push(`Missing required map file: "${path.basename(mapFilePath)}"`);
  } else {
    try {
      const rawMap = fs.readFileSync(mapFilePath, "utf-8");
      mapData = JSON.parse(rawMap);
      if (!mapData || typeof mapData !== "object" || !Array.isArray(mapData.topics)) {
        errors.push(
          `Map file "${path.basename(mapFilePath)}" must have shape { "topics": [{ "topic": "...", "heading": "..." }] }`
        );
      } else {
        for (let i = 0; i < mapData.topics.length; i++) {
          const item = mapData.topics[i];
          if (!item || typeof item.topic !== "string" || !item.topic.trim()) {
            errors.push(`Map entry ${i} missing valid "topic" string`);
          }
          if (!item || typeof item.heading !== "string" || !item.heading.trim()) {
            errors.push(`Map entry ${i} missing valid "heading" string`);
          }
        }
      }
    } catch (err) {
      errors.push(`Failed to parse map file "${path.basename(mapFilePath)}": ${err.message}`);
    }
  }

  // 2. Parse Markdown headings (excluding code blocks)
  const codeStripped = stripCodeBlocks(content);
  const headingLines = [];
  const lines = codeStripped.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^(#{1,6})\s+(.*)$/);
    if (match) {
      headingLines.push({
        level: match[1].length,
        text: match[2].trim(),
        line: i + 1,
      });
    }
  }

  // Check for forbidden Level 1 heading
  const level1 = headingLines.find((h) => h.level === 1);
  if (level1) {
    errors.push(
      `Level 1 heading found ("# ${level1.text}" on line ${level1.line}). Notes must not contain H1 headings as the reader UI displays the unit title.`
    );
  }

  const h2h3Headings = headingLines.filter((h) => h.level === 2 || h.level === 3);
  const mappedTopics = Array.isArray(mapData?.topics) ? mapData.topics : [];

  // Check for duplicate topics in map
  const seenMapTopics = new Set();
  for (const item of mappedTopics) {
    const tNorm = normalizeText(item.topic);
    if (seenMapTopics.has(tNorm)) {
      errors.push(`Duplicate topic declared in map file: "${item.topic}"`);
    }
    seenMapTopics.add(tNorm);
  }

  // Check that every outline topic appears in map
  for (const expTopic of outlineTopics) {
    const expNorm = normalizeText(expTopic);
    if (!seenMapTopics.has(expNorm)) {
      errors.push(`Missing topic from syllabus outline in map file: "${expTopic}"`);
    }
  }

  // Check that every mapped heading exists in markdown as H2 or H3
  const markdownHeadingNorms = new Set(h2h3Headings.map((h) => normalizeText(h.text)));
  const mappedHeadingNorms = new Set();

  for (const item of mappedTopics) {
    const hNorm = normalizeText(item.heading);
    mappedHeadingNorms.add(hNorm);
    if (!markdownHeadingNorms.has(hNorm)) {
      errors.push(
        `Mapped heading "${item.heading}" (for topic "${item.topic}") was not found as a level 2 or 3 heading in the markdown file.`
      );
    }
  }

  // Check for unmapped headings in markdown
  const legacyReservedHeadings = new Set([
    "unit overview",
    "key terms",
    "quick revision",
    "answer-writing outlines",
    "practice questions",
  ]);

  const fullReservedHeadings = new Set([
    "unit overview",
    "key terms",
    "beyond the syllabus",
    "quick revision box",
    "exam-style questions",
    "short questions",
    "5-mark questions",
    "10-mark questions",
    "model answers",
    "common mistakes to avoid",
  ]);

  const activeReservedHeadings = profile === "full" ? fullReservedHeadings : legacyReservedHeadings;

  for (const h of h2h3Headings) {
    const hNorm = normalizeText(h.text);
    if (!activeReservedHeadings.has(hNorm) && !mappedHeadingNorms.has(hNorm)) {
      errors.push(
        `Unmapped heading in markdown: "${h.text}" (line ${h.line}). Every topic heading must be declared in the map file.`
      );
    }
  }

  // 3. Mandatory structural sections
  if (profile === "full") {
    const fullRequiredSections = [
      { name: "Unit overview", match: "unit overview", level: 2 },
      { name: "Key terms", match: "key terms", level: 2 },
      { name: "Beyond the Syllabus", match: "beyond the syllabus", level: 2 },
      { name: "Quick Revision Box", match: "quick revision box", level: 2 },
      { name: "Exam-Style Questions", match: "exam-style questions", level: 2 },
      { name: "Short questions", match: "short questions", level: 3 },
      { name: "5-mark questions", match: "5-mark questions", level: 3 },
      { name: "10-mark questions", match: "10-mark questions", level: 3 },
      { name: "Model Answers", match: "model answers", level: 2 },
      { name: "Common Mistakes to Avoid", match: "common mistakes to avoid", level: 2 },
    ];

    for (const req of fullRequiredSections) {
      const found = headingLines.some(
        (h) => h.level === req.level && normalizeText(h.text) === req.match
      );
      if (!found) {
        errors.push(
          `Missing mandatory section: "${req.name}" (level ${req.level} heading required)`
        );
      }
    }

    // Validate Quick Revision Box length: 8 to 10 lines
    const qrbIndex = content.search(/##\s+Quick Revision Box/i);
    if (qrbIndex !== -1) {
      const afterQrb = content.slice(qrbIndex);
      const nextHeadingMatch = afterQrb.slice(2).search(/\n##\s+/);
      const qrbSection = nextHeadingMatch !== -1 ? afterQrb.slice(0, nextHeadingMatch + 2) : afterQrb;
      const qrbLines = qrbSection
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length > 0 && !l.startsWith("##") && !l.startsWith("---"));
      if (qrbLines.length < 8 || qrbLines.length > 10) {
        errors.push(
          `Quick Revision Box must have exactly 8 to 10 lines (found ${qrbLines.length} lines).`
        );
      }
    }

    // Validate Exam-Style Questions groups: Short (6-8), 5-mark (4-5), 10-mark (2-3)
    const extractSectionText = (startPattern, endPattern) => {
      const sIndex = content.search(startPattern);
      if (sIndex === -1) return "";
      const textAfter = content.slice(sIndex);
      const eIndex = textAfter.slice(3).search(endPattern);
      return eIndex !== -1 ? textAfter.slice(0, eIndex + 3) : textAfter;
    };

    const countQuestionItems = (sectionStr) => {
      if (!sectionStr) return 0;
      const lines = sectionStr.split(/\r?\n/);
      let count = 0;
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (/^\d+[\.)]\s+/.test(line) || /^[-*]\s+/.test(line) || /^\*\*(?:Q\d+|\d+[\.)]|Question\s*\d+)[:.]?\*\*/i.test(line)) {
          count++;
        }
      }
      return count;
    };

    const shortText = extractSectionText(/###\s+Short questions/i, /\n###?\s+/);
    const shortCount = countQuestionItems(shortText);
    if (shortCount < 6) {
      errors.push(`Fewer than 6 short questions found in "Exam-Style Questions" (found ${shortCount}, minimum 6 required).`);
    }

    const fiveMarkText = extractSectionText(/###\s+5-mark questions/i, /\n###?\s+/);
    const fiveMarkCount = countQuestionItems(fiveMarkText);
    if (fiveMarkCount < 4) {
      errors.push(`Fewer than 4 five-mark questions found in "Exam-Style Questions" (found ${fiveMarkCount}, minimum 4 required).`);
    }

    const tenMarkText = extractSectionText(/###\s+10-mark questions/i, /\n##\s+/);
    const tenMarkCount = countQuestionItems(tenMarkText);
    if (tenMarkCount < 2) {
      errors.push(`Fewer than 2 ten-mark questions found in "Exam-Style Questions" (found ${tenMarkCount}, minimum 2 required).`);
    }

    // Validate Model Answers: at least 2 model answers
    const modelAnswersText = extractSectionText(/##\s+Model Answers/i, /\n##\s+/);
    let modelAnswersCount = 0;
    if (modelAnswersText) {
      const maLines = modelAnswersText.split(/\r?\n/);
      for (const rawLine of maLines) {
        const line = rawLine.trim();
        if (/^###\s+/.test(line) || /^\*\*(?:Model Answer|Answer|Question\s*\d+[:.]?\s*Answer|\d+[\.)]\s*Answer)/i.test(line) || /^\d+[\.)]\s+\*\*/.test(line)) {
          modelAnswersCount++;
        }
      }
    }
    if (modelAnswersCount < 2) {
      errors.push(`Fewer than 2 model answers found in "Model Answers" (found ${modelAnswersCount}, minimum 2 required).`);
    }
  } else {
    // Legacy Required Sections
    const legacyRequiredSections = [
      { name: "Quick revision", match: "quick revision" },
      { name: "Answer-writing outlines", match: "answer-writing outlines" },
      { name: "Practice questions", match: "practice questions" },
    ];

    for (const req of legacyRequiredSections) {
      const found = h2h3Headings.some((h) => normalizeText(h.text) === req.match);
      if (!found) {
        errors.push(`Missing mandatory section: "${req.name}" (level 2 heading required)`);
      }
    }
  }

  // 4. Raw HTML, script execution, and markdown links
  if (/<script\b/i.test(codeStripped) || /<\/script>/i.test(codeStripped) || /javascript:/i.test(codeStripped)) {
    errors.push("Raw <script> tags or script execution text found outside code blocks.");
  }

  const htmlTagMatch = codeStripped.match(/<(?!\/?(?:!--))([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>/);
  if (htmlTagMatch) {
    errors.push(`Raw HTML tag "${htmlTagMatch[0]}" found outside code blocks. Notes must use pure Markdown.`);
  }

  const linkMatch = codeStripped.match(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/);
  if (linkMatch) {
    errors.push(`Markdown links are forbidden in notes. Found link: "${linkMatch[0]}".`);
  }
  const bareUrlMatch = codeStripped.match(/<https?:\/\/[^>]+>/);
  if (bareUrlMatch) {
    errors.push(`Autolinks are forbidden in notes. Found: "${bareUrlMatch[0]}".`);
  }

  // 4b. Control character check (Only \n, \r, \t allowed)
  const forbiddenCtrlRegex = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
  let ctrlMatch;
  const seenCtrlCodes = new Set();
  while ((ctrlMatch = forbiddenCtrlRegex.exec(content)) !== null) {
    const code = ctrlMatch[0].charCodeAt(0);
    const hex = "U+" + code.toString(16).toUpperCase().padStart(4, "0");
    if (!seenCtrlCodes.has(hex)) {
      seenCtrlCodes.add(hex);
      const line = content.slice(0, ctrlMatch.index).split(/\r?\n/).length;
      errors.push(`Forbidden control character ${hex} found on line ${line}. Only LF (\\n), CR (\\r), and TAB (\\t) are permitted.`);
    }
  }

  // 4c. Math Delimiters Balance
  const doubleDollarCount = (codeStripped.match(/\$\$/g) || []).length;
  if (doubleDollarCount % 2 !== 0) {
    errors.push(`Unbalanced block math delimiters: found odd number of "$$" (${doubleDollarCount}) in unit.`);
  }
  const withoutDoubleDollar = codeStripped.replace(/\$\$[\s\S]*?\$\$/g, "");
  const dollarLines = withoutDoubleDollar.split(/\r?\n/);
  for (let i = 0; i < dollarLines.length; i++) {
    const l = dollarLines[i];
    const dollarMatches = (l.match(/(?<!\\)\$/g) || []).length;
    if (dollarMatches % 2 !== 0) {
      errors.push(`Unbalanced inline math delimiter on line ${i + 1}: odd number of "$" found.`);
    }
  }

  // 4d. Math Formula Syntax and KaTeX Validation (throwOnError: true)
  if (mathProcessor && katex) {
    try {
      const mathTree = mathProcessor.parse(content);
      const mathNodes = [];
      function walkMath(node) {
        if (node.type === "inlineMath" || node.type === "math") {
          mathNodes.push(node);
        }
        if (Array.isArray(node.children)) {
          node.children.forEach(walkMath);
        }
      }
      walkMath(mathTree);

      for (const m of mathNodes) {
        const startLine = m.position?.start?.line || 1;
        const isBlock = m.type === "math";

        // Check for trailing backslash at end of any line in math
        const mLines = m.value.split(/\r?\n/);
        for (let li = 0; li < mLines.length; li++) {
          const trimmedLine = mLines[li].trimEnd();
          if (/(?<!\\)\\$/.test(trimmedLine)) {
            errors.push(`Trailing backslash in math formula on line ${startLine + li}.`);
          }
        }

        // Check for unescaped & outside array-like environments or inside text macros
        let i = 0;
        const envStack = [];
        const textMacroDepths = [];
        let braceDepth = 0;
        const val = m.value;

        while (i < val.length) {
          if (val[i] === "\\" && val[i + 1] === "\\") {
            i += 2;
            continue;
          }
          if (val[i] === "\\" && val[i + 1] === "&") {
            i += 2;
            continue;
          }
          const beginMatch = val.slice(i).match(/^\\begin\{([a-zA-Z*]+)\}/);
          if (beginMatch) {
            envStack.push(beginMatch[1]);
            i += beginMatch[0].length;
            continue;
          }
          const endMatch = val.slice(i).match(/^\\end\{([a-zA-Z*]+)\}/);
          if (endMatch) {
            if (envStack.length > 0 && envStack[envStack.length - 1] === endMatch[1]) {
              envStack.pop();
            }
            i += endMatch[0].length;
            continue;
          }
          const macroMatch = val.slice(i).match(/^\\([a-zA-Z]+)\s*\{/);
          if (macroMatch && TEXT_MACROS.has(macroMatch[1])) {
            braceDepth++;
            textMacroDepths.push(braceDepth);
            i += macroMatch[0].length;
            continue;
          }
          if (val[i] === "{") {
            braceDepth++;
            i++;
            continue;
          }
          if (val[i] === "}") {
            if (textMacroDepths.length > 0 && textMacroDepths[textMacroDepths.length - 1] === braceDepth) {
              textMacroDepths.pop();
            }
            braceDepth = Math.max(0, braceDepth - 1);
            i++;
            continue;
          }
          if (val[i] === "&") {
            const isInsideText = textMacroDepths.length > 0;
            const currentEnv = envStack.length > 0 ? envStack[envStack.length - 1] : null;
            const isInsideAllowedEnv = currentEnv && ALLOWED_MATH_ENVS.has(currentEnv);
            if (isInsideText || !isInsideAllowedEnv) {
              errors.push(
                `Unescaped ampersand "&" on line ${startLine} outside array-like environment or inside text macro (use "\\&" instead).`
              );
              break;
            }
          }
          i++;
        }

        // Render with KaTeX
        try {
          katex.renderToString(m.value, {
            displayMode: isBlock,
            throwOnError: true,
            strict: "warn",
            trust: false,
          });
        } catch (katexErr) {
          errors.push(`KaTeX render error on line ${startLine}: ${katexErr.message}`);
        }
      }
    } catch (parseErr) {
      errors.push(`Failed to parse Markdown math AST: ${parseErr.message}`);
    }
  }

  // 5. Markdown Tables Consistency & Count
  const tableLines = codeStripped.split(/\r?\n/);
  let inTable = false;
  let tableRows = [];

  for (let i = 0; i < tableLines.length; i++) {
    const line = tableLines[i].trim();
    if (line.startsWith("|") && line.endsWith("|")) {
      inTable = true;
      if (!/^\|(?:\s*:?-+:?\s*\|)+$/.test(line)) {
        const colCount = line.split("|").slice(1, -1).length;
        tableRows.push({ line: i + 1, colCount, raw: line });
      }
    } else {
      if (inTable) {
        if (tableRows.length > 0) {
          const expectedCols = tableRows[0].colCount;
          for (const row of tableRows) {
            if (row.colCount !== expectedCols) {
              errors.push(
                `Table starting around line ${tableRows[0].line} has inconsistent columns: expected ${expectedCols}, found ${row.colCount} on line ${row.line}.`
              );
            }
          }
        }
        inTable = false;
        tableRows = [];
      }
    }
  }
  if (inTable && tableRows.length > 0) {
    const expectedCols = tableRows[0].colCount;
    for (const row of tableRows) {
      if (row.colCount !== expectedCols) {
        errors.push(
          `Table starting around line ${tableRows[0].line} has inconsistent columns: expected ${expectedCols}, found ${row.colCount} on line ${row.line}.`
        );
      }
    }
  }

  const totalTables = countTables(codeStripped);
  if (profile === "full" && totalTables < 2) {
    errors.push(`Fewer than 2 tables in unit (found ${totalTables} table(s)). Full profile requires at least 2 tables.`);
  }

  // 6. Image validation
  const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  const images = [];
  let imgMatch;
  while ((imgMatch = imageRegex.exec(content)) !== null) {
    images.push({
      alt: imgMatch[1],
      src: imgMatch[2],
    });
  }

  if (profile === "full") {
    if (images.length < 2) {
      errors.push(`Fewer than 2 images in unit (${images.length} images found). Full profile requires at least 2 images.`);
    }
    if (images.length > 6) {
      errors.push(`Too many images in unit (${images.length} images found). A maximum of 6 images are allowed in Full profile.`);
    }
  } else {
    if (images.length > 4) {
      errors.push(`Too many images in unit (${images.length} images found). A maximum of 4 images are allowed in Legacy profile.`);
    }
  }

  const expectedImagePrefix = `/notes-media/${subjectSlug}/unit-${unitPad}/`;

  for (const img of images) {
    const cleanSrc = img.src.trim();
    if (!cleanSrc.startsWith(expectedImagePrefix)) {
      errors.push(`Image address "${cleanSrc}" must start with "${expectedImagePrefix}".`);
    }

    if (!img.alt || !img.alt.trim()) {
      errors.push(`Image "${cleanSrc}" has empty alt text. Meaningful alt text is required.`);
    }

    const relDiskPath = cleanSrc.replace(/^\//, "");
    const diskPath = path.resolve(REPO_ROOT, "frontend/public", relDiskPath);

    if (!fs.existsSync(diskPath)) {
      errors.push(`Image file does not exist on disk: "frontend/public/${relDiskPath}".`);
    } else {
      if (!cleanSrc.toLowerCase().endsWith(".svg")) {
        errors.push(`Image "${cleanSrc}" must be an SVG file.`);
      }

      try {
        const stats = fs.statSync(diskPath);
        const maxKb = profile === "full" ? 20 : 30;
        if (stats.size > maxKb * 1024) {
          errors.push(
            `Image "${cleanSrc}" size (${(stats.size / 1024).toFixed(1)} KB) exceeds ${maxKb} KB limit.`
          );
        }

        const svgText = fs.readFileSync(diskPath, "utf-8");
        if (/<script\b/i.test(svgText)) {
          errors.push(`Image "${cleanSrc}" contains forbidden <script> tag.`);
        }
        if (/\bon[a-z]+\s*=/i.test(svgText)) {
          errors.push(`Image "${cleanSrc}" contains forbidden inline event handlers (e.g. onload).`);
        }
        if (/<foreignObject\b/i.test(svgText)) {
          errors.push(`Image "${cleanSrc}" contains forbidden <foreignObject> element.`);
        }
        if (
          /href\s*=\s*["']https?:\/\//i.test(svgText) ||
          /xlink:href\s*=\s*["']https?:\/\//i.test(svgText) ||
          /src\s*=\s*["']https?:\/\//i.test(svgText) ||
          /@import/i.test(svgText)
        ) {
          errors.push(`Image "${cleanSrc}" contains forbidden external network references.`);
        }

        // Optional sharp SVG raster render verification
        if (sharpInstance) {
          try {
            const vbMatch = svgText.match(/viewBox\s*=\s*["']\s*([0-9.-]+)\s+([0-9.-]+)\s+([0-9.-]+)\s+([0-9.-]+)\s*["']/i);
            const vbWidth = vbMatch ? parseFloat(vbMatch[3]) : 800;
            const vbHeight = vbMatch ? parseFloat(vbMatch[4]) : 450;

            const tempPngPath = path.join(os.tmpdir(), `check-notes-${Date.now()}-${path.basename(cleanSrc, ".svg")}.png`);
            await sharpInstance(Buffer.from(svgText))
              .png()
              .toFile(tempPngPath);

            const pngMeta = await sharpInstance(tempPngPath).metadata();
            const pngStats = await sharpInstance(tempPngPath).stats();

            // Cleanup temp file
            if (fs.existsSync(tempPngPath)) {
              fs.unlinkSync(tempPngPath);
            }

            // Check if blank (channels have zero variance or all transparent)
            const isAllOpaqueUniform = pngStats.channels.every((ch) => ch.min === ch.max);
            const isAllTransparent = pngMeta.hasAlpha && pngStats.channels.length >= 4 && pngStats.channels[3].max === 0;

            if (isAllTransparent || isAllOpaqueUniform) {
              errors.push(`Image "${cleanSrc}" renders blank (zero non-background visual content).`);
            }

            // Check if exceeds viewBox
            if (pngMeta.width > vbWidth * 1.05 || pngMeta.height > vbHeight * 1.05) {
              errors.push(`Image "${cleanSrc}" rendered dimensions (${pngMeta.width}x${pngMeta.height}) exceed its declared viewBox (${vbWidth}x${vbHeight}).`);
            }
          } catch (sharpErr) {
            warnings.push(`Image "${cleanSrc}" raster verification encountered error: ${sharpErr.message}`);
          }
        }
      } catch (err) {
        errors.push(`Failed to inspect image "${cleanSrc}": ${err.message}`);
      }
    }
  }

  // 7. Word count and character limits
  const charCount = content.length;
  if (charCount > 190000) {
    errors.push(`Unit character count (${charCount.toLocaleString()}) exceeds the 190,000 character limit.`);
  }

  const words = content.trim().split(/\s+/).filter(Boolean).length;
  if (profile === "full") {
    if (words > 7000) {
      warnings.push(`Unit total word count (${words.toLocaleString()} words) exceeds recommended 7,000 word ceiling.`);
    }
  } else {
    if (words > 6000) {
      warnings.push(`Unit total word count (${words.toLocaleString()} words) exceeds recommended 6,000 word ceiling.`);
    }
  }

  const topicCount = outlineTopics.length > 0 ? outlineTopics.length : mappedTopics.length;
  if (topicCount > 0) {
    const avgWords = words / topicCount;
    const minAvg = profile === "full" ? 200 : 150;
    if (avgWords < minAvg) {
      warnings.push(`Average words per topic (${avgWords.toFixed(0)} words) is under ${minAvg} words (${words} words across ${topicCount} topics).`);
    }
  }

  // 8. Numerical subject worked example check (Full Profile Warning)
  let formulaCount = 0;
  const blockMathMatches = content.match(/\$\$[\s\S]*?\$\$/g);
  if (blockMathMatches) {
    formulaCount += blockMathMatches.length;
  }
  const noBlockMath = content.replace(/\$\$[\s\S]*?\$\$/g, "");
  const inlineMathMatches = noBlockMath.match(/\$[^$\n]+\$/g);
  if (inlineMathMatches) {
    formulaCount += inlineMathMatches.length;
  }

  if (profile === "full") {
    const isNumericalSubject =
      formulaCount > 2 ||
      /accounting|finance|financial|economics|economy|statistics|mathematics|math|calculus|cost|taxation|auditing/i.test(
        subjectSlug
      ) ||
      (subjectMeta && /accounting|finance|economics|mathematics/i.test(subjectMeta.domain || ""));

    if (isNumericalSubject) {
      const hasWorkedExample =
        /worked example|step-by-step solution|solution:|example \d|npr|rs\./i.test(content) ||
        />\s*\*\*Example:/i.test(content);
      if (!hasWorkedExample) {
        warnings.push(`Numerical subject "${subjectSlug}" has no worked example with step-by-step calculation.`);
      }
    }

    // Check for speculative exam-year or prediction phrases
    const specPhrases = content.match(
      /\b(?:frequently asked|will come|guaranteed|asked in 20\d\d|past paper of 20\d\d)\b/gi
    );
    if (specPhrases) {
      warnings.push(
        `Speculative examination phrases found in text: ${[...new Set(specPhrases.map((p) => `"${p}"`))].join(", ")}.`
      );
    }

    // Check for mnemonics
    const hasMnemonic = />\s*\*\*Mnemonic/i.test(content) || /\bmnemonic\b/i.test(content);
    if (!hasMnemonic) {
      warnings.push("No mnemonics found in unit. Full profile recommends a memory aid for hard lists.");
    }
  }

  // 9. Metrics: [VERIFY] tags count
  const verifyMatches = content.match(/\[VERIFY/g);
  const verifyCount = verifyMatches ? verifyMatches.length : 0;

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    stats: {
      profile,
      words,
      chars: charCount,
      topicCount,
      imagesCount: images.length,
      tablesCount: totalTables,
      verifyCount,
      formulaCount,
    },
  };
}

// ============================================================================
// CLI Runner
// ============================================================================

export async function runNotesChecker(args = process.argv.slice(2)) {
  let filterSubject = null;
  let filterSemester = null;
  let explicitProfile = null;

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
    } else if (arg.startsWith("--profile=")) {
      explicitProfile = arg.split("=")[1].trim().toLowerCase();
    } else if (arg === "--profile" && i + 1 < args.length) {
      explicitProfile = args[++i].trim().toLowerCase();
    }
  }

  console.log("=== BBA Easy Notes: Notes Integrity Checker ===");
  if (explicitProfile) console.log(`Enforced profile: ${explicitProfile}`);
  if (filterSubject) console.log(`Filter subject: ${filterSubject}`);
  if (filterSemester) console.log(`Filter semester: ${filterSemester}`);

  if (sharp) {
    console.log(`[INFO] sharp rasterizer loaded: active SVG visual rendering checks enabled.`);
  } else {
    console.log(`[INFO] sharp is not installed; skipping SVG raster render check.`);
  }

  const summariesPath = path.resolve(REPO_ROOT, "content/tu/summaries.json");
  const subjectsPath = path.resolve(REPO_ROOT, "content/tu/subjects-final.json");

  let summaries = [];
  let subjectsFinal = [];

  if (fs.existsSync(summariesPath)) {
    summaries = JSON.parse(fs.readFileSync(summariesPath, "utf-8"));
  }
  if (fs.existsSync(subjectsPath)) {
    subjectsFinal = JSON.parse(fs.readFileSync(subjectsPath, "utf-8")).subjects || [];
  }

  const summariesMap = new Map(summaries.map((s) => [s.slug, s]));
  const subjectsMap = new Map(subjectsFinal.map((s) => [s.slug, s]));

  const baseNotesDir = path.resolve(REPO_ROOT, "content/tu/notes");
  if (!fs.existsSync(baseNotesDir)) {
    console.log(`Notes directory not found: "${baseNotesDir}".`);
    return { passed: 0, failed: 0, total: 0 };
  }

  const subjectDirs = fs
    .readdirSync(baseNotesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const unitsToCheck = [];

  for (const sDir of subjectDirs) {
    if (filterSubject && sDir !== filterSubject) continue;

    const subMeta = subjectsMap.get(sDir);
    if (filterSemester && (!subMeta || subMeta.semester !== filterSemester)) continue;

    const subDirPath = path.join(baseNotesDir, sDir);
    const files = fs.readdirSync(subDirPath);

    for (const file of files) {
      const match = file.match(/^unit-(\d+)\.md$/i);
      if (match) {
        const uNum = parseInt(match[1], 10);
        unitsToCheck.push({
          subjectSlug: sDir,
          unitNumber: uNum,
          filePath: path.join(subDirPath, file),
        });
      }
    }
  }

  if (unitsToCheck.length === 0) {
    console.log("No notes files found matching the specified criteria.");
    return { passed: 0, failed: 0, total: 0 };
  }

  unitsToCheck.sort((a, b) => {
    if (a.subjectSlug !== b.subjectSlug) return a.subjectSlug.localeCompare(b.subjectSlug);
    return a.unitNumber - b.unitNumber;
  });

  console.log(`Found ${unitsToCheck.length} unit(s) to check.\n`);

  let totalPassed = 0;
  let totalFailed = 0;

  for (const item of unitsToCheck) {
    let outlineTopics = [];
    const subMeta = subjectsMap.get(item.subjectSlug);

    // Profile determination:
    // If --profile was explicitly given, use it.
    // Otherwise: Semester 1 subjects use "legacy", Semester 2–8 use "full".
    let profile = explicitProfile || (subMeta?.semester === 1 ? "legacy" : "full");

    if (item.subjectSlug === "_test") {
      outlineTopics = ["Topic A", "Topic B"];
      if (!explicitProfile) profile = "full";
    } else {
      const subSummary = summariesMap.get(item.subjectSlug);
      const unitMeta = subSummary?.outline?.find((u) => u.unitNumber === item.unitNumber);
      if (unitMeta && unitMeta.blurb) {
        outlineTopics = extractTopicsFromBlurb(unitMeta.blurb);
      }
    }

    const relPath = path.relative(REPO_ROOT, item.filePath);
    const res = await validateUnitNotes({
      notesFilePath: item.filePath,
      subjectSlug: item.subjectSlug,
      unitNumber: item.unitNumber,
      outlineTopics,
      profile,
      subjectMeta: subMeta,
      sharpInstance: sharp,
    });

    if (res.valid) {
      totalPassed++;
      console.log(`[PASS] [${profile.toUpperCase()}] ${relPath}`);
      console.log(
        `       ${res.stats.words} words | ${res.stats.chars} chars | ${res.stats.topicCount} topics | ${res.stats.imagesCount} figures | ${res.stats.tablesCount} tables | ${res.stats.formulaCount} formulas | ${res.stats.verifyCount} [VERIFY]`
      );
    } else {
      totalFailed++;
      console.log(`[FAIL] [${profile.toUpperCase()}] ${relPath}`);
      console.log(
        `       ${res.stats.words || 0} words | ${res.stats.chars || 0} chars | ${res.stats.topicCount || 0} topics | ${res.stats.imagesCount || 0} figures | ${res.stats.tablesCount || 0} tables | ${res.stats.formulaCount || 0} formulas | ${res.stats.verifyCount || 0} [VERIFY]`
      );
      for (const err of res.errors) {
        console.log(`       ERROR: ${err}`);
      }
    }

    if (res.warnings.length > 0) {
      for (const warn of res.warnings) {
        console.log(`       WARN:  ${warn}`);
      }
    }
    console.log("");
  }

  console.log("--------------------------------------------------");
  console.log(`Results: ${totalPassed} passed, ${totalFailed} failed out of ${unitsToCheck.length} unit(s).`);

  if (totalFailed > 0) {
    console.error("Notes validation failed with errors.");
    return { passed: totalPassed, failed: totalFailed, total: unitsToCheck.length };
  }

  console.log("All checked units passed validation!");
  return { passed: totalPassed, failed: totalFailed, total: unitsToCheck.length };
}

// Only invoke CLI runner when executed directly
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  runNotesChecker().then((result) => {
    if (result.failed > 0) {
      process.exit(1);
    }
  });
}
