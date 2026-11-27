# Repository Cleanup Audit Report (CLEAN1 — Part 1)

**Project:** `bbaeasynotes`  
**Date:** November 27, 2026  
**Auditor:** Antigravity Agent  
**Status:** Audit & Report Only — **Zero files modified or deleted in this stage.**

---

## Executive Summary

| Category | Total Scanned | Active / Used | Unused / Orphaned | Uncertain | Potential Space Freed |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Static Assets (`frontend/public`)** | 1,741 files | 1,671 | 69 | 1 | **18.31 MB** |
| **Root Public Duplicate Copies (`/public`)** | 108 files | 0 | 108 | 0 | **4.82 MB** |
| **Source Code Duplicate Videos (`frontend/src/assets`)** | 3 files | 0 | 3 | 0 | **14.21 MB** |
| **Root-level Source Leftovers (`/src`)** | 1 file | 0 | 1 | 0 | **0.004 MB** |
| **Orphaned Source Code (`frontend/src`)** | 300 files | 268 | 32 | 0 | **0.35 MB** |
| **Development Leftovers & Dumps (`scratch/`, logs, etc.)** | 60+ files | 0 | 60+ | 0 | **18.95 MB** |
| **Unused Dependencies (`package.json`)** | 2 workspaces | — | 1 package (`pdf-lib`) | — | **~5.2 MB** |
| **Empty Directories** | 26 folders | — | 26 | 0 | Clean tree |
| **TOTALS** | **2,200+ items** | — | **270+ files** | **1 file** | **~61.84 MB** |

> [!NOTE]
> In accordance with the project instructions, **PART 1 ONLY REPORTS**. Nothing has been deleted or moved. In Part 2 (only after user approval), all approved unused items will be safely MOVED into `C:\Projects\_cleanup-trash\<date>` preserving their folder structure.

---

## 1. Images and Static Assets Audit

### 1.1 Unused Files in `frontend/public` (69 files — 18.31 MB)

| Path | Size | Status | Evidence Searched |
| :--- | :--- | :--- | :--- |
| `frontend/public/bba-3d-hero.jpg` | 555.7 KB | **UNUSED** | No reference in any route, component, CSS, or manifest |
| `frontend/public/bba-fields.jpg` | 84.8 KB | **UNUSED** | No reference in any route, component, CSS, or manifest |
| `frontend/public/bba-glance-banner-raw.jpg` | 118.5 KB | **UNUSED** | Raw working asset; not referenced in codebase |
| `frontend/public/bba-glance-banner.jpg` | 113.1 KB | **UNUSED** | Superceded by modern responsive BbaGlanceSection |
| `frontend/public/bba-glance-center.png` | 166.8 KB | **UNUSED** | Superceded illustration; not referenced |
| `frontend/public/bba-glance-illustration.png` | 170.2 KB | **UNUSED** | Superceded illustration; not referenced |
| `frontend/public/bba-hero-center.png` | 164.4 KB | **UNUSED** | Legacy hero graphic; not referenced in active `HeroSection.js` |
| `frontend/public/bba-subjects.jpg` | 79.5 KB | **UNUSED** | No reference in codebase |
| `frontend/public/business.png` | 22.3 KB | **UNUSED** | No reference in codebase |
| `frontend/public/community-construction.png` | 69.3 KB | **UNUSED** | Placeholder superseded by live `CommunityClient.js` |
| `frontend/public/hero-bg.jpg` | 335.6 KB | **UNUSED** | Not referenced in any page or stylesheet |
| `frontend/public/icon-notes-3d.png` | 12.4 KB | **UNUSED** | Legacy 3D icon set; replaced by SVG icons |
| `frontend/public/icon-notes-trans.png` | 14.7 KB | **UNUSED** | Legacy transparent icon set; not referenced |
| `frontend/public/icon-papers-3d.png` | 12.1 KB | **UNUSED** | Legacy 3D icon set; replaced by SVG icons |
| `frontend/public/icon-papers-trans.png` | 14.5 KB | **UNUSED** | Legacy transparent icon set; not referenced |
| `frontend/public/icon-questions-3d.png` | 18.5 KB | **UNUSED** | Legacy 3D icon set; replaced by SVG icons |
| `frontend/public/icon-questions-trans.png` | 22.3 KB | **UNUSED** | Legacy transparent icon set; not referenced |
| `frontend/public/icon-syllabus-3d.png` | 12.9 KB | **UNUSED** | Legacy 3D icon set; replaced by SVG icons |
| `frontend/public/icon-syllabus-trans.png` | 16.0 KB | **UNUSED** | Legacy transparent icon set; not referenced |
| `frontend/public/illustration-notes.png` | 25.2 KB | **UNUSED** | Legacy illustration; not referenced in active views |
| `frontend/public/illustration-papers.png` | 24.8 KB | **UNUSED** | Legacy illustration; not referenced in active views |
| `frontend/public/illustration-questions.png` | 31.2 KB | **UNUSED** | Legacy illustration; not referenced in active views |
| `frontend/public/illustration-syllabus.png` | 25.8 KB | **UNUSED** | Legacy illustration; not referenced in active views |
| `frontend/public/images/about/about-01.IHIhAwVI_1b0PDd.webp` | 6.3 KB | **UNUSED** | Abandoned about carousel slice |
| `frontend/public/images/about/about-02.NIC7nuE-_Z1HjR0X.webp` | 5.5 KB | **UNUSED** | Abandoned about carousel slice |
| `frontend/public/images/about/about-03.DUWXnJ_c_1813c3.webp` | 2.1 KB | **UNUSED** | Abandoned about carousel slice |
| `frontend/public/images/about/about-04._ZDUESfk_2eP0Cb.webp` | 3.1 KB | **UNUSED** | Abandoned about carousel slice |
| `frontend/public/images/about/about-carousel-01.CuV1wq4z_Z1mEtzv.webp` | 66.0 KB | **UNUSED** | Abandoned about carousel slice |
| `frontend/public/images/about/about-carousel-02.CVGRHb1k_ZwEUwy.webp` | 32.0 KB | **UNUSED** | Abandoned about carousel slice |
| `frontend/public/images/about/about-carousel-03.BEc0F40Q_Z222msu.webp` | 85.7 KB | **UNUSED** | Abandoned about carousel slice |
| `frontend/public/images/about/about-carousel-04.Dm-AJbnq_Z1fuGqM.webp` | 112.8 KB | **UNUSED** | Abandoned about carousel slice |
| `frontend/public/images/about/about-carousel-05.D1qGBlCw_6Fyod.webp` | 89.2 KB | **UNUSED** | Abandoned about carousel slice |
| `frontend/public/images/about/bba-life-2.jpg` | 31.5 KB | **UNUSED** | Not referenced in `AboutUsSection.js` |
| `frontend/public/images/about/bba-life-3.jpg` | 48.4 KB | **UNUSED** | Not referenced in `AboutUsSection.js` |
| `frontend/public/images/about/bba-life-4-partial.jpg` | 13.7 KB | **UNUSED** | Partial crop asset; not referenced |
| `frontend/public/images/bba-finance/finance-analytics-bg.jpg` | 137.6 KB | **UNUSED** | Unused background graphic |
| `frontend/public/images/bba-finance/finance-bank-bg.jpg` | 377.6 KB | **UNUSED** | Unused background graphic |
| `frontend/public/logos/pu-logo.svg` | 168.1 KB | **UNUSED** | Replaced by clean official `/logos/pokhara-university.svg` |
| `frontend/public/pu-logo.svg` | 168.1 KB | **UNUSED** | Duplicate file at public root; superseded by `/logos/pokhara-university.svg` |
| `frontend/public/resource-notes.png` | 15.8 KB | **UNUSED** | Superceded legacy resource card icon |
| `frontend/public/resource-papers.png` | 17.4 KB | **UNUSED** | Superceded legacy resource card icon |
| `frontend/public/resource-questions.png` | 24.4 KB | **UNUSED** | Superceded legacy resource card icon |
| `frontend/public/resource-syllabus.png` | 16.1 KB | **UNUSED** | Superceded legacy resource card icon |
| `frontend/public/result-img.jpg` | 92.6 KB | **UNUSED** | Legacy Results page asset; Results now uses FlipClock |
| `frontend/public/subjects/mm-cand-2.jpg` | 111.2 KB | **UNUSED** | Candidate mock cover test asset; not assigned to any DB subject |
| `frontend/public/subjects/mm-cand-4.jpg` | 214.2 KB | **UNUSED** | Candidate mock cover test asset; not assigned to any DB subject |
| `frontend/public/subjects/mm-dark-raw1.jpg` | 124.7 KB | **UNUSED** | Raw test asset; not assigned to any DB subject |
| `frontend/public/subjects/mm-double-exposure-test.jpg` | 220.1 KB | **UNUSED** | Experimental test asset; not assigned to any DB subject |
| `frontend/public/subjects/mm-test1.jpg` | 91.4 KB | **UNUSED** | Experimental test asset; not assigned to any DB subject |
| `frontend/public/support/dev-workspace-2x.jpg` | 178.5 KB | **UNUSED** | Abandoned 3D diorama texture |
| `frontend/public/support/dev-workspace-clean.jpg` | 35.6 KB | **UNUSED** | Abandoned 3D diorama texture |
| `frontend/public/support/dev-workspace-diorama.jpg` | 21.6 KB | **UNUSED** | Abandoned 3D diorama texture |
| `frontend/public/support/loading-fries-loop.mp4` | 96.2 KB | **UNUSED** | Replaced support animation experiment |
| `frontend/public/support/loading-fries-loop.webp` | 427.7 KB | **UNUSED** | Replaced support animation experiment |
| `frontend/public/support/loading-fries-transparent.webm` | 212.6 KB | **UNUSED** | Replaced support animation experiment |
| `frontend/public/support/loading-fries.mp4` | 162.1 KB | **UNUSED** | Replaced support animation experiment |
| `frontend/public/support/loading-fries.webp` | 669.3 KB | **UNUSED** | Replaced support animation experiment |
| `frontend/public/universities/kusom-campus.jpg` | 88.4 KB | **UNUSED** | Superseded by authentic `/universities/real-kusom.jpg` |
| `frontend/public/universities/sdc-campus.jpg` | 188.4 KB | **UNUSED** | Superseded by authentic `/universities/real-sdc.jpg` |
| `frontend/public/videos/sample.mp4` | 1.08 MB | **UNUSED** | Test video file; not referenced in database or code |
| `frontend/public/notes-pdf/pu/business-environment/budget-speech-2082-83.pdf` | 1.66 MB | **UNUSED** | Not referenced in any subject unit or resource table in DB |
| `frontend/public/notes-pdf/pu/business-environment/monetary-policy-2082-83.pdf` | 1.15 MB | **UNUSED** | Not referenced in any subject unit or resource table in DB |
| `frontend/public/notes-pdf/pu/business-environment/unit-01.pdf` | 829.2 KB | **UNUSED** | Offline test PDF; units use database markdown |
| `frontend/public/notes-pdf/pu/business-environment/unit-02.pdf` | 1.31 MB | **UNUSED** | Offline test PDF; units use database markdown |
| `frontend/public/notes-pdf/pu/business-environment/unit-03.pdf` | 793.7 KB | **UNUSED** | Offline test PDF; units use database markdown |
| `frontend/public/notes-pdf/pu/entrepreneurship-and-innovation/unit-01.pdf` | 2.89 MB | **UNUSED** | Offline test PDF; units use database markdown |
| `frontend/public/notes-pdf/pu/entrepreneurship-and-innovation/unit-02.pdf` | 981.6 KB | **UNUSED** | Offline test PDF; units use database markdown |
| `frontend/public/notes-pdf/pu/entrepreneurship-and-innovation/unit-03.pdf` | 870.2 KB | **UNUSED** | Offline test PDF; units use database markdown |
| `frontend/public/notes-pdf/pu/management-of-technology/management-of-technology-complete-chapters-1-5.pdf` | 527.9 KB | **UNUSED** | Offline test PDF; units use database markdown |

### 1.2 Uncertain Static Files (1 file)

| Path | Size | Status | Evidence Searched |
| :--- | :--- | :--- | :--- |
| `frontend/public/notes-media/_test/test-diagram.svg` | 0.8 KB | **UNCERTAIN** | Under test fixture path; not referenced in active unit content in database |

### 1.3 Root-Level Public Leftover Directory (`public/` — 108 files, 4.82 MB)
The entire `public/` folder at project root (`C:\Projects\bbaeasynotes\public\covers\...`) is a leftover copy from earlier development. All 108 files inside it are exact hash duplicates of files inside `frontend/public/covers/`. It is completely unreachable by Next.js (which serves from `frontend/public`).

---

## 2. Code Reachability, Mock Data, and Dependencies Audit

### 2.1 Unused & Orphaned Source Code Files (`frontend/src` — 32 files)

#### Legacy Cover Constants & Mock Data (Replaced by Database & Procedural Templates)
| Path | Size | Category | Evidence |
| :--- | :--- | :--- | :--- |
| `src/constants/bookCovers.js` | 2.8 KB | Old Cover Constants | Zero imports in `src/`. Replaced by `subjectCovers.js` |
| `src/constants/bookCoversData.js` | 27.5 KB | Old Mock Data | Zero imports in `src/`. Static dictionary of old cover assignments |
| `src/constants/bookEmblems.js` | 15.5 KB | Old Emblem Definitions | Zero imports in `src/`. Old vector badge generator superseded |
| `src/constants/legacyCovers.js` | 0.6 KB | Old Cover Mapping | Zero imports in `src/`. Replaced by dynamic database covers |

#### Superceded Home & Notes Components
| Path | Size | Category | Evidence |
| :--- | :--- | :--- | :--- |
| `src/components/home/HeroSlideshow.js` | 14.5 KB | Orphaned Component | Replaced by current `HeroSection.js` |
| `src/components/home/NoticeBoardSection.js` | 0.3 KB | Orphaned Component | Replaced by `FloatingNoticeBoard.js` |
| `src/components/notes/NotesSidebar.js` | 3.8 KB | Orphaned Component | Superceded by `UniversalNotesReader.js` |
| `src/components/notes/SubjectIcon.js` | 13.4 KB | Orphaned Component | Hardcoded icon dictionary; zero imports in active code |

#### Abandoned Experimental Results Components (Results Page now uses Retro `FlipClock`)
| Path | Size | Category | Evidence |
| :--- | :--- | :--- | :--- |
| `src/components/results/ResultsPortalClient.js` | 21.9 KB | Abandoned Experiment | Complex mosaic portal replaced by Pinterest flip clock |
| `src/components/results/RealTimeCosmicClock.js` | 13.1 KB | Abandoned Experiment | Replaced by clean `FlipClock.js` |
| `src/components/results/Interactive3DLogo.js` | 7.7 KB | Abandoned Experiment | Heavy Three.js logo; zero imports |
| `src/components/results/ThreeDLogoCanvas.js` | 14.5 KB | Abandoned Experiment | Three.js canvas helper; zero imports |
| `src/components/results/CosmicCountdown.js` | 6.9 KB | Abandoned Experiment | Unused countdown widget |
| `src/components/results/ResultsCountdown.js` | 3.1 KB | Abandoned Experiment | Unused countdown widget |
| `src/components/results/SgpaCalculator.js` | 10.3 KB | Abandoned Experiment | Unused calculator module |
| `src/components/results/ResultsNotifyForm.js` | 10.5 KB | Abandoned Experiment | Unused notification form |
| `src/components/results/OfficialSourcesList.js` | 4.7 KB | Abandoned Experiment | Unused results listing |
| `src/components/results/ComingSoonSketch.js` | 7.2 KB | Abandoned Experiment | Canvas sketch experiment |

#### Abandoned Experimental Support Components (Support Page now uses `CookingComingSoon`)
| Path | Size | Category | Evidence |
| :--- | :--- | :--- | :--- |
| `src/components/support/MiniatureStudyWorld3D.js` | 30.3 KB | Abandoned 3D Scene | Three.js miniature world; not imported |
| `src/components/support/RobotWorkspace3D.js` | 30.2 KB | Abandoned 3D Scene | Three.js robot workspace; not imported |
| `src/components/support/DevWorkspaceDiorama.js` | 2.4 KB | Abandoned 3D Scene | Diorama view; not imported |
| `src/components/support/FeedDeveloperScene.js` | 12.4 KB | Abandoned 3D Scene | Interactive feeding scene; not imported |
| `src/components/support/DirectPaymentSection.js` | 8.1 KB | Abandoned Payment UI | Not imported |
| `src/components/support/PaymentModal.js` | 6.8 KB | Abandoned Payment UI | Not imported |
| `src/components/support/ContributionSelector.js` | 10.7 KB | Abandoned Support UI | Not imported |
| `src/components/support/SupportClient.js` | 0.1 KB | Abandoned Shell | Stub component with 0 imports |
| `src/components/support/SupporterWall.js` | 7.4 KB | Abandoned Support UI | Not imported |
| `src/components/support/WorldMilestoneProgress.js` | 8.1 KB | Abandoned Support UI | Not imported |
| `src/components/support/RoastStudyHabits.js` | 4.5 KB | Abandoned Support UI | Not imported |
| `src/components/support/StudentPersonalityQuiz.js` | 10.4 KB | Abandoned Support UI | Not imported |
| `src/components/support/StudyEngineVisualizer.js` | 19.1 KB | Abandoned Support UI | Not imported |

#### Admin Area Orphaned Component
| Path | Size | Category | Evidence |
| :--- | :--- | :--- | :--- |
| `src/components/admin/StatusBadge.js` | 2.5 KB | Orphaned Admin UI | No static imports; admin views use Tailwind inline badges |

### 2.2 Unused Dependencies Audit (`knip` & `depcheck`)

- **Backend (`backend/package.json`)**:
  - `pdf-lib` (v1.17.1) — **UNUSED**. Not imported anywhere in `backend/src/` or `backend/scripts/`. (`sharp` is used for paper processing instead). Freeable node_modules space: **~5.2 MB**.
- **Frontend (`frontend/package.json`)**:
  - `@tailwindcss/turbopack` — flagged by depcheck as unused devDependency (Turbopack integration).
  - All runtime dependencies (`three`, `react-markdown`, `rehype-katex`, `rehype-sanitize`, `recharts`, `canvas-confetti`) are actively referenced by at least one live route.

---

## 3. Development Leftovers and Clutter

### 3.1 Intentionally Kept Developer Tools (Preserved)
The following internal lab tools in `frontend/src/app/dev/` are active testbenches and are **marked to keep**:
- `src/app/dev/button-lab` (`ButtonLabClient.js`, 48 KB) — Interactive UI button test laboratory
- `src/app/dev/covers` (`CoverGalleryClient.js`, 18.5 KB) — Book cover generator visual inspector
- `src/app/dev/fx-lab` (`FxLabClient.js`, 16.4 KB) — Animation and visual effects sandbox
- `src/app/dev/notes-test` (`page.js`, 2.3 KB) — Markdown and math rendering harness
- `src/app/dev/perf` (`PerfClient.js`, 12.3 KB) — Client-side performance benchmark probe

### 3.2 Removable Development Leftovers (18.95 MB)

| Path | Size | Classification | Evidence |
| :--- | :--- | :--- | :--- |
| `frontend/src/assets/Animated_logo_reveal_for_BBA_d0a9b72c_1080p.mp4` | 2.09 MB | **Duplicate Video Copy** | Exact copy of `frontend/public/videos/Animated_...`. Never imported |
| `frontend/src/assets/Comic_logo_intro_animation_ce9d7018_1080p.mp4` | 6.52 MB | **Duplicate Video Copy** | Exact copy of `frontend/public/videos/Comic_...`. Never imported |
| `frontend/src/assets/Students_studying_on_college_campus_d8cd440d_1080p.mp4` | 5.60 MB | **Duplicate Video Copy** | Exact copy of `frontend/public/videos/Students_...`. Never imported |
| `scratch/` (entire folder: 40+ scripts & artifacts) | 15.94 MB | **Temp Work Folder** | Contains `test-watermarked-unit1.pdf` (3.03 MB), test screenshots (`notes_page.png`, `real_hover_screenshot.png`), temporary python scrapers, and debug scripts |
| `book designs/` (entire folder: 6 PNG files) | 2.57 MB | **Design Draft Copies** | `image.png`, `image copy.png` ... `image copy 5.png` (design exploration assets) |
| `debug.log` (root) | 2.1 KB | **Log File** | Leftover runtime log |
| `dev_err.log` (root) | 58 bytes | **Log File** | Leftover daemon error log |
| `dev_out.log` (root) | 229 bytes | **Log File** | Leftover daemon stdout log |
| `frontend/debug.log` | 6.1 KB | **Log File** | Leftover frontend build log |
| `Nepal BBA Curriculum Guide.pdf` (root) | 455.5 KB | **Root Document** | Root reference PDF (outside public site) |
| `src/constants/coverFocus.json` (root `/src`) | 4.45 KB | **Root Leftover** | Duplicate of `frontend/src/constants/coverFocus.json` |
| `__pycache__/` (root) | 5.9 KB | **Python Bytecode** | Python compiler cache leftover |
| `.next/` (root) | 1.0 KB | **Leftover Build Trace** | Accidental root Next.js trace files (`trace`, `trace-build`) |

---

## 4. Repository Hygiene and Top-Level Sizes

### 4.1 Top-Level Directory Sizes

| Directory / Item | Size (MB) | Status | Notes |
| :--- | :--- | :--- | :--- |
| `frontend/` | 1,815.78 MB | Active Application | Includes `node_modules` (1.2 GB) and `.next` cache |
| `backend/` | 354.02 MB | Active Application | Includes `node_modules` (330 MB) and Prisma binaries |
| `content/` | 71.72 MB | **PROTECTED** | Owner notes, unit markdown, notices, backups |
| `scratch/` | 15.94 MB | Removable Leftover | Temp test scripts, screenshots, sample PDFs |
| `node_modules/` (root) | 12.19 MB | Removable Leftover | Root node_modules (sub-packages exist in frontend & backend) |
| `public/` (root) | 4.82 MB | Removable Leftover | 100% duplicate of `frontend/public/covers/` |
| `book designs/` | 2.57 MB | Removable Leftover | Early book design mockups |
| `Nepal BBA Curriculum Guide.pdf` | 0.43 MB | Leftover Reference | Root PDF |
| `scripts/` (root) | 0.05 MB | Root Scripts | Migration & extraction utility scripts |
| `DEPLOYMENT.md` | 0.01 MB | Documentation | Active deployment guide |

### 4.2 Large Tracked Files in Git (> 1 MB)

Git is initialized at `frontend/`. The following 9 files over 1 MB are tracked:

1. `frontend/public/tu-campus.jpg` — **7.13 MB** (High-resolution raw photograph of TU campus)
2. `frontend/public/videos/Comic_logo_intro_animation_ce9d7018_1080p.mp4` — **6.52 MB**
3. `frontend/src/assets/Comic_logo_intro_animation_ce9d7018_1080p.mp4` — **6.52 MB** (*Duplicate*)
4. `frontend/public/videos/Students_studying_on_college_campus_d8cd440d_1080p.mp4` — **5.60 MB**
5. `frontend/src/assets/Students_studying_on_college_campus_d8cd440d_1080p.mp4` — **5.60 MB** (*Duplicate*)
6. `frontend/public/JMC.png` — **4.08 MB** (Uncompressed college flyer/crest)
7. `frontend/public/videos/Animated_logo_reveal_for_BBA_d0a9b72c_1080p.mp4` — **2.09 MB**
8. `frontend/src/assets/Animated_logo_reveal_for_BBA_d0a9b72c_1080p.mp4` — **2.09 MB** (*Duplicate*)
9. `frontend/public/videos/sample.mp4` — **1.08 MB** (Unused sample video)

> [!WARNING]
> Storing raw 1080p MP4 videos both in `public/videos/` and duplicated in `src/assets/` wastes ~14.2 MB in git history. `src/assets/` should be removed in Part 2.

### 4.3 Empty Folders (26 directories)
- `frontend/src/app/dev/font-lab`
- `frontend/src/app/dev/ui-lab`
- `uploads/`
- `uploads/papers`
- `frontend/public/covers/pu/questions`
- `frontend/public/covers/pu/syllabus`
- And 20 other empty subdirectories across unused legacy subject trees.

---

## 5. Protected Items (NEVER REMOVABLE)

The following items were checked and confirmed **STRICTLY PROTECTED**:

- ✅ **All `.env` files**: `backend/.env`, `backend/.env.example`, `backend/.env.test`, `frontend/.env.example`
- ✅ **Prisma Migrations**: `backend/prisma/migrations/*`
- ✅ **Everything under `content/`**: `content/tu/notes/*`, `content/notices/*`, `content/logos/*`, `content/backups/*`, `content/books/*`
- ✅ **Owner's Five Original Book Cover Assets & Templates**: `frontend/src/components/books/OriginalCovers.js`, `GeneratedCoverFace.js`, `templates/TemplateT1.js` through `TemplateT6.js`
- ✅ **Legal Pages**: `/terms`, `/privacy`, `/copyright`, `/about-us`, `/about-bba`
- ✅ **Docs referenced by code**: `frontend/docs/DESIGN_FREEZE.md`, `CONNECT_RULES.md`, `NOTICE_BOARD.md`
- ✅ **The Admin Area**: `frontend/src/app/admin/*`, `frontend/src/components/admin/*`, `backend/src/controllers/admin.*`
- ✅ **All items referenced in Database**: 1,042 unit media assets in `public/notes-media/`, active subject cover images in `public/covers/`, notice board flyer attachments
- ✅ **Package Scripts**: All tools referenced in `package.json` `scripts` blocks

---

## 6. Recommendations for Part 2 Execution

When the user replies **"apply the cleanup"**, Part 2 will execute safely under the following protocol:
1. Ensure the Git working tree is committed.
2. **MOVE (never delete)** approved UNUSED files into `C:\Projects\_cleanup-trash\<date>\` preserving folder structure.
3. Write the exact inventory of moved files to `content/cleanup-moved.md`.
4. Remove approved unused dependency (`pdf-lib` from `backend/package.json`).
5. Run `npm run build` in both `frontend` and `backend` to ensure 0 build breakage.
6. Verify live routes (`/`, `/notes`, subject pages, reader, past-questions, and admin dashboard).
