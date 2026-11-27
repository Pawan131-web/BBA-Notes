# Content Resources Inspection Report

**Generated:** 2026-11-19
**Scope:** `content/resources/` (Tribhuvan University BBA Curriculum Resources)

---

## 1. Directory Tree (Names Only)

```
content/resources/
└── q paper/
    └── TU/
        ├── 1 SEM/
        ├── 2 sem/
        ├── 3 sem/
        ├── 4 sem/
        ├── 5 sem/
        ├── 6 sem/
        ├── 7 sem/
        └── 8 sem/
```

---

## 2. File Count Summary by Type

| Extension | Count | Description |
| :--- | :---: | :--- |
| `.jpg` / `.jpeg` | 13 | Scanned examination question paper images (Semester 8) |
| `.pdf` | 23 | University question paper & model question documents (Semesters 1–8) |
| `.png` | 0 | None found |
| `.webp` | 0 | None found |
| Other | 0 | None found |
| **Total** | **36** | **All files under content/resources/** |

---

## 3. Detected Naming Patterns

### A. Folder-Level Structure
- **University:** Root directory path `q paper/TU` resolves to Tribhuvan University (`tu`).
- **Category:** `q paper` directory indicates board examination question papers (`past`), with `Model Question` filenames categorized as model curriculum papers (`model`).
- **Semester:** Subfolder names `1 SEM`, `2 sem`, `3 sem`, ..., `8 sem` map directly to integer semester numbers 1 through 8.

### B. PDF Naming Patterns (Semesters 1–8)
The PDF documents adhere to two consistent naming conventions:
1. **Past Board Papers:**
   - Pattern: `^BBA\s+(?:(\d+)(?:st|nd|rd|th)?\s+Semester)\s+(.+?)\s+Question\s+Paper\s+(\d{4})\.pdf$`
   - Examples:
     - `BBA 1st Semester English I Question Paper 2022.pdf` &rarr; Semester 1, English I, Past Paper, 2022
     - `BBA 1st Semester Microeconomics Question Paper 2023.pdf` &rarr; Semester 1, Microeconomics, Past Paper, 2023
     - `BBA 1st Semester Foundation Of Business Management Question Paper 2024.pdf` &rarr; Semester 1, FBM, Past Paper, 2024
2. **Model Question Papers:**
   - Pattern: `(?:Model\s+Question.*?(\d{4})?\.pdf)`
   - Examples:
     - `BBA BIM and BBM 1st Sem Model Question 2022.pdf`
     - `TU BBA BIM and BBM 4th Sem Model Question 2024.pdf`
     - `Model Question for BBBA  8th Semester Final.pdf`

### C. Image Naming Patterns (Semester 8)
1. **Grouped Multi-Page Papers:**
   - Pattern: `paper{id}[.{subpage}].jpg`
   - Files:
     - **Paper 1** (4 pages): `paper1.jpg` (p1), `paper1.1.jpg` (p2), `paper1.2.jpg` (p3), `paper1.3.jpg` (p4)
       - **Subject:** Corporate Financing Decision (`BNK 221`)
       - **Session / Year:** April 2026
     - **Paper 2** (3 pages): `paper2.jpg` (p1), `paper2.1.jpg` (p2), `paper2.2.jpg` (p3)
       - **Subject:** Strategic Management (`MGT 240`)
       - **Session / Year:** April 2026
     - **Paper 3** (4 pages): `paper3.jpg` (p1), `paper3.1.jpg` (p2), `paper3.2.jpg` (p3), `paper3.3.jpg` (p4)
       - **Subject:** Financial Derivatives (`BNK 202`)
       - **Session / Year:** April 2026

---

## 4. Unparsed Files List

The following files do not follow a structured file naming pattern and cannot be cleanly parsed by name alone:

| File Path | Reason / Diagnosis |
| :--- | :--- |
| `content/resources/q paper/TU/8 sem/912661657_1156007040457011_1681537180759254272_n.jpg` | Raw social media/CDN numeric hash; filename lacks subject name, session label, and page index. (Document content: Microfinance Management BNK 208, page 1). |
| `content/resources/q paper/TU/8 sem/913151437_27521597850871391_3031139439309361756_n.jpg` | Raw social media/CDN numeric hash; filename lacks subject name, session label, and page index. (Document content: Microfinance Management BNK 208, page 2). |

---

## 5. Landscape Images Check

- **Result:** **0 landscape images detected.**
- All 13 `.jpg` images were verified after EXIF auto-rotation: each image is portrait orientation (720 &times; 1019 pixels).

---

## 6. PDF Processing & Publishing Pipeline

All 23 PDF question documents have been fully parsed, rendered, and processed into high-resolution WebP pages under `frontend/public/papers/tu/` and registered into `frontend/src/data/papers.manifest.json`.

### A. Semester 1 Past Papers (14 Papers — External Branding Sanitized)
All 14 first-semester past question PDFs originally containing external website branding (`tupapers.com`) had their headers (browser chrome), footers (URL strings), and inline logo elements whited out via coordinate-accurate bounding box blanking during rasterization. Each page was then watermarked with `bbaeasynotes.com` and converted to WebP (<250 KB per page):

1. `BBA 1 Semester Business Mathematics I Question Paper 2024.pdf` &rarr; May 2024 (1 page)
2. `BBA 1 Semester Business Mathematics I Question Paper 2023.pdf` &rarr; May - June 2023 (2 pages)
3. `BBA 1st Semester English I Question Paper 2026.pdf` &rarr; May 2026 (3 pages)
4. `BBA 1st Semester English I Question Paper 2024.pdf` &rarr; April 2024 (3 pages)
5. `BBA 1st Semester English I Question Paper 2023.pdf` &rarr; May - June 2023 (3 pages)
6. `BBA 1st Semester English I Question Paper 2022.pdf` &rarr; August 2022 (3 pages)
7. `BBM 1st Semester English I Question Paper 2019.pdf` &rarr; April 2019 (1 page)
8. `BBA 1st Semester Foundation Of Business Management Question Paper 2025.pdf` &rarr; April - May 2025 (2 pages)
9. `BBA 1st Semester Foundation Of Business Management Question Paper 2024.pdf` &rarr; May 2024 (2 pages)
10. `BBA 1st Semester Foundation Of Business Management Question Paper 2023.pdf` &rarr; May - June 2023 (3 pages)
11. `BBA 1st Semester Foundation Of Business Management Question Paper 2022.pdf` &rarr; August 2022 (2 pages)
12. `BBA 1st Semester IT And Applications Question Paper 2024.pdf` &rarr; May 2024 (1 page)
13. `BBA 1st Semester Microeconomics Question Paper 2024.pdf` &rarr; May 2024 (1 page)
14. `BBA 1st Semester Microeconomics Question Paper 2023.pdf` &rarr; May - June 2023 (3 pages)

### B. Model Questions Across All Semesters (Semesters 1–8)
All official TU Dean's Office Model Question compilation booklets were converted and watermarked with `bbaeasynotes.com`:

1. **Semester 1:** `BBA BIM and BBM 1st Sem Model Question 2022.pdf` (36 pages)
2. **Semester 2:** `BBA 2nd Semester Model Question All(1).pdf` (11 pages) & `BBA BIM BBM 2nd Semester Model Question-1.pdf` (7 pages)
3. **Semester 3:** `Model Question for BBA 3rd Semester2023.pdf` (21 pages)
4. **Semester 4:** `TU BBA BIM and BBM 4th Sem Model Question 2024.pdf` (16 pages)
5. **Semester 5:** `TU-BBA-5thSemModelQuestion-2024.pdf` (17 pages)
6. **Semester 6:** `TU Model Question for BBA 6th Semester 2025.pdf` (9 pages)
7. **Semester 7:** `TUBBA7th SemModelQuestion2025.pdf` (45 pages)
8. **Semester 8:** `Model Question for BBBA  8th Semester Final.pdf` (31 pages)

---

## 7. Optimization Summary

- **Total Papers Processed:** 26 (17 past question papers + 9 model question sets)
- **Total Pages Processed:** 234 pages
- **Original Source Size:** 61.52 MB
- **Optimized WebP Size:** 24.48 MB (60.2% bandwidth savings, safely under 300 MB limit)
- **Orientation:** 100% portrait orientation across all 234 pages.
- **Unparsed Files:** 2 raw social media hashes in `8 sem` (`912661657_..._n.jpg`, `913151437_..._n.jpg`) excluded from production.
