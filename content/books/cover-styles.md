# BBA Easy Notes - Book Cover Design System & Asset Report

**Document Date:** November 2026  
**Scope:** Design analysis, code architecture review, and catalog style classification for BBA Easy Notes 3D book covers.

---

## 1. Book Design Assets in the Repository

A complete search of the project repository (`book designs/`, `frontend/public/designs/`, `frontend/public/subjects/`, `frontend/src/`) identified all design reference assets and production covers:

### Reference & Moodboard Assets (`book designs/` & `frontend/public/designs/`)
| File Path | File Size | Dimensions | Visual Subject / Concept |
| :--- | :--- | :--- | :--- |
| `book designs/image.png` | 523.2 KB | 461 × 723 | *"Native Invisibility"* by Darrin Collins — Double-exposure silhouette with urban sunset street & chrome typography. Direct inspiration for **FA (Financial Accounting)**. |
| `book designs/image copy.png` / `frontend/public/designs/the-idiot.png` | 491.6 KB | 516 × 737 | *"The Idiot"* by Fyodor Dostoevsky — Profile silhouette with cold St. Petersburg streetscape, quote, and classical roman serif typography. Direct inspiration for **MM (Marketing Management)**. |
| `book designs/image copy 2.png` | 73.5 KB | 305 × 487 | *"Space"* by Olivia Wilson — Pure black backdrop, monochrome hands reaching into light, glowing electric cyan butterflies. Direct inspiration for **BL (Business Law)** noir/cyan styling. |
| `book designs/image copy 3.png` / `frontend/public/designs/cyborgs.png` | 270.8 KB | 365 × 536 | *"Rise of the Cyborgs"* — Yellow background, eye close-up with biometric radar circles, telemetry HUD data and bar charts. Direct inspiration for **E-Commerce & Digital Business**. |
| `frontend/public/designs/puffs-of-sand.png` / `frontend/public/designs/image.png` | 688.9 KB | 508 × 688 | *"Puffs of Sand in the Desert"* by Ben Swanepoel — Textured desert sand dunes, warm terracotta layers, safari vehicle, textured paper grain. Direct inspiration for **POM (Principles of Management)** cinematic warm aesthetic. |
| `frontend/public/designs/sherlock.png` | 421.5 KB | 525 × 752 | *"Sherlock 221B"* — Silhouette of Sherlock Holmes smoking pipe with Westminster/Big Ben double exposure in warm sepia. |
| **`book designs/image copy 4.png` (Newly Added)** | 779.8 KB | 736 × 1149 | *"Beautiful Lies"* by Celine Belle — Rainy night drama with warm amber glowing umbrella illuminating lovers silhouette, wet pavement reflection, organic script calligraphy. **New Template E**. |
| **`book designs/image copy 5.png` (Newly Added)** | 494.7 KB | 1199 × 682 | *Modern UI Card Catalog* — Trio of floating glassmorphic product cards ("Swiss Alps Retreat", "Iceland Cabin", "Tokyo Penthouse") with landscape photography, frosted bottom half, metadata pills, price chips, and rounded white CTA buttons. **New Template F**. |

### Production Subject Cover Assets (`frontend/public/subjects/`)
- Bespoke Full Covers:
  - `pom.jpg` (37.8 KB, 600×400) — Principles of Management full-bleed background.
  - `fa-double-exposure-v1.jpg` / `fa-cover.jpg` (783.4 KB, 848×1264) — Financial Accounting double exposure background.
  - `mm-dark-v1.jpg` (269.3 KB, 800×1200) & `mm-cover-v1.jpg` (1005.9 KB, 848×1264) — Marketing Management dark editorial cover.
  - `ecom-cover-v1.jpg` (101.2 KB, 800×1200) — E-Commerce cyber background.
  - `bl-editorial-cover.jpg` (180.4 KB, 1000×1500) — Business Law editorial noir cover.
- Standard Subject Artwork Images (46 files including `bc.jpg`, `cma.jpg`, `ent.jpg`, `fm.jpg`, `hrm.jpg`, `inv.jpg`, `ir.jpg`, `micro.jpg`, `mis.jpg`, `ob.jpg`, `scm.jpg`, `sm.jpg`, `stats.jpg`, `tax.jpg`, etc.).

---

## 2. Cover Styles Detailed Breakdown

### Style A — Cinematic Novel / Warm Atmospheric Cover
- **Reference Assets:** `puffs-of-sand.png`, `book designs/image copy.png`, `frontend/public/subjects/pom.jpg`
- **Current Production Subject:** *Principles of Management (POM)*
- **Layout & Hierarchy:** Centered academic series badge at the top (`SEMESTER N · BBA Academic Series`); dramatic full-bleed central imagery; title positioned in the bottom third with a two-tier typographic contrast.
- **Typography:** Primary title set in flowing cursive/script (`Alex Brush`, 36px), paired with a heavy italic serif (`Playfair Display`, 23px) and spaced tracking Roman serif (`Cormorant Garamond`, 11px) for semester and metadata.
- **Palette:** Rich espresso, warm dark slate (`#050914`, `#0E1836`), warm amber/gold radial illumination (`#F5B82E`, `#FDE68A`), with high-contrast warm white text.
- **Imagery Treatment:** Full-bleed cinematic photography softened with a central radial amber gradient (`radial-gradient(circle at 50% 35%, rgba(245,184,46,0.2) 0%, rgba(14,24,54,0.65) 55%, rgba(5,9,20,0.95) 100%)`).
- **Texture & Overlays:** Top 96px black gradient fade, bottom 192px dark vignette fade, 12px left hinge shadow.
- **3D & Spine Anatomy:** Left dark slate leather-grained spine with dual gold foil deboss bands (`border-amber-500/40`), stacked paper block on right, interior cream page (`#FDFBF7`) opening 15% on hover.

### Style B — Double-Exposure Metallic Silhouette Cover
- **Reference Assets:** `book designs/image.png` (*Native Invisibility*), `frontend/public/designs/sherlock.png`, `fa-double-exposure-v1.jpg`
- **Current Production Subject:** *Financial Accounting (FA)*
- **Layout & Hierarchy:** Architectural centered symmetry. Top semester label in bold sans-serif with wide 0.4em letter-spacing; dramatic double-exposure silhouette filling the cover; bottom third dominated by a luminous metallic SVG badge.
- **Typography:** Heavy condensed sans-serif (`Bebas Neue`, Impact, Arial Black, 42–44px, font-weight 900) rendered as vector SVG.
- **Palette:** Deep industrial graphite/midnight navy (`#0A0F1E`, `#020617`), brushed platinum/chrome (`#FFFFFF` to `#CBD5E1`), and soft warm flare halo (`#FDE68A`).
- **Imagery Treatment:** Double exposure combining human head/torso silhouette with an urban financial district, skyline, or architectural framework. Blended with multiply and center-ellipse dark vignettes.
- **Texture & Overlays:** Custom vector SVG linear gradients (`#faLuminousChrome`), horizontal flare beam divider (`#faFlareGrad`) with a centered glowing pinhole core dot (`filter: drop-shadow(0 0 6px #FDE68A)`).
- **3D & Spine Anatomy:** Dark slate spine with gold foil accents, dark backing (`#0B0F19`), exposed interior first page with rule lines.

### Style C — Editorial Classic Dark / Fine Literary Noir
- **Reference Assets:** `the-idiot.png`, `book designs/image copy 2.png` (*Space*), `mm-dark-v1.jpg`, `bl-editorial-cover.jpg`
- **Current Production Subjects:** *Marketing Management (MM)* and *Business Law (BL)*
- **Layout & Hierarchy:** High-end editorial publication layout. Top header split into a scholar quote on the left (e.g., Peter Drucker) and semester pill on the right. Large centered all-caps title anchored by a geometric star ornament.
- **Typography:** Classical Roman lapidary serif (`Cinzel`, font-weight 900, letter-spacing 0.2em to 0.38em), accompanied by italic serif quotes (`Cormorant Garamond`) and monospace course code tags.
- **Palette:** 
  - Variant C1 (MM): Midnight charcoal (`#030712`), brushed gold (`#F59E0B`, `#FDE68A`), crisp white.
  - Variant C2 (BL): Pure jet-black (`#000000`), electric cyan/aqua (`#06B6D4`, `#22D3EE`), dark cyan badges (`#083344`).
- **Imagery Treatment:** Moody atmospheric photography (nocturnal urban cityscapes, neoclassical columns, statues) submerged in deep 90% black vertical gradients.
- **Texture & Overlays:** Radial ellipse vignette, gradient divider rules with central 4-point star SVG ornament (`M12 2L15 9L22 12...`).
- **3D & Spine Anatomy:** Standard dark slate spine for MM; pure jet-black spine (`#030304` to `#111115`) with deep dark backing for BL.

### Style D — Cyberpunk / High-Tech Telemetry HUD Cover
- **Reference Assets:** `book designs/image copy 3.png` (*Rise of the Cyborgs*), `frontend/public/designs/cyborgs.png`, `ecom-cover-v1.jpg`
- **Current Production Subject:** *E-Commerce & Digital Business (e-com)*
- **Layout & Hierarchy:** Asymmetric, information-dense technical display. High-impact black sans-serif typography on bright yellow substrate; technical SVG telemetry overlays, circular radar rings, and monospace data readout panels.
- **Typography:** Ultra-bold modern sans-serif (`font-black`, tight negative tracking `-0.01em`), combined with monospace (`font-mono`) telemetry data readouts.
- **Palette:** High-visibility amber yellow (`#FACC15`, `#EAB308`), deep amber-brown backing (`#78350F`), stark black typography and white vector HUD overlays.
- **Imagery Treatment:** Close-up human/digital hybrid photography with high color saturation, overlaid with semi-transparent vector circuit diagrams.
- **Texture & Overlays:** Precision vector SVG layer (viewBox `0 0 340 500`) containing 6 concentric dotted radar reticles, crosshairs, telemetry cards (`CART_ID: #8492`, `GATEWAY: 256-BIT`, `SSL: ENCRYPTED`), and digital bar metrics.
- **3D & Spine Anatomy:** Custom amber/gold hardcover spine (`bg-gradient-to-r from-[#D97706] via-[#FACC15] to-[#EAB308]`), amber back cover, interior sheet.

### Style E — Romantic / Atmospheric Rainlit Silhouette (Newly Added Reference)
- **Reference Asset:** `book designs/image copy 4.png` (*Beautiful Lies* by Celine Belle)
- **Proposed Name:** *Atmospheric Rainlit / Emotive Humanities Template*
- **Layout & Hierarchy:** Spaced author / academic series credit at top center (`CELINE BELLE` -> `BBA ACADEMIC CURRICULUM`); central backlit glowing element in pouring rain; bottom-heavy expressive brush lettering with right-aligned italic closing tagline.
- **Typography:** Expressive white brush script with extended descenders, paired with wide-spaced modern serif capital subheaders and elegant italic body text.
- **Palette:** Atmospheric slate-grey rain backdrop, deep puddle reflections, and an intense warm golden-amber backlight (`#F59E0B`, `#FBBF24`).
- **Imagery Treatment:** Silhouette backlit through rain, umbrellas, street lamps, or glowing windows with vertical raindrops and wet asphalt light streaks.
- **Application in Curriculum:** Tailored for human-centered, psychological, and communicative subjects: *Business Communication (ENG 203)*, *Psychology (PSY 202)*, *Human Resource Management and Technology (MGT 235)*, and *Consumer Behavior (MKM 201)*.

### Style F — Modern Floating Glassmorphic Product Catalog (Newly Added Reference)
- **Reference Asset:** `book designs/image copy 5.png` (Floating UI Retreats & Penthouse showcase)
- **Proposed Name:** *Modern Floating Glassmorphic / Catalog Template*
- **Layout & Hierarchy:** Clean card structure inspired by premium digital product catalogs. Top 55% contains crisp architectural / workplace photography; bottom 45% features a frosted translucent dark acrylic overlay with chip badges (e.g., `Top Rated`, `Core Unit`), title, price/credit display, and a pill-shaped interactive button.
- **Typography:** Clean, geometric neo-grotesque sans-serif (`Inter`, `SF Pro`), bold title (18–20px), medium subtitle (13px), and small uppercase tracking metadata.
- **Palette:** Translucent frosted dark charcoal (`rgba(15, 23, 42, 0.85)` with `backdrop-filter: blur(12px)`), crisp white text, muted slate descriptions (`#94A3B8`), and vibrant white or accent pill CTA buttons.
- **Imagery Treatment:** Crisp, bright architectural interiors, high-tech distribution centers, and clean workspaces with a smooth bottom fade into the glassmorphic container.
- **Application in Curriculum:** Tailored for modern practical, commercial, and operational disciplines: *Operations Management (MGT 205)*, *Supply Chain Management (ISM 205)*, *Services Marketing (MKM 204)*, *Retail Marketing (MKM 209)*, and *Project Management (ISM 204)*.

### Style G — Standard White 3D Hardcover Book (Generic Data-Driven Variant)
- **Implementation in Code:** `NotesCard.js` (lines 684–838)
- **Scope:** Used for all subjects that do not match one of the bespoke keys.
- **Layout & Hierarchy:** Minimalist academic textbook. Crisp white hardcover board (`bg-white`); framed rectangular hero image container (h-36 / h-40) with rounded corners and border; domain pill badge, semester indicator, bold subject title, unit/resource counters, and credit hours.
- **Typography:** Clean system sans-serif (`font-bold`, `text-slate-900`) with medium grey body description.
- **3D & Spine Anatomy:** Left dark slate leather-grained spine with gold foil deboss rings; exposed right page edges; interior first page exposed when front flap swings open ~15% on hover.

---

## 3. Implementation in Code: Architecture & Mapping

### Where Covers are Defined
Covers are controlled across two files in `frontend/src/`:
1. `frontend/src/constants/subjectCovers.js`:
   - Exports `BESPOKE_MATCHERS`: An array of regex matchers mapping subject names/slugs to bespoke cover images (`pom`, `fa`, `mm`, `e-com`, `bl`).
   - Exports `LOCAL_SUBJECT_ARTWORK`: An array mapping 19 common subject names to local images in `public/subjects/`.
   - Exports `resolveSubjectCoverImage()`: Multi-tier fallback function resolving API images, bespoke covers, and local artwork.
2. `frontend/src/components/notes/NotesCard.js`:
   - Contains the full React rendering logic with distinct JSX branches for each bespoke key (`if (bespokeKey === "pom")`, etc.).

### Hardcoded vs Data-Driven
- **The Bespoke Covers (5 today) are HARDCODED in JSX:** Each bespoke style has its own specialized layout branch in `NotesCard.js` containing tailored typography (fonts like *Alex Brush*, *Cinzel*, *Bebas Neue*), SVG graphics, and custom CSS gradients.
- **The White 3D Card (Style G) is DATA-DRIVEN:** It dynamically receives `subject` data, renders standard properties, and fetches imagery via `resolveSubjectCoverImage()`.

### Current Production Subject Assignment
| Bespoke Key | Subject Name | Style Template | Asset Used | Spine Color |
| :--- | :--- | :--- | :--- | :--- |
| `pom` | Principles of Management | Style A (Cinematic Novel) | `/subjects/pom.jpg` | Default Slate |
| `fa` | Financial Accounting | Style B (Double Exposure Chrome) | `/subjects/fa-double-exposure-v1.jpg` | Default Slate |
| `mm` | Marketing Management | Style C (Editorial Classic Dark) | `/subjects/mm-dark-v1.jpg` | Default Slate |
| `e-com` | E-Commerce & Digital Business | Style D (Cyberpunk HUD) | `/subjects/ecom-cover-v1.jpg` | Amber Yellow |
| `bl` | Business Law | Style C Variant (Editorial Noir) | `/subjects/bl-editorial-cover.jpg` | Jet Black |
| *(None)* | All other 74 BBA Subjects | Style G (White 3D Hardcover) | Matched from `LOCAL_SUBJECT_ARTWORK` or fallback icon | Default Slate |
