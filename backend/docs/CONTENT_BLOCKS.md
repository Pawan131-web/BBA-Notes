# Content Blocks Reference

This document defines the content blocks managed through `bbaeasynotes` backend API.
Content blocks allow administrators to edit specific copy, links, cards, and FAQs across the public frontend without changing code or redeploying.

---

## Architecture & Storage

- **Storage Table:** Reuses `site_settings` table (`key` VARCHAR PRIMARY KEY, `value` JSONB).
- **Key Namespacing:** All content block keys are prefixed with `content.` (e.g. `content.hero`, `content.studyResources`).
- **Default Fallback:** When a content block has never been modified (or was reset via `DELETE /api/admin/content/:key`), it does not exist as a database row. The frontend continues to render its built-in static default.
- **Envelope Format:**
  - `GET /api/content`: Returns `{ "data": { ... } }` containing only edited/saved blocks. If none were edited, returns `{ "data": {} }`.
  - `GET /api/admin/content/:key`: Returns `{ "data": { ... } }` for saved blocks, or `{ "data": null }` if not customized.
  - `PUT /api/admin/content/:key`: Validates body with strict Zod schema, upserts the record, records an audit log entry with a short summary, and returns `{ "data": { "key": ..., "value": ... } }`.
  - `DELETE /api/admin/content/:key`: Removes the database record (resetting to built-in defaults), records an audit log entry, and returns `{ "data": { "message": "..." } }`.

---

## Validation Constraints

All content block schemas enforce:
1. **Plain text only:** HTML tags (`<...>` regex `/<[^>]*>/i`) are strictly forbidden in all text fields.
2. **Sensible length bounds:**
   - Titles / labels / headings / tags: max 100 characters.
   - Subheadings / descriptions / queries: max 300 characters.
   - Long answers / summaries / paragraphs / policy clauses: max 800 characters.
   - Short badges / IDs / keys / numbers: max 10 to 50 characters.
3. **Array upper bounds:**
   - Card lists: at most 8 items.
   - FAQs: at most 12 items.
   - Link groups: at most 5 groups.
   - Links per group: at most 12 items.
   - Policy / philosophy items: at most 8 items.
   - Highlights / badges: at most 6 items.
4. **URL / Link Validation:**
   - Must be a local path starting with `/` or an `https://` absolute URL.
   - Maximum length: 300 characters.
5. **No unknown fields:** Every schema and nested sub-schema uses strict validation (`.strict()`). Unknown fields are rejected with HTTP 400.

---

## Block Specifications

### 1. `content.hero`
Home page Hero section copy, popular search pills, and slide cards.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `title` | string | Yes | 1-100 chars, no HTML | Main hero headline |
| `subtitle` | string | Yes | 1-300 chars, no HTML | Subtitle paragraph |
| `popularSubjects` | array | Yes | Max 8 items | Search filter pills |
| `popularSubjects[].label` | string | Yes | 1-100 chars, no HTML | Subject pill display text |
| `popularSubjects[].href` | string | Yes | Max 300 chars, path or https | Search query URL |
| `cards` | array | Yes | Max 8 items | Hero feature cards |
| `cards[].id` | string | Yes | 1-50 chars, no HTML | Unique identifier |
| `cards[].title` | string | Yes | 1-100 chars, no HTML | Card title |
| `cards[].description` | string | Yes | 1-300 chars, no HTML | Card description |
| `cards[].image` | string | Yes | Max 300 chars, path or https | Card image path |

#### Default Value
```json
{
  "title": "Everything You Need to Ace BBA, in One Place",
  "subtitle": "Syllabus outlines, chapter notes, past questions, and model papers organized for TU, PU, KU, and Purbanchal University.",
  "popularSubjects": [
    { "label": "Financial Accounting", "href": "/notes?search=Financial+Accounting" },
    { "label": "Principles of Management", "href": "/notes?search=Principles+of+Management" },
    { "label": "Business Statistics", "href": "/notes?search=Business+Statistics" },
    { "label": "Marketing", "href": "/notes?search=Marketing" }
  ],
  "cards": [
    {
      "id": "notes",
      "title": "Chapter Notes",
      "description": "Unit-by-unit concept breakdowns, formula sheets & numerical guides crafted for high GPA.",
      "image": "/slide-welcome.jpg"
    },
    {
      "id": "questions",
      "title": "Past Papers & Solutions",
      "description": "University board exam past questions and model papers organized by semester and subject.",
      "image": "/slide-materials.jpg"
    },
    {
      "id": "syllabus",
      "title": "Syllabus & Exam Routines",
      "description": "Accredited course outlines, credit hour weightings, and real-time university board exam schedules.",
      "image": "/slide-announcement.jpg"
    },
    {
      "id": "colleges",
      "title": "Top Business Colleges",
      "description": "Explore TU, PU, KU, and Purbanchal university BBA programs and study guides.",
      "image": "/bba-careers.jpg"
    },
    {
      "id": "results",
      "title": "Board Results & Ledger",
      "description": "Direct university board gateways and roll number verification for semester results across Nepal.",
      "image": "/results-bg.jpg"
    }
  ]
}
```

---

### 2. `content.studyResources`
Home page Study Resources showcase section.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `tag` | string | Yes | 1-100 chars, no HTML | Pill tag label above heading |
| `title` | string | Yes | 1-100 chars, no HTML | Section headline |
| `cards` | array | Yes | Max 8 items | Resource category cards |
| `cards[].id` | string | Yes | 1-50 chars, no HTML | Card identifier |
| `cards[].title` | string | Yes | 1-100 chars, no HTML | Resource title |
| `cards[].tag` | string | Yes | 1-100 chars, no HTML | Badge tag |
| `cards[].headline` | string | Yes | 1-100 chars, no HTML | Card headline |
| `cards[].subhead` | string | Yes | 1-300 chars, no HTML | Card subheading |
| `cards[].quote` | string | Yes | 1-300 chars, no HTML | Pull quote / review |
| `cards[].badges` | array | Yes | Max 6 strings, 1-50 chars each | Highlight badges |
| `cards[].image` | string | Yes | Max 300 chars, path or https | Card illustration/photo |
| `cards[].imageBadgeTitle` | string | Yes | 1-100 chars, no HTML | Image overlay badge title |
| `cards[].imageBadgeSubtitle` | string | Yes | 1-100 chars, no HTML | Image overlay badge subtitle |
| `cards[].href` | string | Yes | Max 300 chars, path or https | Destination route |
| `cards[].cta` | string | Yes | 1-100 chars, no HTML | Call to action button text |

#### Default Value
```json
{
  "tag": "Study Resources",
  "title": "Real materials. Real results.",
  "cards": [
    {
      "id": "syllabus",
      "title": "Official Syllabus",
      "tag": "Accredited Outlines",
      "headline": "TU, PU, KU & Purbanchal Curricula",
      "subhead": "Know exactly what's on the exam before you start studying.",
      "quote": "\"Having the exact credit weightings saved me weeks of unfocused study.\"",
      "badges": ["100% Verified", "All Semesters", "Official Formats"],
      "image": "/study-syllabus.png",
      "imageBadgeTitle": "Syllabus Breakdown",
      "imageBadgeSubtitle": "Updated for 2024-2026",
      "href": "/resources/syllabus",
      "cta": "Browse Syllabus"
    },
    {
      "id": "notes",
      "title": "Chapter Notes",
      "tag": "High-Yield Notes",
      "headline": "Unit-by-Unit Handcrafted Summaries",
      "subhead": "Clear definitions, key frameworks, and step-by-step numerical formulas.",
      "quote": "\"Scored 3.8 GPA in Business Statistics thanks to these formula guides.\"",
      "badges": ["Full Units", "Step-by-Step Numericals", "Revision Notes"],
      "image": "/study-notes.png",
      "imageBadgeTitle": "Handcrafted Notes",
      "imageBadgeSubtitle": "Peer-reviewed by toppers",
      "href": "/notes",
      "cta": "Read Notes"
    },
    {
      "id": "past_papers",
      "title": "Past Questions",
      "tag": "Board Exams",
      "headline": "Real University Question Papers",
      "subhead": "Analyze repeating question patterns across 5+ years of board examinations.",
      "quote": "\"Almost 70% of the long questions followed the past 3 years' pattern.\"",
      "badges": ["5+ Years Archive", "TU / PU / KU / PoU", "Downloadable"],
      "image": "/study-questions.png",
      "imageBadgeTitle": "Board Question Papers",
      "imageBadgeSubtitle": "Organized by year",
      "href": "/resources/past-questions",
      "cta": "View Past Papers"
    },
    {
      "id": "model_papers",
      "title": "Model Papers",
      "tag": "Exam Readiness",
      "headline": "Official & College Practice Sets",
      "subhead": "Timed practice exams with suggested marks breakdown and answers.",
      "quote": "\"Practicing with model papers made the 3-hour exam feel routine.\"",
      "badges": ["Standard Marking Scheme", "Faculty Curated", "Exam Simulation"],
      "image": "/study-model.png",
      "imageBadgeTitle": "Model Question Papers",
      "imageBadgeSubtitle": "Full format practice",
      "href": "/resources/model-questions",
      "cta": "Practice Model Papers"
    },
    {
      "id": "books",
      "title": "Reference Books",
      "tag": "Recommended Texts",
      "headline": "Curated Textbook & Author Guide",
      "subhead": "Recommended standard references by university departments and syllabus.",
      "quote": "\"Finally found the exact Indian and international editions recommended by TU.\"",
      "badges": ["Authoritative Editions", "Subject-Wise", "Direct References"],
      "image": "/study-books.png",
      "imageBadgeTitle": "Standard Textbooks",
      "imageBadgeSubtitle": "University recommended",
      "href": "/books",
      "cta": "Explore Books"
    }
  ]
}
```

---

### 3. `content.bbaGlance`
"BBA at a glance" overview section on the home page.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `heading` | string | Yes | 1-100 chars, no HTML | Section headline |
| `description` | string | Yes | 1-300 chars, no HTML | Section summary |
| `image` | string | Yes | Max 300 chars, path or https | 3D illustration asset |
| `items` | array | Yes | Max 8 items | Key overview metrics/cards |
| `items[].key` | string | Yes | 1-50 chars, no HTML | Item identifier |
| `items[].label` | string | Yes | 1-100 chars, no HTML | Stat title / label |
| `items[].subtitle` | string | Yes | 1-100 chars, no HTML | Subtitle / meta |
| `items[].description` | string | Yes | 1-300 chars, no HTML | Detailed description |
| `items[].icon` | string | Yes | 1-50 chars, no HTML | Icon identifier (`calendar`, `book`, `briefcase`, `trend`) |
| `items[].href` | string | Yes | Max 300 chars, path or https | Navigation link |
| `items[].hasActionArrow`| boolean | No | Optional, defaults to false | Show action arrow |

#### Default Value
```json
{
  "heading": "BBA at a glance",
  "description": "4 years, 8 semesters, 120+ credit hours. Everything you need to know about the Bachelor of Business Administration in Nepal.",
  "image": "/bba-3d-asset.png",
  "items": [
    {
      "key": "duration",
      "label": "4 Years · 8 Semesters",
      "subtitle": "Full-Time Degree",
      "description": "120+ credit hours covering core business, management science, analytics, and leadership.",
      "icon": "calendar",
      "href": "/about-bba#duration",
      "hasActionArrow": false
    },
    {
      "key": "core-areas",
      "label": "Accounting, Finance & Marketing",
      "subtitle": "Core Concentrations",
      "description": "Build rigorous quantitative fluency and marketing strategy for South Asian and global business.",
      "icon": "book",
      "href": "/about-bba#specializations",
      "hasActionArrow": false
    },
    {
      "key": "internship",
      "label": "Mandatory Internship & Project",
      "subtitle": "Hands-On Experience",
      "description": "Real corporate placement in 7th or 8th semester with university-graded report defense.",
      "icon": "briefcase",
      "href": "/about-bba#internship",
      "hasActionArrow": false
    },
    {
      "key": "careers",
      "label": "Banking, Tech & Corporate Careers",
      "subtitle": "Industry Pathways",
      "description": "Direct entry into Nepal's leading commercial banks, fintech, MNCs, and startup leadership.",
      "icon": "trend",
      "href": "/about-bba#careers",
      "hasActionArrow": false
    }
  ]
}
```

---

### 4. `content.beforeYouStart`
Home page guidance showcase and student FAQs.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `tag` | string | Yes | 1-100 chars, no HTML | Top eyebrow tag |
| `heading` | string | Yes | 1-100 chars, no HTML | Section title |
| `subheading` | string | Yes | 1-300 chars, no HTML | Section subtitle |
| `showcaseSlides` | array | Yes | Max 6 items | Interactive showcase cards |
| `showcaseSlides[].id` | string | Yes | 1-50 chars, no HTML | Slide identifier |
| `showcaseSlides[].tag` | string | Yes | 1-100 chars, no HTML | Badge tag |
| `showcaseSlides[].badgeColor`| string | Yes | 1-50 chars, no HTML | Tailwind color class hint |
| `showcaseSlides[].title` | string | Yes | 1-100 chars, no HTML | Slide title |
| `showcaseSlides[].description`| string | Yes | 1-300 chars, no HTML | Slide explanation |
| `showcaseSlides[].stats` | string | Yes | 1-100 chars, no HTML | Highlight statistic |
| `showcaseSlides[].accentImage`| string | Yes | Max 300 chars, path or https | Accent image path |
| `showcaseSlides[].accentLabel`| string | Yes | 1-100 chars, no HTML | Accent label text |
| `faqs` | array | Yes | Max 12 items | FAQ accordion items |
| `faqs[].id` | string | Yes | 1-50 chars, no HTML | FAQ identifier |
| `faqs[].qNum` | string | Yes | 1-20 chars, no HTML | Display number (e.g. `Q1`) |
| `faqs[].theme` | string | Yes | 1-100 chars, no HTML | Theme name |
| `faqs[].tag` | string | Yes | 1-50 chars, no HTML | Tag badge |
| `faqs[].studentQuery` | string | Yes | 1-300 chars, no HTML | Real conversational query |
| `faqs[].question` | string | Yes | 1-200 chars, no HTML | Formal question |
| `faqs[].answer` | string | Yes | 1-800 chars, no HTML | In-depth senior advice |
| `faqs[].highlights` | array | Yes | Max 6 strings, 1-100 chars each | Key bullet takeaways |

#### Default Value
```json
{
  "tag": "Essential Guidance",
  "heading": "Before you start BBA",
  "subheading": "Real advice from seniors who've been there. What they don't tell you on orientation day.",
  "showcaseSlides": [
    {
      "id": "math",
      "tag": "Myth Buster",
      "badgeColor": "text-blue-600 bg-blue-50 border-blue-200",
      "title": "Non-Math Students Can Excel in BBA",
      "description": "Business Statistics and Financial Mathematics start from fundamental basics. Consistent daily practice matters far more than your +2 stream.",
      "stats": "60%+ BBA students come from Management & Humanities backgrounds.",
      "accentImage": "/slide-math.png",
      "accentLabel": "Step-by-Step Numericals"
    },
    {
      "id": "gpa",
      "tag": "GPA Strategy",
      "badgeColor": "text-emerald-600 bg-emerald-50 border-emerald-200",
      "title": "Semesters 1 & 2 Define Your Foundation",
      "description": "Building a high CGPA in early semesters creates an academic cushion when complex specialization subjects arrive in 5th and 6th semester.",
      "stats": "A 3.6+ CGPA opens direct scholarship and corporate fast-track doors.",
      "accentImage": "/slide-gpa.png",
      "accentLabel": "High-Yield Revisions"
    },
    {
      "id": "routine",
      "tag": "Study Habits",
      "badgeColor": "text-purple-600 bg-purple-50 border-purple-200",
      "title": "Past Papers Are 50% of the Battle",
      "description": "University board exams in Nepal follow proven pattern cycles. Practicing 3 to 5 years of board questions guarantees exam familiarity.",
      "stats": "Over 70% of board paper question models repeat cyclical concepts.",
      "accentImage": "/slide-routine.png",
      "accentLabel": "Pattern Analysis"
    }
  ],
  "faqs": [
    {
      "id": "math-background",
      "qNum": "Q1",
      "theme": "Math Anxiety",
      "tag": "Eligibility",
      "studentQuery": "\"I didn't take Business Math in +2. Will I fail BBA accounting and statistics?\"",
      "question": "Is advanced mathematics compulsory to survive BBA?",
      "answer": "Not at all. BBA mathematics is applied, not theoretical. First-semester Business Mathematics begins with foundational algebra, matrices, and basic calculus. If you solve standard textbook examples consistently for 30 minutes daily, you will comfortably achieve an 'A' grade.",
      "highlights": ["Applied business math, not pure calculus", "Starts from foundational concepts", "Formula sheets provide 80% exam readiness"]
    },
    {
      "id": "tu-vs-pu",
      "qNum": "Q2",
      "theme": "University Comparison",
      "tag": "Affiliation",
      "studentQuery": "\"Should I choose Tribhuvan University (TU) or Pokhara University (PU) for BBA?\"",
      "question": "How do TU and PU BBA curriculum structures differ?",
      "answer": "TU features a rigorous centralized board examination and nationwide prestige, while PU emphasizes continuous internal assessments (40-50% internal evaluation) with regular semester calendars. Both degrees are fully recognized across Nepal and internationally.",
      "highlights": ["TU: Centralized board exams with classic rigor", "PU: Continuous assessment with strict calendars", "Both widely accepted for MBA and abroad study"]
    },
    {
      "id": "presentation-skills",
      "qNum": "Q3",
      "theme": "Presentation Fear",
      "tag": "Classroom Dynamics",
      "studentQuery": "\"I am introverted and fear public speaking. How intense are college presentations?\"",
      "question": "How crucial are case presentations and viva in BBA?",
      "answer": "Every BBA semester includes 2 to 4 group presentations per subject. While terrifying at first, colleges evaluate progress and effort rather than perfection. By the third semester, nearly every student overcomes stage fright.",
      "highlights": ["Group-based presentations early on", "Safe environment to build professional confidence", "Directly develops corporate interview skills"]
    },
    {
      "id": "internship-realities",
      "qNum": "Q4",
      "theme": "Career & Internships",
      "tag": "Placement",
      "studentQuery": "\"Do colleges arrange internships, or do we have to hunt for banks ourselves?\"",
      "question": "How does the mandatory BBA internship program operate?",
      "answer": "Most colleges provide recommendation letters and campus placement drives with partner commercial banks, fintechs, and advertising agencies. High-performing students frequently receive pre-placement job offers before graduation.",
      "highlights": ["6 to 8 weeks corporate immersion", "Commercial banks & fintech are top destinations", "Direct path to entry-level officer roles"]
    },
    {
      "id": "study-hours",
      "qNum": "Q5",
      "theme": "Time Management",
      "tag": "Work-Life Balance",
      "studentQuery": "\"Can I work part-time or prepare for Lok Sewa while doing full-time BBA?\"",
      "question": "What is the daily academic workload for a BBA student?",
      "answer": "Classes run for 4 to 5 hours daily (typically morning shifts 6:30 AM to 11:00 AM). With disciplined time management, students comfortably balance part-time remote work, internships, or competitive exam preparation in afternoons.",
      "highlights": ["Morning shifts leave afternoons free", "Consistent 1.5 hours evening revision is enough", "Balanced student life with room for extracurriculars"]
    }
  ]
}
```

---

### 5. `content.about`
About Us page philosophy, stats, and governance policies.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `heading` | string | Yes | 1-100 chars, no HTML | Main hero title |
| `subheading` | string | Yes | 1-300 chars, no HTML | Subtitle |
| `stats` | array | Yes | Max 6 items | Numerical impact badges |
| `stats[].number` | string | Yes | 1-50 chars, no HTML | Stat count (e.g. `8`, `100%`) |
| `stats[].label` | string | Yes | 1-100 chars, no HTML | Stat description |
| `philosophies` | array | Yes | Max 6 items | Guiding platform pillars |
| `philosophies[].icon` | string | Yes | Max 300 chars, path or https | Pillar icon |
| `philosophies[].title` | string | Yes | 1-100 chars, no HTML | Pillar title |
| `philosophies[].subtitle` | string | Yes | 1-100 chars, no HTML | Pillar subtitle |
| `philosophies[].description`| string | Yes | 1-800 chars, no HTML | Detailed philosophy |
| `policies` | array | Yes | Max 8 items | Governance policies |
| `policies[].number` | string | Yes | 1-20 chars, no HTML | Policy numeral (e.g. `01`) |
| `policies[].title` | string | Yes | 1-100 chars, no HTML | Policy title |
| `policies[].subtitle` | string | Yes | 1-100 chars, no HTML | Policy subtitle |
| `policies[].summary` | string | Yes | 1-800 chars, no HTML | Summary statement |
| `policies[].clauses` | array | Yes | Max 8 strings, 1-800 chars each | Detailed legal clauses |

#### Default Value
```json
{
  "heading": "Built by a Student, for BBA Students Across Nepal",
  "subheading": "No paywalls. No forced logins. Just pure, clean study notes and board solutions.",
  "stats": [
    { "number": "8", "label": "Semesters Organized Clearly" },
    { "number": "100%", "label": "Free & Open Access for Students" },
    { "number": "1", "label": "Solo Developer & Creator Vision" },
    { "number": "0", "label": "Distracting Popups or Paid Paywalls" }
  ],
  "philosophies": [
    {
      "icon": "/images/about/creator-pillar-1.svg",
      "title": "Radical Student-First Focus",
      "subtitle": "Built by a Student for Students",
      "description": "Every semester outline, model answer, and study guide is hand-curated to bring clarity to exam preparation. We measure our impact solely by how much academic stress we remove."
    },
    {
      "icon": "/images/about/creator-pillar-2.svg",
      "title": "Zero Friction & Clutter-Free",
      "subtitle": "Pure Learning, No Distractions",
      "description": "No forced signups to view a single note, no intrusive ad popups, and no paywalls. We believe modern academic tools should be as clean and dignified as a quiet university library."
    },
    {
      "icon": "/images/about/creator-pillar-3.svg",
      "title": "Curricular Rigor Across Nepal",
      "subtitle": "TU, PU, KU & Purbanchal Aligned",
      "description": "Syllabus structures in Nepal differ markedly between universities. We map materials specifically to each university's grading schemes, question weights, and case study requirements."
    },
    {
      "icon": "/images/about/creator-pillar-4.svg",
      "title": "Independent Craftsmanship",
      "subtitle": "Engineered with Precision",
      "description": "Single-handedly designed and coded using Next.js, Tailwind CSS, and cloud architecture to ensure lightning-fast note loading, even on modest 3G/4G connections across Nepal."
    }
  ],
  "policies": [
    {
      "number": "01",
      "title": "Intellectual Property & Design Copyright",
      "subtitle": "Original Architecture & Feature Rights",
      "summary": "All visual designs, UI/UX interaction models, frontend layouts, custom graphics, and software features on BBA Easy Notes are the exclusive intellectual property of the creator and protected under the Copyright Act of Nepal and international treaties.",
      "clauses": [
        "Unauthorized copying, cloning, scraping, or commercial republication of this site's design, code, or features is strictly prohibited.",
        "Any entity, individual, or competing platform found plagiarizing the layout, branding, or feature set will face immediate formal cease-and-desist enforcement and civil/criminal legal action in appropriate courts.",
        "Educational fair-use for personal study is permitted, but automated data extraction or mass mirroring without written consent is strictly barred."
      ]
    },
    {
      "number": "02",
      "title": "File Upload Standards & Abuse Penalties",
      "subtitle": "Zero-Tolerance Repository Integrity",
      "summary": "BBA Easy Notes is built as a trusted sanctuary for genuine study materials. All community submissions and file uploads are strictly monitored and logged for security and authenticity.",
      "clauses": [
        "Users are strictly prohibited from uploading unwanted, irrelevant, copyrighted textbook piracy, promotional spam, adult content, or files containing malicious scripts, viruses, or spyware.",
        "Any user found uploading unauthorized or malicious files will face immediate and permanent account termination, IP-range bans, and forfeiture of all platform privileges.",
        "Severe abuse, malicious hacking attempts, or harmful content dissemination will be reported directly to Nepal Police Cyber Bureau and law enforcement agencies for formal prosecution under the Electronic Transactions Act (Cyber Law)."
      ]
    },
    {
      "number": "03",
      "title": "User Reviews & Content Usage License",
      "subtitle": "Permission for Community Testimonials",
      "summary": "We celebrate our community of scholars and value student feedback, notes suggestions, ratings, and course reviews to make the platform better for incoming semesters.",
      "clauses": [
        "By submitting reviews, ratings, study notes, or feedback on BBA Easy Notes, the user grants the platform a non-exclusive, perpetual, royalty-free license to use, display, publish, and showcase such reviews and suggestions across our digital properties.",
        "This allows us to feature authentic student testimonials, highlight top student contributors, and display transparent feedback to help fellow BBA students make informed choices.",
        "Users retain moral authorship of their constructive contributions while ensuring the platform can utilize reviews to enhance community credibility."
      ]
    },
    {
      "number": "04",
      "title": "User Agreement on Profile & Information Usage",
      "subtitle": "Consent to Utilize User & Profile Details",
      "summary": "By accessing BBA Easy Notes, creating an account, or submitting personal details, the user expressly agrees and consents to the platform utilizing their provided information as required for core site functionality, profile presentation, and service operations.",
      "clauses": [
        "The user explicitly authorizes BBA Easy Notes to store, process, and utilize provided user information—including full name, avatar/profile pictures, college or campus affiliation, semester level, university enrollment, bio, and study preferences—as needed to power user profiles, leaderboards, and personalized learning feeds.",
        "The user agrees that platform interactions such as study bookmarks, note ratings, uploaded notes, and public comments may be associated with their profile and displayed across relevant pages as deemed necessary by the site.",
        "The user confirms that all profile details provided are accurate and that the site reserves the right to use aggregate, anonymized usage insights to improve notes discovery and maintain system performance."
      ]
    },
    {
      "number": "05",
      "title": "Privacy Commitment & Student Confidentiality",
      "subtitle": "Transparent and Secure Data Handling",
      "summary": "We respect user privacy and operate under strict data minimization principles. Personal study data is never monetized or sold to third-party academic brokers.",
      "clauses": [
        "User account records and session tokens are strictly encrypted using industry standard protocols.",
        "Analytics collection is completely anonymized and strictly used to optimize server response times and popular search results.",
        "Users may request full deletion of their uploaded drafts and registered profile at any time."
      ]
    }
  ]
}
```

---

### 6. `content.cta`
Bottom Call-to-Action banner across the site.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `title` | string | Yes | 1-100 chars, no HTML | Main banner headline |
| `subtitle` | string | Yes | 1-300 chars, no HTML | Supporting text |
| `primaryCta` | object | Yes | Strict object | Main action button |
| `primaryCta.label` | string | Yes | 1-50 chars, no HTML | Button text |
| `primaryCta.href` | string | Yes | Max 300 chars, path or https | Button destination |
| `secondaryCta` | object | Yes | Strict object | Secondary action button |
| `secondaryCta.label` | string | Yes | 1-50 chars, no HTML | Button text |
| `secondaryCta.href` | string | Yes | Max 300 chars, path or https | Button destination |

#### Default Value
```json
{
  "title": "Start studying smarter today",
  "subtitle": "Pick your university to get study material right away.",
  "primaryCta": {
    "label": "Choose university",
    "href": "/universities"
  },
  "secondaryCta": {
    "label": "Join Telegram group",
    "href": "https://t.me/bbaeasynotes"
  }
}
```

---

### 7. `content.practiceTests`
Practice tests teaser and mockup section on the home page.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `title` | string | Yes | 1-100 chars, no HTML | Section heading |
| `badge` | string | Yes | 1-50 chars, no HTML | Pill badge text (`Coming soon`) |
| `description` | string | Yes | 1-300 chars, no HTML | Teaser description |
| `checklist` | array | Yes | Max 6 strings, 1-100 chars each | Feature bullet points |
| `buttonText` | string | Yes | 1-50 chars, no HTML | Disabled CTA button text |
| `mockup` | object | Yes | Strict object | Interactive card preview |
| `mockup.subjectLabel` | string | Yes | 1-100 chars, no HTML | Subject and semester label |
| `mockup.statusText` | string | Yes | 1-100 chars, no HTML | Timer / question status |
| `mockup.questionText`| string | Yes | 1-300 chars, no HTML | Sample question prompt |
| `mockup.options` | array | Yes | Max 6 items | Multiple choice options |
| `mockup.options[].id` | string | Yes | 1-10 chars, no HTML | Option key (e.g. `A`, `B`, `C`) |
| `mockup.options[].text`| string | Yes | 1-100 chars, no HTML | Option text |
| `mockup.hint` | string | Yes | 1-100 chars, no HTML | Footnote hint box |

#### Default Value
```json
{
  "title": "Practice tests",
  "badge": "Coming soon",
  "description": "Test yourself before the exam. Choose a subject and chapter, answer timed questions, and see your score with explanations.",
  "checklist": [
    "Choose university, semester and subject",
    "Timed tests with instant results",
    "Explanation for every answer"
  ],
  "buttonText": "Coming soon",
  "mockup": {
    "subjectLabel": "Business Statistics · Sem 2",
    "statusText": "Question 3 of 10 · 12:40",
    "questionText": "Which measure of central tendency is most affected by extreme values?",
    "options": [
      { "id": "A", "text": "A. Mean" },
      { "id": "B", "text": "B. Median" },
      { "id": "C", "text": "C. Mode" }
    ],
    "hint": "Practice tests coming soon"
  }
}
```

---

### 8. `content.footer`
Global public footer mission, location details, navigation link groups, and copyright.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `mission` | string | Yes | 1-800 chars, no HTML | Core mission statement |
| `locationLines` | array | Yes | Max 5 strings, 1-100 chars each | Physical location address lines |
| `phone` | string | Yes | 1-50 chars, no HTML | Support phone number |
| `linkGroups` | array | Yes | Max 5 groups | Multi-column footer links |
| `linkGroups[].title` | string | Yes | 1-50 chars, no HTML | Column heading |
| `linkGroups[].links` | array | Yes | Max 12 items | Column link items |
| `linkGroups[].links[].name`| string | Yes | 1-50 chars, no HTML | Link display text |
| `linkGroups[].links[].href`| string | Yes | Max 300 chars, path or https | Destination link |
| `linkGroups[].links[].opensNoticeBoard`| boolean | No | Optional, default false | Triggers notice drawer |
| `legalLinks` | array | Yes | Max 6 items | Bottom legal links |
| `legalLinks[].name` | string | Yes | 1-50 chars, no HTML | Legal link text |
| `legalLinks[].href` | string | Yes | Max 300 chars, path or https | Legal page path |
| `copyright` | string | Yes | 1-100 chars, no HTML | Bottom copyright text |

#### Default Value
```json
{
  "mission": "From syllabus outlines to unit-by-unit concept breakdowns and past board papers. BBA Easy Notes is crafted to give every BBA student in Nepal the cleanest, most accessible study sanctuary.",
  "locationLines": [
    "Bagbazar & Putalisadak, Kathmandu",
    "Bagmati Province, Nepal"
  ],
  "phone": "(+977) 980-0000000",
  "linkGroups": [
    {
      "title": "STUDY",
      "links": [
        { "name": "Chapter Notes", "href": "/notes", "opensNoticeBoard": false },
        { "name": "Syllabus Outlines", "href": "/resources/syllabus", "opensNoticeBoard": false },
        { "name": "Past Question Papers", "href": "/resources/past-questions", "opensNoticeBoard": false },
        { "name": "Model Question Papers", "href": "/resources/model-questions", "opensNoticeBoard": false },
        { "name": "Textbooks & References", "href": "/books", "opensNoticeBoard": false }
      ]
    },
    {
      "title": "UNIVERSITIES",
      "links": [
        { "name": "Tribhuvan University (TU)", "href": "/universities/tu", "opensNoticeBoard": false },
        { "name": "Pokhara University (PU)", "href": "/universities/pu", "opensNoticeBoard": false },
        { "name": "Kathmandu University (KU)", "href": "/universities/ku", "opensNoticeBoard": false },
        { "name": "Purbanchal University", "href": "/universities/purbanchal", "opensNoticeBoard": false }
      ]
    },
    {
      "title": "EXPLORE",
      "links": [
        { "name": "All Universities", "href": "/universities", "opensNoticeBoard": false },
        { "name": "Notice Board", "href": "/#notice-board", "opensNoticeBoard": true },
        { "name": "BBA Program Overview", "href": "/about-bba", "opensNoticeBoard": false },
        { "name": "About Us & Story", "href": "/about", "opensNoticeBoard": false }
      ]
    }
  ],
  "legalLinks": [
    { "name": "Privacy Policy", "href": "/privacy" },
    { "name": "Terms of Use", "href": "/terms" },
    { "name": "Copyright & DMCA Report", "href": "/copyright" }
  ],
  "copyright": "BBA Easy Notes. Handcrafted for BBA Students across Nepal."
}
```

---

### 9. `content.bbaInfo`
About BBA comprehensive guide page copy and highlights.

| Field | Type | Required | Constraints | Description |
|---|---|---|---|---|
| `heading` | string | Yes | 1-100 chars, no HTML | Page main headline |
| `subheading` | string | Yes | 1-300 chars, no HTML | Subheading summary |
| `paragraphs` | array | Yes | Max 6 strings, 1-800 chars each | Core overview narrative |
| `highlights` | array | Yes | Max 8 items | Key degree attributes |
| `highlights[].title` | string | Yes | 1-100 chars, no HTML | Highlight title |
| `highlights[].category` | string | Yes | 1-100 chars, no HTML | Categorization badge |
| `highlights[].description`| string | Yes | 1-800 chars, no HTML | Detail paragraph |

#### Default Value
```json
{
  "heading": "Bachelor of Business Administration (BBA) in Nepal",
  "subheading": "A complete guide to course structure, university affiliations, grading systems, and career pathways.",
  "paragraphs": [
    "The Bachelor of Business Administration (BBA) is a four-year, eight-semester professional undergraduate program designed to equip students with practical management, accounting, financial analysis, and entrepreneurial leadership skills.",
    "Offered across Tribhuvan University, Pokhara University, Kathmandu University, and Purbanchal University, the program combines theoretical classroom lectures with mandatory term papers, case studies, guest seminars, and a final semester corporate internship."
  ],
  "highlights": [
    {
      "title": "Rigorous Semester Cadence",
      "category": "Academics",
      "description": "Each semester spans approximately 16 weeks of intensive lectures followed by internal term exams and centralized university board finals."
    },
    {
      "title": "Corporate Internship",
      "category": "Practical Experience",
      "description": "A 6- to 8-week structured placement at commercial banks, manufacturing enterprises, or tech startups with a formal report defense."
    },
    {
      "title": "Diverse Specializations",
      "category": "Career Focus",
      "description": "Elective streams in Banking & Finance, Digital Marketing, Human Resource Management, and Business Analytics."
    }
  ]
}
```
