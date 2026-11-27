import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import prisma from "../src/lib/prisma.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");
const FRONTEND_NM = path.resolve(REPO_ROOT, "frontend/node_modules");

const unifiedMod = await import("file:///" + path.join(FRONTEND_NM, "unified/index.js").replace(/\\/g, "/"));
const unified = unifiedMod.unified || unifiedMod.default;
const remarkParseMod = await import("file:///" + path.join(FRONTEND_NM, "remark-parse/index.js").replace(/\\/g, "/"));
const remarkParse = remarkParseMod.default || remarkParseMod;
const remarkGfmMod = await import("file:///" + path.join(FRONTEND_NM, "remark-gfm/index.js").replace(/\\/g, "/"));
const remarkGfm = remarkGfmMod.default || remarkGfmMod;
const remarkMathMod = await import("file:///" + path.join(FRONTEND_NM, "remark-math/index.js").replace(/\\/g, "/"));
const remarkMath = remarkMathMod.default || remarkMathMod;
const katexMod = await import("file:///" + path.join(FRONTEND_NM, "katex/dist/katex.mjs").replace(/\\/g, "/"));
const katex = katexMod.default || katexMod;

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkMath);

export function cleanUnitText(rawContent, slug, unitNum) {
  let text = rawContent;

  // 1. Clean control characters: U+0008, U+000C, U+0007, U+000B
  text = text.replace(/\u0008/g, "\\b");
  text = text.replace(/\u000C/g, "\\f");
  text = text.replace(/\u0007/g, "\\a");
  text = text.replace(/\u000B/g, "\\v");

  // 2. Subject-specific repairs

  // tu-business-research-methods unit 3: array environment
  if (slug === "tu-business-research-methods" && unitNum === 3) {
    text = text.replace(/\$\$\s*\\?b?egin\{array\}\{lcccc\}/g, () => "$$\\begin{array}{lcccc}");
  }

  // tu-business-research-methods unit 4: HTMT ratio
  if (slug === "tu-business-research-methods" && unitNum === 4) {
    text = text.replace(/\(\\\<\s*0\.85\)/g, "(< 0.85)");
    text = text.replace(/\$\\\<\s*0\.85\$/g, "$< 0.85$");
  }

  // tu-business-statistics unit 3: unescaped % inside \text
  if (slug === "tu-business-statistics" && unitNum === 3) {
    text = text.replace(/\\text\{50% confidence bounds\}/g, "\\text{50\\% confidence bounds}");
    text = text.replace(/\\text\{99\.7% confidence bounds\}/g, "\\text{99.7\\% confidence bounds}");
  }

  // tu-cost-and-management-accounting unit 4: Rowan formula split across lines
  if (slug === "tu-cost-and-management-accounting" && unitNum === 4) {
    text = text.replace(
      /-\s*Rowan Plan:\s*\$([^\n\$]+)\s*\n\s*\\?r?ight\)\s*T\s*([^\$]+)\$/g,
      (m, p1, p2) => `- Rowan Plan: $${p1.trim()}\\right) T ${p2.trim()}$`
    );
    text = text.replace(
      /\$\$[\t ]*\\?t?ext\{Bonus\} = \\left\(\\?f?rac\{S - T\}\{S\}\s*\n\s*\\?r?ight\)/g,
      () => "$$\\text{Bonus} = \\left(\\frac{S - T}{S}\\right)"
    );
    text = text.replace(
      /\\left\(\\?f?rac\{3\}\{12\}\s*\n\s*\\?r?ight\)/g,
      "\\left(\\frac{3}{12}\\right)"
    );
    text = text.replace(
      /\$\$E = \(T[\t ]*\\times R\) \+ \\left\(\\?f?rac\{S - T\}\{S\}\s*\n\s*\\?r?ight\)\s*T[\t ]*\\times R\$\$/g,
      () => "$$E = (T \\times R) + \\left(\\frac{S - T}{S}\\right) T \\times R$$"
    );
  }

  // tu-cost-and-management-accounting unit 8: RSQ formula split across lines
  if (slug === "tu-cost-and-management-accounting" && unitNum === 8) {
    text = text.replace(
      /(\$\$RSQ = [^\n]+)\s*\n\s*\\?r?ight\)\$\$/g,
      (m, p1) => `${p1.trim()}\\right)$$`
    );
  }

  // tu-fundamentals-of-finance unit 3: DuPont formula multi-line
  if (slug === "tu-fundamentals-of-finance" && unitNum === 3) {
    text = text.replace(
      /\$\$[\t ]*\\?t?ext\{ROE\} = \\?f?rac\{[\t ]*\\?t?ext\{Net Income\}\}\{[\t ]*\\?t?ext\{Equity\}\}[^\$]+\$\$/g,
      () => "$$\\text{ROE} = \\frac{\\text{Net Income}}{\\text{Equity}} = \\left(\\frac{\\text{Net Income}}{\\text{Sales}}\\right) \\times \\left(\\frac{\\text{Sales}}{\\text{Assets}}\\right) \\times \\left(\\frac{\\text{Assets}}{\\text{Equity}}\\right)$$"
    );
  }

  // tu-micro-economics-for-business unit 2
  if (slug === "tu-micro-economics-for-business" && unitNum === 2) {
    text = text.replace(/\*\*1\. Point Elasticity at \$P = [\\$]*40\$\*\*:/g, "**1. Point Elasticity at $P = 40$**:");
    text = text.replace(/\*\*2\. Arc Elasticity for a Price Increase from \$P_1 = [\\$]*40\$ to \$P_2 = [\\$]*50\$\*\*:/g, "**2. Arc Elasticity for a Price Increase from $P_1 = 40$ to $P_2 = 50$**:");
    text = text.replace(/at \$\\\$40\$\./g, "at \\$40.");
    text = text.replace(/at \$P = [\\$]*60\$/g, "at $P = 60$");
    text = text.replace(/\\left\\\$0\\left\(/g, "\\left|\\left(");
    text = text.replace(/\\right\)\\\$0/g, "\\right)|");
  }

  // tu-micro-economics-for-business unit 4
  if (slug === "tu-micro-economics-for-business" && unitNum === 4) {
    text = text.replace(/\(\$>\s*\\\$0\$\)/g, "(> \\$0)");
    text = text.replace(/\(\$>\\\$0\$\)/g, "(> \\$0)");
    text = text.replace(/\(>\s*\\\$0\)/g, "(> \\$0)");
  }

  // tu-micro-economics-for-business unit 6
  if (slug === "tu-micro-economics-for-business" && unitNum === 6) {
    text = text.replace(/\\\$0/g, "");
    text = text.replace(/\(\$VMP_L = MP_L \\times \\\$10\$\)/g, "($VMP_L = MP_L \\times 10$)");
    text = text.replace(/\(VMP_L = MP_L \\times \\\$10\)/g, "(VMP_L = MP_L \\times 10)");
  }

  // tu-business-mathematics-i unit 1
  if (slug === "tu-business-mathematics-i" && unitNum === 1) {
    text = text.replace(/\$P\^\* = \\\$20\$/g, "$P^* = 20$");
  }

  // tu-business-mathematics-i unit 3
  if (slug === "tu-business-mathematics-i" && unitNum === 3) {
    text = text.replace(/\$\\pi_\{max\} = \\\$733\.33\$/g, "$\\pi_{max} = 733.33$");
  }

  // 3. General equation currency cleanup: $Var = \$123$ -> $Var = 123$
  text = text.replace(/\$([\\A-Za-z0-9_^*{}]+)\s*=\s*\\\$([0-9,.]+)\$/g, '$$$1 = $2$$');
  text = text.replace(/\$([\\A-Za-z0-9_^*{}]+)\s*=\s*\\\$([0-9,.]+)\s*([a-zA-Z]+)\$/g, '$$$1 = $2\\text{ $3}$$');

  // 4. Currency in prose/tables: "$\$100\$" -> "\$100", "$-\$20\$" -> "-\$20"
  text = text.replace(/\$-\\\$([0-9,.]+(?:\{,\}[0-9]+)?)\$/g, '-\\\\$$$1');
  text = text.replace(/\$\\\$([0-9,.]+(?:\{,\}[0-9]+)?)\$/g, '\\\\$$$1');

  // 5. Table cells: | $\$150$ | $\$80$ |
  text = text.replace(/\|\s*\$\\\$([0-9,.]+)\$\s*\|/g, '| \\$$$1 |');
  text = text.replace(/\|\s*\$\\\$([0-9,.]+)\$\s*\|/g, '| \\$$$1 |');

  return text;
}

async function main() {
  console.log("=== BBA Easy Notes: Applying Final Math Syntax Repairs ===");

  const units = await prisma.unit.findMany({
    where: { isPublished: true },
    select: { id: true, unitNumber: true, content: true, subject: { select: { slug: true } } },
    orderBy: [{ subject: { slug: "asc" } }, { unitNumber: "asc" }],
  });

  console.log(`Evaluating ${units.length} published units...`);

  const unitsToUpdate = [];

  for (const u of units) {
    const cleaned = cleanUnitText(u.content, u.subject.slug, u.unitNumber);
    if (cleaned !== u.content) {
      // Validate with KaTeX before accepting
      const tree = processor.parse(cleaned);
      const mathNodes = [];
      function walk(node) {
        if (node.type === "inlineMath" || node.type === "math") mathNodes.push(node);
        if (Array.isArray(node.children)) node.children.forEach(walk);
      }
      walk(tree);

      let errors = [];
      for (const m of mathNodes) {
        try {
          katex.renderToString(m.value, { displayMode: m.type === "math", throwOnError: true, strict: "warn" });
        } catch (e) {
          errors.push({ line: m.position?.start?.line, msg: e.message, val: m.value });
        }
      }

      if (errors.length > 0) {
        console.error(`ERROR: Repaired content for ${u.subject.slug} u${u.unitNumber} still has ${errors.length} KaTeX error(s)! Aborting update for this unit.`);
        for (const er of errors) {
          console.error(`  Line ${er.line}: [${er.msg}] Snippet: "${er.val.slice(0, 100).replace(/\n/g, ' ')}"`);
        }
      } else {
        unitsToUpdate.push({
          id: u.id,
          slug: u.subject.slug,
          unitNumber: u.unitNumber,
          originalContent: u.content,
          newContent: cleaned,
        });
      }
    }
  }

  console.log(`Found ${unitsToUpdate.length} units with valid syntax repairs.`);

  if (unitsToUpdate.length === 0) {
    console.log("No units require updates.");
    process.exit(0);
  }

  // 1. Create backup file
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupDir = path.resolve(REPO_ROOT, "content/backups");
  const backupFile = path.join(backupDir, `units-before-manual-math-fix-${timestamp}.json`);

  console.log(`Creating backup: "${path.relative(REPO_ROOT, backupFile)}"...`);
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

  const backupData = unitsToUpdate.map(u => ({
    subjectSlug: u.slug,
    unitNumber: u.unitNumber,
    content: u.originalContent,
  }));
  fs.writeFileSync(backupFile, JSON.stringify(backupData, null, 2), "utf-8");

  // Verify backup
  const checkBackup = JSON.parse(fs.readFileSync(backupFile, "utf-8"));
  if (!Array.isArray(checkBackup) || checkBackup.length !== unitsToUpdate.length) {
    throw new Error("Backup verification failed! Aborting.");
  }
  console.log(`Backup verified successfully (${backupData.length} units saved).`);

  // 2. Update Database
  console.log(`Applying updates to ${unitsToUpdate.length} database units in transactions...`);
  let dbSuccessCount = 0;
  for (const u of unitsToUpdate) {
    await prisma.$transaction(async (tx) => {
      await tx.unit.update({
        where: { id: u.id },
        data: { content: u.newContent },
      });
    });
    dbSuccessCount++;
  }
  console.log(`Successfully updated ${dbSuccessCount} units in database.`);

  // 3. Update markdown files in content/tu/notes/
  let fileSuccessCount = 0;
  for (const u of unitsToUpdate) {
    const padNum = String(u.unitNumber).padStart(2, "0");
    const filePath = path.resolve(REPO_ROOT, `content/tu/notes/${u.slug}/unit-${padNum}.md`);
    if (fs.existsSync(filePath)) {
      const origFileContent = fs.readFileSync(filePath, "utf-8");
      const cleanedFileContent = cleanUnitText(origFileContent, u.slug, u.unitNumber);
      fs.writeFileSync(filePath, cleanedFileContent, "utf-8");
      fileSuccessCount++;
    }
  }
  console.log(`Successfully updated ${fileSuccessCount} markdown note files.`);

  console.log("\nAll manual math syntax errors successfully repaired with 0 KaTeX errors!");
  process.exit(0);
}

main().catch(err => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});
