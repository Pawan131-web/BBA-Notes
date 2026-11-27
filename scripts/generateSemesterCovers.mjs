import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sharp = require(path.resolve('frontend/node_modules/sharp'));

const LOGO_PATH = path.resolve('frontend/public/tu-logo.svg');

function getOrdinal(n) {
  if (n === 1) return '1st';
  if (n === 2) return '2nd';
  if (n === 3) return '3rd';
  return `${n}th`;
}

function generateTuDocumentCoverSvg(semNum, type = 'syllabus') {
  const width = 600;
  const height = 800;
  const ord = getOrdinal(semNum);

  const isSyllabus = type === 'syllabus';
  const line1 = isSyllabus ? 'Course detail of' : 'Question Papers &amp; Model Questions of';

  return `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <!-- Clean Crisp Academic Document Paper -->
    <rect width="${width}" height="${height}" fill="#FFFFFF" rx="4" />
    <rect x="2" y="2" width="${width - 4}" height="${height - 4}" fill="none" stroke="#CBD5E1" stroke-width="2" rx="4" />

    <!-- Top Official University Header -->
    <g text-anchor="middle">
      <text x="${width / 2}" y="115" font-family="'Times New Roman', Times, Georgia, serif" font-size="34" font-weight="600" fill="#111827" letter-spacing="0.5">Tribhuvan University</text>
      <text x="${width / 2}" y="172" font-family="'Times New Roman', Times, Georgia, serif" font-size="42" font-weight="900" fill="#000000" letter-spacing="0.2">Faculty of Management</text>
      <text x="${width / 2}" y="224" font-family="'Times New Roman', Times, Georgia, serif" font-size="30" font-weight="700" fill="#111827" letter-spacing="0.5">Office of the Dean</text>
    </g>

    <!-- Bottom Document Scope & Semester -->
    <g text-anchor="middle">
      <text x="${width / 2}" y="595" font-family="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif" font-size="28" font-weight="600" fill="#374151">${line1}</text>
      <text x="${width / 2}" y="645" font-family="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif" font-size="25" font-weight="700" fill="#1E293B">BBA (Bachelor of Business Administration)</text>
      <text x="${width / 2}" y="705" font-family="system-ui, -apple-system, 'Segoe UI', Arial, sans-serif" font-size="36" font-weight="900" fill="#12264F">${ord} Semester</text>
    </g>
  </svg>
  `;
}

async function run() {
  if (!fs.existsSync(LOGO_PATH)) {
    throw new Error(`TU logo not found at ${LOGO_PATH}`);
  }

  // Pre-render TU logo SVG into high-res transparent PNG buffer
  const logoBuf = fs.readFileSync(LOGO_PATH);
  const logoWidth = 180;
  const logoHeight = 215;
  const logoPng = await sharp(logoBuf)
    .resize(logoWidth, logoHeight, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const logoTop = 295;
  const logoLeft = Math.round((600 - logoWidth) / 2);

  // Targets write to both the fresh /covers/tu/ directories (to bust browser cache)
  // and the legacy paths
  const targets = [
    { type: 'syllabus', relDirs: ['covers/tu/syllabus', 'covers/syllabus'], fileSuffix: '-syllabus.webp' },
    { type: 'questions', relDirs: ['covers/tu/questions', 'covers/semesters'], fileSuffix: '-cover.webp' },
  ];

  const baseDirs = ['./frontend/public', './public'];

  for (const base of baseDirs) {
    for (const target of targets) {
      for (const relDir of target.relDirs) {
        const fullDir = path.join(base, relDir);
        if (!fs.existsSync(fullDir)) {
          fs.mkdirSync(fullDir, { recursive: true });
        }

        for (let sem = 1; sem <= 8; sem++) {
          const svgStr = generateTuDocumentCoverSvg(sem, target.type);
          const outFile = path.join(fullDir, `semester-${sem}${target.fileSuffix}`);

          await sharp(Buffer.from(svgStr))
            .composite([
              {
                input: logoPng,
                top: logoTop,
                left: logoLeft,
              },
            ])
            .webp({ quality: 95 })
            .toFile(outFile);

          console.log(`Generated official TU cover: ${outFile}`);
        }
      }
    }
  }

  console.log('\nAll fresh official TU document covers generated successfully!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
