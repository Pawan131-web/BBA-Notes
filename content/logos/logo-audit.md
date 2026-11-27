# Logo & Institution Audit (Task LG1 — Stage 1)

**Scope:** Read-only audit of all universities and colleges displayed anywhere on the `bbaeasynotes` public frontend. No frontend, backend, or `.env` files were modified in Stage 1.

---

## 1. Inventory of Every University & College on the Public Site

Across the public site, **28 distinct institutions** appear (4 major universities, 3 flagship constituent campuses/schools, and 21 business colleges/campuses). Currently, **only the 4 parent universities** have logo files; the 3 constituent campuses reuse their parent university's SVG logo, and the remaining 21 business colleges render either text badges only or campus photos without logos.

### 1A. Where Universities & Colleges Appear

| Location / Component | Source Data | Items Shown | Logo / Badge Rendered | Rendering Style (Size, `object-fit`, Background, Radius, Filters, Cropping) |
|---|---|---|---|---|
| **Home Universities Marquee — Row 1** ([UniversitySection.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/home/UniversitySection.js#L136-L173)) | `UNIVERSITIES` (4) + `MARQUEE_CAMPUSES` (3) | 7 items (duplicated 2× for seamless infinite loop) | `<Image src={uni.logo} width={38} height={38} />` | Tile: `w-10 h-10 sm:w-11 sm:h-11` (`40×40` / `44×44px`), `rounded-xl`, `bg-white`, `border border-slate-200/70`, `p-1.5` (`6px`). Class: `object-contain max-h-full max-w-full` + `rounded-full` if `isRoundLogo: true`. No filters. |
| **Home Colleges Marquee — Row 2** ([UniversitySection.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/home/UniversitySection.js#L179-L206)) | Hardcoded `collegesList` | 9 business colleges (duplicated 2×) | Text badge only (`PU`, `TU`, `KU/Intl`, `BBA Tech`) | No logo image rendered. Small colored pill badge (`text-[10px] font-bold px-2 py-0.5 rounded-md border`). |
| **`/universities` & `/colleges` — 3D Curved Panorama Carousel** ([TopUniversitiesCurvedSection.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/colleges/TopUniversitiesCurvedSection.js#L181-L226)) | `UNIVERSITIES` (4) + `CAROUSEL_CAMPUSES` (2) | 6 cards | Top-left emblem `<Image src={uni.logo} fill />` + full-card campus photo `<Image src={uni.image} fill />` | Logo tile: `w-8 h-8 sm:w-9 sm:h-9` (`32×32` / `36×36px`), `rounded-xl`, `bg-white/95 backdrop-blur-md`, `p-1` (`4px`), `border border-white/50`. Inner wrapper `relative w-full h-full`; image uses `fill` + `object-contain` + `rounded-full` if `isRoundLogo`. Campus photo uses `object-cover` with dark gradient overlay (`from-slate-950/85`). |
| **`/universities` & `/colleges` — Colleges Scroll Gallery** ([CollegesScrollGallery.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/colleges/CollegesScrollGallery.js#L11-L323)) | Hardcoded `GALLERY_COLLEGES` | 27 cards (4 universities + 3 constituent campuses + 20 colleges) | Campus photos only (no logos) | Cards `240×175` to `350×250px`, `rounded-2xl sm:rounded-3xl`, `object-cover`, tilted `rotate(-3deg..3.2deg)`, dark bottom gradient vignette. |
| **Library Filter Sidebar** ([BookSpineFilter.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/notes/BookSpineFilter.js#L345-L416)) | `UNIVERSITIES` (4) | 4 universities | Text spine + subject count only | No logo image rendered. Book-spine card buttons (`px-3.5 py-2.5 rounded-xl bg-white` or `bg-yellow` when active). |
| **Resources Filter Sidebar** ([ResourceFilterPanel.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/resources/ResourceFilterPanel.js#L86-L120)) | `UNIVERSITIES` (4) | 4 universities | Radio indicator + text name only | No logo image rendered. Radio buttons in `text-xs`. |
| **Home Hero Search Dropdown** ([HeroSection.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/home/HeroSection.js#L16-L24) & [L343-L370](file:///c:/Projects/bbaeasynotes/frontend/src/components/home/HeroSection.js#L343-L370)) | `All Universities` + `UNIVERSITIES` (4) | 5 options | Text abbreviation badge (`ALL`, `TU`, `PU`, `KU`, `PuU`) | No logo image rendered. Badge container `w-8 h-7 rounded-lg bg-white/10 border border-white/20`. |
| **About BBA Strip** ([BbaInfoSection.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/bba-info/BbaInfoSection.js#L384-L425)) | Hardcoded 4 logos + 5 text names | 4 university logos + 5 college names | `<Image fill />` for 4 university logos | Container opacity/filter: `opacity-75 grayscale hover:grayscale-0`. TU & KU: `w-8 h-8 relative`, no background/radius, `object-contain`. **PU & Purbanchal:** `w-8 h-8 relative rounded-full overflow-hidden` with **`object-cover`** (causes cropping!). Colleges (`KUSOM`, `Apex College`, `Ace Institute`, `Thames`, `KCM`) rendered as plain uppercase text separated by `•`. |
| **Results Portal — University Desks** ([ResultsPortalClient.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/results/ResultsPortalClient.js#L258-L286)) | `UNIVERSITIES` (4) | 4 university cards | `<Image src={uni.logo} width={44} height={44} />` | Tile: `w-14 h-14` (`56×56px`), `rounded-2xl`, `bg-slate-50`, `border border-slate-100`, `p-2` (`8px`). Image: `max-w-full max-h-full object-contain` + `rounded-full` if `isRoundLogo`. Also renders 8 campus/marksheet mosaic photos (`object-cover`). |
| **Results Portal — Official Sources List** ([OfficialSourcesList.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/results/OfficialSourcesList.js#L36-L63)) | `UNIVERSITIES` (4) | 4 university cards | `<Image src={uni.logo} width={40} height={40} />` | Tile: `w-12 h-12` (`48×48px`), `rounded-xl`, `bg-white/10` (translucent over dark `bg-slate-900/60`), `p-1.5` (`6px`), `border border-white/10`, `overflow-hidden`. Image: `max-w-full max-h-full object-contain` + `rounded-full` if `isRoundLogo`. |
| **Footer** ([Footer.js](file:///c:/Projects/bbaeasynotes/frontend/src/components/Footer.js#L271-L279)) | Hardcoded `universityLinks` | 4 universities | Text links only | No logos rendered. |

---

### 1B. Complete Institution Registry (28 Distinct Institutions)

| # | Displayed Name | Slug / ID | Group | Current `logo` Path | Photo Path (Carousel / Gallery) | Shown In |
|---|---|---|---|---|---|---|
| 1 | Tribhuvan University | `tribhuvan-university` | University | `/tu-logo.svg` | `/universities/tu-hd.jpg` | `UNIVERSITIES`, Marquee, 3D Carousel, Gallery, Sidebars, Hero, About BBA, Results, Footer |
| 2 | Pokhara University | `pokhara-university` | University | `/pu-logo.jpg` | `/universities/pu-hd.jpg` | `UNIVERSITIES`, Marquee, 3D Carousel, Gallery, Sidebars, Hero, About BBA, Results, Footer |
| 3 | Kathmandu University | `kathmandu-university` | University | `/ku-logo.svg` | `/universities/ku-hd.jpg` | `UNIVERSITIES`, Marquee, 3D Carousel, Gallery, Sidebars, Hero, About BBA, Results, Footer |
| 4 | Purbanchal University | `purbanchal-university` | University | `/purbanchal-logo.png` | `/universities/purbanchal-hd.jpg` | `UNIVERSITIES`, Marquee, 3D Carousel, Gallery, Sidebars, Hero, About BBA, Results, Footer |
| 5 | KUSOM | `kusom` (slug `kathmandu-university`) | Constituent School | `/ku-logo.svg` *(shared)* | `/universities/kusom-hd.jpg` | `MARQUEE_CAMPUSES`, `CAROUSEL_CAMPUSES`, Gallery, About BBA (text) |
| 6 | Shanker Dev Campus | `sdc` (slug `tribhuvan-university`) | Constituent Campus | `/tu-logo.svg` *(shared)* | `/universities/sdc-hd.jpg` | `MARQUEE_CAMPUSES`, `CAROUSEL_CAMPUSES`, Gallery, Results mosaic |
| 7 | Public Youth Campus | `pyc` (slug `tribhuvan-university`) | Constituent Campus | `/tu-logo.svg` *(shared)* | `/colleges/pyc.jpg` | `MARQUEE_CAMPUSES`, Gallery |
| 8 | Apex College | `apex` | Business College | *None* (`PU` badge) | `/colleges/apex.jpg` | Marquee Row 2, Gallery, About BBA (text) |
| 9 | Ace Institute of Management | `ace` | Business College | *None* (`PU` badge) | `/colleges/ace.jpg` | Marquee Row 2, Gallery, About BBA (text as "Ace Institute") |
| 10 | Thames International College | `thames` | Business College | *None* (`TU` badge) | `/colleges/thames.jpg` | Marquee Row 2, Gallery, About BBA (text as "Thames") |
| 11 | Kathmandu College of Management | `kcm` | Business College | *None* (`KU/Intl` badge) | *None* | Marquee Row 2, About BBA (text as "KCM") |
| 12 | King's College | `kings` | Business College | *None* (`BBA Tech` badge) | `/colleges/kings.jpg` | Marquee Row 2, Gallery |
| 13 | Quest International College | `quest` | Business College | *None* (`PU` badge) | `/colleges/quest.jpg` | Marquee Row 2, Gallery |
| 14 | DAV College of Management | `dav` | Business College | *None* (`TU` badge) | `/colleges/dav.jpg` | Marquee Row 2, Gallery |
| 15 | SAIM College | `saim` | Business College | *None* (`PU` badge) | `/colleges/saim.jpg` | Marquee Row 2, Gallery |
| 16 | Uniglobe College | `uniglobe` | Business College | *None* (`PU` badge) | `/colleges/uniglobe.jpg` | Marquee Row 2, Gallery |
| 17 | Janapriya Multiple Campus | `jmc` | Business Campus | *None* | `/JMC.png` | Gallery only |
| 18 | Little Angels' College of Management | `lacm` | Business College | *None* | `/colleges/lacm.jpg` | Gallery only |
| 19 | St. Xavier's College | `stxaviers` | Business College | *None* | `/colleges/stxaviers.jpg` | Gallery only |
| 20 | KIST College | `kist` | Business College | *None* | `/colleges/kist.jpg` | Gallery only |
| 21 | Nepal Commerce Campus | `ncc` | Constituent Campus | *None* | `/colleges/ncc.jpg` | Gallery only |
| 22 | Kathmandu Model College | `kmc` | Business College | *None* | `/colleges/kmc.jpg` | Gallery only |
| 23 | Prime College | `prime` | Business College | *None* | `/colleges/prime.jpg` | Gallery only |
| 24 | Boston International College | `boston` | Business College | *None* | `/colleges/boston.jpg` | Gallery only |
| 25 | NCCS College | `nccs` | Business College | *None* | `/colleges/nccs.jpg` | Gallery only |
| 26 | Prithvi Narayan Campus | `pnc` | Constituent Campus | *None* | `/colleges/pnc.jpg` | Gallery only |
| 27 | Patan Multiple Campus | `patan` | Constituent Campus | *None* | `/colleges/patan.jpg` | Gallery only |
| 28 | Padmakanya Multiple Campus | `padmakanya` | Constituent Campus | *None* | `/colleges/padmakanya.jpg` | Gallery only |

---

## 2. File Inspection & Flagged Problems

### 2A. Current Logo Files

| File Path | Format | Pixel Size / ViewBox | Aspect Ratio | Transparency | File Size | Visual Authenticity |
|---|---|---|---|---|---|---|
| `frontend/public/tu-logo.svg` | SVG (vector, 7 `<path>` elements, no embedded raster) | `viewBox="0 0 290 342.6"` (`width="290"`, `height="342.6"`) | **0.846** (Portrait ~5:6) | **Yes** (transparent background) | 98,733 B (96.4 KB) | Authentic TU star seal (*Tribhuvan University · Kathmandu, Nepal · 1956/1959 A.D.*). |
| `frontend/public/pu-logo.jpg` | JPEG | `331 × 301` px | **1.100** (Slightly landscape) | **No** (opaque `#FFFFFF` background across corners) | 198,660 B (194.0 KB) | Authentic PU emblem (*पोखरा विश्वविद्यालय · २०५४ / 1997 · POKHARA UNIVERSITY* with two hands beneath). |
| `frontend/public/ku-logo.svg` | SVG (vector, 76 elements, no embedded raster) | `viewBox="0 0 200.9693 200.96821"` (`width="316.227766"`, `height="316.227766"`) | **1.000** (Square) | **Yes** (transparent outside scalloped circle) | 37,556 B (36.7 KB) | Authentic KU scalloped seal (*काठमाडौँ विश्वविद्यालय · KATHMANDU UNIVERSITY · २०४८ - 1991*). |
| `frontend/public/purbanchal-logo.png` | PNG (RGBA) | `317 × 318` px | **0.997** (Square) | **Yes** (`hasAlpha: true`, corners `alpha = 0`) | 54,166 B (52.9 KB) | Authentic Purbanchal circular seal (*पूर्वाञ्चल विश्वविद्यालय · गोठगाउँ, मोरङ, नेपाल · २०५२ / 1995*). |

### 2B. Flagged Logo Problems

1. **Cropping by `object-cover` + circle mask (`BbaInfoSection.js`):**
   - `BbaInfoSection.js` lines 393–394 (`pu-logo.jpg`) and 407–408 (`purbanchal-logo.png`) render inside `rounded-full overflow-hidden` with **`object-cover`** instead of `object-contain`. For `pu-logo.jpg` (`331×301`, `1.100` AR, non-circular outer lettering + protruding bottom hands & top star tip), `object-cover` + `rounded-full` clips the outer Devanagari/English lettering and hands.
2. **Incorrect `isRoundLogo: true` mask on `pokhara-university` (`universities.js`):**
   - `pu-logo.jpg` is **not circular** (`1.100` AR, protruding star apex at top, wide text arc on left/right, hands below). Setting `isRoundLogo: true` applies `rounded-full` in `UniversitySection`, `TopUniversitiesCurvedSection`, `OfficialSourcesList`, and `ResultsPortalClient`. Meanwhile, `ku-logo.svg` IS a circle (`1.000` AR) yet has `isRoundLogo: false`.
3. **Opaque white box clashing with tinted/translucent tiles (`pu-logo.jpg`):**
   - Because `pu-logo.jpg` is a JPEG with solid white `#FFFFFF` corners:
     - In `OfficialSourcesList.js`, the logo tile background is `bg-white/10` (translucent dark navy `#171F32`-ish), so `pu-logo.jpg` shows an unblended bright white block/disc while `tu-logo.svg`, `ku-logo.svg`, and `purbanchal-logo.png` sit cleanly on the glass tile.
     - In `ResultsPortalClient.js`, the tile background is `bg-slate-50` (`#F8FAFC`), slightly darker than the JPEG's `#FFFFFF` box.
   - Also `pu-logo.jpg` is `198.7 KB` for a `331×301` raster JPEG (bloated file size, likely embedded metadata or max quality).
4. **Intrinsic `width`/`height` HTML attribute aspect ratio mismatch (`tu-logo.svg` & `pu-logo.jpg`):**
   - `UniversitySection.js` sets `width={38} height={38}` (`1:1`), `OfficialSourcesList.js` sets `width={40} height={40}`, `ResultsPortalClient.js` sets `width={44} height={44}` for all logos regardless of `tu-logo.svg`'s true `290:342.6` (`0.846`) or `pu-logo.jpg`'s `331:301` (`1.100`) ratio. CSS `object-contain` prevents visual stretching in current flex tiles, though explicit natural dimensions/aspect ratios should match the file.
5. **Same logo file reused for multiple distinct institutions:**
   - `/ku-logo.svg` is used for **both** `Kathmandu University` AND `KUSOM` (marquee + carousel).
   - `/tu-logo.svg` is used for **Tribhuvan University**, **Shanker Dev Campus**, AND **Public Youth Campus**.
6. **Grayscale filter in `BbaInfoSection.js`:**
   - All 4 university logos in `BbaInfoSection.js` (line 384) have `opacity-75 grayscale hover:grayscale-0` applied.
7. **21 institutions have NO logo file at all** (see Section 4).

> **Side Audit Note — Campus Photos (`CollegesScrollGallery.js`):** While inspecting all assets in `frontend/public/`, MD5 hashing revealed that several college campus *photos* in `frontend/public/colleges/` and `frontend/public/universities/` are byte-identical (or near-identical) duplicates used across different institutions:
> - Hash `aaa053ed7c` (112,776 B): used for `purbanchal-campus.jpg`, `universities/pu-campus.jpg`, `colleges/pyc.jpg`, and `colleges/kist.jpg`.
> - Hash `cccf7bf303` (95,051 B): used for `pu-campus.jpg` and `universities/tu-campus.jpg` (with `colleges/thames.jpg` at 95,070 B and `colleges/lacm.jpg` at 95,049 B showing identical pixel corner samples).
> - Hash `3be8788d72` (90,543 B): used for `universities/purbanchal-campus.jpg` and `colleges/ncc.jpg` (with `colleges/nccs.jpg` at 90,529 B showing identical corner samples).
> - Hash `62ffd77951` (105,283 B): used for `universities/ku-campus.jpg` and `colleges/stxaviers.jpg`.
> - `colleges/apex.jpg` (105,000 B) and `colleges/prime.jpg` (105,013 B) have identical dimensions (`800×1200`) and near-identical pixel corner samples (`[181,186,180]`, `[229,229,227]`), and match `universities/kusom-hd.jpg` (`1200×1800`).
> - `colleges/ace.jpg` (76,818 B) and `colleges/kings.jpg` (76,809 B) have identical dimensions (`800×534`) and identical corner samples (`[152,138,103]`, `[201,194,166]`).
> - `colleges/quest.jpg` (70,980 B) and `colleges/pnc.jpg` (70,994 B) have identical dimensions (`800×498`) and identical corner samples (`[73,93,68]`, `[118,123,101]`).

---

## 3. Search Results & Proposed Mapping

Searched all directories in `c:\Projects\bbaeasynotes` (`content/`, `frontend/public/`, `frontend/src/assets/`, `public/`, `book designs/`, `uploads/`) for image formats (`*.png`, `*.jpg`, `*.jpeg`, `*.webp`, `*.svg`, `*.ico`, `*.avif`).
- No separate `logos/`, `colleges/` (logos), or `universities/` logo archive exists in `content/` or elsewhere in the repository.
- Only 4 authentic institutional logos were found (`frontend/public/tu-logo.svg`, `frontend/public/pu-logo.jpg`, `frontend/public/ku-logo.svg`, `frontend/public/purbanchal-logo.png`).

| Slug | Institution | Current File | Proposed File | Dimensions Comparison | Confidence | Status / Notes |
|---|---|---|---|---|---|---|
| `tribhuvan-university` | Tribhuvan University | `/tu-logo.svg` | `frontend/public/tu-logo.svg` | Vector `290×342.6` (same file) | **high** | Authentic TU emblem SVG; transparent background. |
| `pokhara-university` | Pokhara University | `/pu-logo.jpg` | `frontend/public/pu-logo.jpg` | `331×301` px JPEG (same file) | **medium** | Authentic PU emblem, but opaque `#FFFFFF` JPEG background clashes with non-white tiles and current `isRoundLogo: true` + `object-cover` clips edges/hands. Confirm whether to keep on a white tile (`isRoundLogo: false`) or supply transparent PNG/SVG. |
| `kathmandu-university` | Kathmandu University | `/ku-logo.svg` | `frontend/public/ku-logo.svg` | Vector `316.2×316.2` (`viewBox 200.97×200.97`, same file) | **high** | Authentic KU emblem SVG; circular transparent-corner crest. |
| `purbanchal-university` | Purbanchal University | `/purbanchal-logo.png` | `frontend/public/purbanchal-logo.png` | `317×318` px PNG (same file) | **high** | Authentic transparent PNG; circular crest (`isRoundLogo: true` appropriate, but fix `object-cover` in `BbaInfoSection.js`). |
| `kusom` | KUSOM | `/ku-logo.svg` *(shared)* | *None found* | Candidate: `frontend/public/ku-logo.svg` (`316.2×316.2`) | **low** | **UNRESOLVED.** No dedicated KUSOM logo exists; currently shares KU's SVG. Clarify whether to reuse KU crest or provide a KUSOM logo. |
| `sdc` | Shanker Dev Campus | `/tu-logo.svg` *(shared)* | *None found* | Candidate: `frontend/public/tu-logo.svg` (`290×342.6`) | **low** | **UNRESOLVED.** No dedicated SDC logo exists; currently shares TU's SVG. Clarify whether to reuse TU crest or provide an SDC logo. |
| `pyc` | Public Youth Campus | `/tu-logo.svg` *(shared)* | *None found* | Candidate: `frontend/public/tu-logo.svg` (`290×342.6`) | **low** | **UNRESOLVED.** No dedicated PYC logo exists; currently shares TU's SVG. Clarify whether to reuse TU crest or provide a PYC logo. |
| *All 21 business colleges* | Apex, Ace, Thames, KCM, King's, Quest, DAV, SAIM, Uniglobe, JMC, LACM, St. Xavier's, KIST, NCC, KMC, Prime, Boston, NCCS, PNC, Patan, Padmakanya | *None* | *None found* | N/A | **low** | **UNRESOLVED.** No logo files exist anywhere in the project for any of these 21 colleges (only campus photos exist for 20 of them; KCM has neither). Clarify if logo tiles will be provided or if badge/initials fallback remains. |

---

## 4. Institutions With No Logo File At All

### 4A. No Logo File & No Logo Currently Assigned (21 Colleges)
1. **Apex College** (`apex`)
2. **Ace Institute of Management** (`ace`)
3. **Thames International College** (`thames`)
4. **Kathmandu College of Management** (`kcm`)
5. **King's College** (`kings`)
6. **Quest International College** (`quest`)
7. **DAV College of Management** (`dav`)
8. **SAIM College** (`saim`)
9. **Uniglobe College** (`uniglobe`)
10. **Janapriya Multiple Campus** (`jmc`)
11. **Little Angels' College of Management** (`lacm`)
12. **St. Xavier's College** (`stxaviers`)
13. **KIST College** (`kist`)
14. **Nepal Commerce Campus** (`ncc`)
15. **Kathmandu Model College** (`kmc`)
16. **Prime College** (`prime`)
17. **Boston International College** (`boston`)
18. **NCCS College** (`nccs`)
19. **Prithvi Narayan Campus** (`pnc`)
20. **Patan Multiple Campus** (`patan`)
21. **Padmakanya Multiple Campus** (`padmakanya`)

### 4B. No Campus-Specific Logo File (Reuses Parent University Crest — 3 Campuses)
1. **KUSOM** (`kusom`) — reuses `/ku-logo.svg`
2. **Shanker Dev Campus** (`sdc`) — reuses `/tu-logo.svg`
3. **Public Youth Campus** (`pyc`) — reuses `/tu-logo.svg`

---

## 5. Factual Claims Requiring Owner Verification (Untouched)

All factual claims below were read directly from existing code/JSON and left completely unchanged for owner review.

### 5A. Universities (`src/constants/universities.js`, `BbaInfoSection.js`, `ResultsPortalClient.js`, `content/universities.json`)

| Institution | File(s) | Factual Claims Shown | Verification Flag |
|---|---|---|---|
| **Tribhuvan University** | `universities.js`, `BbaInfoSection.js`, `ResultsPortalClient.js`, `content/universities.json` | `est`: `"Est. 1959"`; `description`: `"Est. 1959 · 60+ BBA Colleges"`; `carouselSubline`: `"60+ BBA Colleges · CMAT Entrance"`; `BbaInfoSection`: `"Faculty of Management (FOM) · Requires CMAT Entrance"`, `"Central Campus Kirtipur · Constituent & Affiliated Colleges"`; `ResultsPortalClient`: `"Faculty of Management (FOM) Office of the Dean"`, `"Balkhu, Kathmandu"`, SMS code `"BBA <Roll_No> to 33624"`; `content/universities.json`: `"Public university in Nepal offering a four-year, eight-semester Bachelor of Business Administration (BBA) program under the Faculty of Management."` | Verify **"60+ BBA Colleges"** count and SMS shortcode **33624** accuracy. |
| **Pokhara University** | `universities.js`, `BookSpineFilter.js`, `BbaInfoSection.js`, `ResultsPortalClient.js`, `content/universities.json` | `est`: `"Est. 1997"`; `description`: `"Est. 1997 · 40+ Business Schools"`; `carouselSubline`: `"40+ Business Schools · PU Entrance"`; `BookSpineFilter`: `"39 Subjects"` (General) / `"36 Subjects"` (Finance); `BbaInfoSection`: `"Faculty of Management Studies (FMS) · Requires PU Entrance"`, `"Dhungepatan, Pokhara"`; `ResultsPortalClient`: `"Office of the Controller of Examinations"`, `"Dhungepatan, Pokhara"`. | Verify **"40+ Business Schools"** count; note subject counts (`39`/`36`) vs API `subjectCount: 44`. |
| **Kathmandu University** | `universities.js`, `BbaInfoSection.js`, `ResultsPortalClient.js`, `content/universities.json` | `est`: `"Est. 1991"`; `description`: `"Est. 1991 · KUSOM & Affiliated"`; `carouselSubline`: `"KUSOM & Premier Centers · KUMAT"`; `BbaInfoSection`: `"Kathmandu University School of Management (KUSOM)"`, `"Balkumari, Lalitpur · Requires KUMAT Entrance Exam"`; `ResultsPortalClient`: `"Controller of Examinations / KUSOM"`, `"Balkumari, Lalitpur"`; `CollegesScrollGallery`: `"Dhulikhel, Kavre"`. | Verify KU main campus vs KUSOM location distinctions (`Dhulikhel, Kavre` vs `Balkumari, Lalitpur`) and whether KU offers BBA through affiliated colleges beyond KUSOM/KCM/LACM. |
| **Purbanchal University** | `universities.js`, `BbaInfoSection.js`, `ResultsPortalClient.js`, `CollegesScrollGallery.js`, `content/universities.json` | `est`: `"Est. 1993"`; `description`: `"Est. 1993 · 30+ Affiliated Centers"`; `carouselSubline`: `"30+ Regional Centers · University Entrance"`; `BbaInfoSection`: `"Main Campus, Biratnagar · Constituent & Affiliated Campuses"`; `ResultsPortalClient`: `"FMS Examination Management Division"`, `"Pushpalal Chowk, Biratnagar"`; `CollegesScrollGallery`: `"Biratnagar"`. | **Discrepancy on logo itself:** `purbanchal-logo.png` reads **`२०५२ / 1995`** & **`Gothgaun, Morang, Nepal`**, whereas constants say **`Est. 1993`** & **`Biratnagar`**. Also verify **"30+ Affiliated Centers / Regional Centers"**. |

### 5B. Constituent Campuses & Colleges (`universities.js`, `UniversitySection.js`, `CollegesScrollGallery.js`)

| Institution | File(s) | Affiliation / Badge | Location Claimed | Other Factual Claims |
|---|---|---|---|---|
| **KUSOM** | `universities.js`, `CollegesScrollGallery.js` | KU (`School of Management`) | `"Balkumari, Lalitpur"` | `est`: `"Est. 1993"`; `description`: `"Balkumari, Lalitpur · Premier BBA"`; `carouselSubline`: `"Executive BBA Hub · KUMAT & GD"` |
| **Shanker Dev Campus** | `universities.js`, `CollegesScrollGallery.js` | TU (`Constituent Campus`, `SDC - TU`, `TU Flagship`) | `"Putalisadak, Kathmandu"` / `"Putalisadak"` | `est`: `"Est. 1951"`; `description`: `"Putalisadak · Central Management"`; `carouselSubline`: `"Flagship TU Campus · Top CMAT Cut-off"` (Verify `"Est. 1951"` — Nepal Commerce College / Shanker Dev merger history). |
| **Public Youth Campus** | `universities.js`, `CollegesScrollGallery.js` | TU (`Constituent Campus`) | `"Dhobichaur, Kathmandu"` | `description`: `"Dhobichaur, Kathmandu · TU"` |
| **Apex College** | `UniversitySection.js`, `CollegesScrollGallery.js` | `"Pokhara University"` (`PU`) | `"Mid-Baneshwor, Kathmandu"` | — |
| **Ace Institute of Management** | `UniversitySection.js`, `CollegesScrollGallery.js` | `"Pokhara University"` (`PU`) | `"Sinamangal, Kathmandu"` | Verify current campus address (`New Baneshwor` vs `Sinamangal`). |
| **Thames International College** | `UniversitySection.js`, `CollegesScrollGallery.js` | `"Tribhuvan University"` (`TU`) | `"Old Baneshwor, Kathmandu"` | — |
| **Kathmandu College of Management** | `UniversitySection.js` | `"KCM · Siam University"` (`KU/Intl`) | `"Gwarko, Lalitpur"` | **Verify affiliation/location:** badge says `KU/Intl` alongside `Siam University` and links to `/notes?university=kathmandu-university`; verify current KU vs Siam University affiliation & address (`Gwarko` vs `Satdobato`). |
| **King's College** | `UniversitySection.js`, `CollegesScrollGallery.js` | `"Westcliff University"` (`BBA Tech`) | `"Babarmahal, Kathmandu"` | Links to `/universities`; verify current program title/badge `BBA Tech` & Westcliff affiliation. |
| **Quest International College** | `UniversitySection.js`, `CollegesScrollGallery.js` | `"Pokhara University"` (`PU`) | `"Gwarko, Lalitpur"` | — |
| **DAV College of Management** | `UniversitySection.js`, `CollegesScrollGallery.js` | `"Tribhuvan University"` (`TU`) | `"Bhanimandal, Lalitpur"` | Verify exact address (`Jawalakhel` / `Dhobighat` / `Bhanimandal`). |
| **SAIM College** | `UniversitySection.js`, `CollegesScrollGallery.js` | `"Pokhara University"` (`PU`) | `"Old Baneshwor, Kathmandu"` | — |
| **Uniglobe College** | `UniversitySection.js`, `CollegesScrollGallery.js` | `"Pokhara University"` (`PU`) | `"New Baneshwor, Kathmandu"` | Verify current campus location (`New Baneshwor` vs `Kamaladi`). |
| **Janapriya Multiple Campus** | `CollegesScrollGallery.js` | *(none shown)* | `"Simalchaur, Pokhara"` | Card header says `"27 Premier Colleges & Universities in Nepal"`. |
| **Little Angels' College of Management** | `CollegesScrollGallery.js` | *(none shown)* | `"Hattiban, Lalitpur"` | — |
| **St. Xavier's College** | `CollegesScrollGallery.js` | *(none shown)* | `"Maitighar, Kathmandu"` | Note: Verify whether St. Xavier's offers BBA (vs BIM/BBS/BSc CSIT — St. Xavier's TU management undergraduate is famously BIM/BBS rather than BBA). |
| **KIST College** | `CollegesScrollGallery.js` | *(none shown)* | `"Kamalpokhari, Kathmandu"` | — |
| **Nepal Commerce Campus** | `CollegesScrollGallery.js` | *(none shown)* | `"Minbhawan, Kathmandu"` | — |
| **Kathmandu Model College** | `CollegesScrollGallery.js` | *(none shown)* | `"Balkumari, Lalitpur"` | Verify location (`Balkumari, Lalitpur` vs `Bagbazar, Kathmandu`). |
| **Prime College** | `CollegesScrollGallery.js` | *(none shown)* | `"Khusibu, Kathmandu"` | Verify whether Prime offers BBA (TU BIM/BBA/BBS). |
| **Boston International College** | `CollegesScrollGallery.js` | *(none shown)* | `"Bharatpur, Chitwan"` | — |
| **NCCS College** | `CollegesScrollGallery.js` | *(none shown)* | `"Paknajol, Kathmandu"` | Verify whether NCCS offers BBA (vs BHM/BIM/BBM/BSc CSIT). |
| **Prithvi Narayan Campus** | `CollegesScrollGallery.js` | *(none shown)* | `"Bagar, Pokhara"` | — |
| **Patan Multiple Campus** | `CollegesScrollGallery.js` | *(none shown)* | `"Patandhoka, Lalitpur"` | — |
| **Padmakanya Multiple Campus** | `CollegesScrollGallery.js` | *(none shown)* | `"Bagbazar, Kathmandu"` | — |

---

## 6. Stage 2 Implementation Summary (Completed)

1. **Official Asset Acquisition & Optimization:**
   - Acquired authentic vector SVGs and high-resolution official crests for all 28 institutions directly from their official domains.
   - Resized all rasters exceeding 600px width with `sharp` preserving natural aspect ratios without distortion or upscaling.
   - Stored all standardized logo assets under `frontend/public/logos/<slug>.<ext>`.
   - Sourced clean vector `pokhara-university.svg` to eliminate the white-box JPEG issue and circular clipping.
2. **Rendering & Component Corrections:**
   - Fixed `pokhara-university` in `frontend/src/constants/universities.js`: set `isRoundLogo: false` and updated path to `/logos/pokhara-university.svg`.
   - Fixed `MARQUEE_CAMPUSES` and `CAROUSEL_CAMPUSES`: assigned individual authentic logos to `kusom`, `sdc`, and `pyc`.
   - Fixed `BbaInfoSection.js`: removed `rounded-full overflow-hidden` and `object-cover` from Pokhara University and Purbanchal University, switching them to `object-contain` in standard flex tiles.
   - Added `COLLEGE_LOGOS` dictionary to `universities.js` and added logo thumbnail tiles to `collegesList` in `UniversitySection.js` (Row 2 marquee).
3. **Machine-Readable Mapping:**
   - Updated `content/logos/logo-mapping.json`: marked all 28 institutions with their `approvedFile`, verified dimensions, aspect ratios, transparency, and `status: "APPROVED"`.
