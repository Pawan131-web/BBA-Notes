# BBA Easy Notes — TU Notes Writing Guide

This guide establishes the mandatory authoring standards, structural conventions, and automated validation criteria for all study notes produced for the Tribhuvan University (TU) Bachelor of Business Administration (BBA) curriculum.

---

## 1. The Full Notes Profile (Semesters 2 to 8 & Future Notes)

The **Full Notes Profile** is the primary standard for all newly authored units across Semesters 2 through 8. It is designed to ensure rigorous syllabus alignment, high pedagogical clarity, beginner-friendly explanations, rich visual aids, and strict examination readiness without speculative claims.

### 1.1 File Conventions & Naming
- **Markdown Document:** `content/tu/notes/<subject-slug>/unit-NN.md` (e.g. `unit-01.md`, `unit-02.md`).
- **Topic Map File:** `content/tu/notes/<subject-slug>/unit-NN.map.json`.
  - Must have the exact JSON schema:
    ```json
    {
      "topics": [
        {
          "topic": "<exact syllabus text from syllabus outline>",
          "heading": "<exact heading used in markdown>"
        }
      ]
    }
    ```
- **No Level 1 Heading:** Never include an `# H1` heading in the notes file. The application reader UI dynamically displays the unit title and subject badge.

### 1.2 Mandatory Unit Structure (Strict Sequential Order)
Every unit in the Full Notes Profile must follow this exact sequence of sections:

1. `## Unit overview`
   - Exactly 3 to 4 sentences introducing the core themes, managerial relevance, and scope of the unit.
2. `## Key terms`
   - A structured markdown table with two columns: `| Term | Simple Meaning |`.
   - Defines all foundational vocabulary before diving into the detailed topics.
3. **Syllabus Topics (One `## Level 2 Heading` per syllabus topic in syllabus order):**
   - Each topic must use the exact syllabus wording.
   - For every sub-topic listed under a syllabus topic, provide a `### Level 3 Heading`.
   - Adhere strictly to the teaching style described in §1.3.
4. `## Beyond the Syllabus`
   - Exactly 3 to 6 items covering prerequisites, practical industry applications, or modern technological updates.
   - Each item must include one line explaining *why it matters*.
   - Any assertion, statistic, or standard that is not completely certain must be tagged with `[VERIFY: reason]`.
5. `## Quick Revision Box`
   - Exactly 8 to 10 lines of concise key points, formulas, and fundamental definitions for last-minute review.
6. `## Exam-Style Questions`
   - Original questions distributed across the unit's topics, grouped under three mandatory level 3 headings:
     - `### Short questions`: 6 to 8 short, concept-checking questions.
     - `### 5-mark questions`: 4 to 5 descriptive or analytical questions.
     - `### 10-mark questions`: 2 to 3 comprehensive, case-style, or multi-part questions.
   - *Never claim that questions are "predicted", "frequently asked", or "guaranteed". Never invent exam years or marks weightages.*
7. `## Model Answers`
   - Provides fully written, exemplary answers illustrating ideal examination technique:
     - At least 2 short answers.
     - 1 five-mark answer (approximately 120 to 180 words).
     - 1 ten-mark answer (approximately 300 to 450 words, structured with clear headings, bullet points, and a table or diagram where applicable).
     - For numerical subjects, every mathematical derivation and calculation step must be written out in full.
8. `## Common Mistakes to Avoid`
   - Exactly 5 to 8 concise bullet points warning students against common conceptual confusions, procedural slips, and flawed examination answers.

### 1.3 Teaching Style & Pedagogy
- **Beginner-Friendly Tone:** Write in clear, conversational yet professional English as if teaching the reader for the very first time. Avoid assuming advanced prior knowledge.
- **Immediate Term Definition:** Define every technical term at its first point of use.
- **Concrete Examples:** Anchor every concept in a real-life operational scenario or numerical demonstration. Use illustrative fictional names and NPR (Nepalese Rupee) figures clearly labeled `"Example:"`.
- **Formulas & Quantitative Models:**
  - Format all formulas in LaTeX using `$ ... $` for inline expressions and `$$ ... $$` for display blocks.
  - Accompany every formula with a symbol glossary table (`| Symbol | Definition / Units |`).
  - Provide at least one complete worked example showing input values, intermediate steps, and final solution with proper units.
- **Comparison Tables:** Include a structured markdown comparison table whenever the syllabus implies comparing, contrasting, or classifying two or more concepts.
- **Memory Aids:** Include a mnemonic, memory trick, or intuitive analogy for every list containing four or more items.

### 1.4 Visuals & Media Guidelines
- **Quantity:** At least 2 diagrams and at least 2 tables per unit. A maximum of 6 diagrams are allowed per unit.
- **Permitted Diagram Types:** Flowchart, process cycle, hierarchy tree, 2x2 matrix, timeline, mind map, graph with labeled axes (e.g. supply/demand, break-even), pyramid, or Venn diagram.
- **Storage Location:** `frontend/public/notes-media/<subject-slug>/unit-NN/fig-NN-<name>.svg`.
- **Technical SVG Specifications:**
  - `viewBox` width: exactly 800 (e.g. `viewBox="0 0 800 450"`).
  - Explicit background rect: `<rect width="800" height="..." fill="#FFFFFF"/>`.
  - Brand Palette: Navy `#12264F`, Teal `#0E9F6E`, Orange `#D9780A`, supplemented by soft pastel tints for container fills.
  - Typography: Clean sans-serif, minimum 14 px at 800 px width for crisp readability.
  - Labels: Every shape, node, flow arrow, and axis must be explicitly labeled.
  - Cleanliness & Security: Zero JavaScript, zero event handlers (`onclick`, `onload`), zero `<foreignObject>`, zero external references (`http://`, `https://`, `@import`).
  - File Size: Strictly under 20 KB per SVG.
  - Markdown Reference: `![Clear, descriptive alt text](/notes-media/<subject-slug>/unit-NN/fig-NN-<name>.svg)`.
  - Accuracy: Draw only diagrams that are conceptually and mathematically sound.

### 1.5 Callout Blocks
Pedagogical callouts must be formatted as markdown blockquotes beginning with a bold label and colon:
```markdown
> **Key point:** Core conceptual takeaway.
> **Example:** Concrete illustrative scenario or numerical case.
> **Formula:** Mathematical equation or quantitative formulation.
> **Note:** Supplementary background context or cross-unit connection.
> **Warning:** Critical caveat or prerequisite constraint.
> **Exam tip:** Examination strategy, presentation guideline, or structure recommendation.
> **Remember:** Foundational rule that must be committed to memory.
> **Mnemonic:** Memory acronym or rhyme to recall lists.
> **Beyond the syllabus:** Advanced insight or modern real-world extension.
> **Quick revision:** Compressed summary point.
> **Common mistake:** Warning against an easy trap or error.
```

### 1.6 Verification & Uncertainty Rules
- Real institutions, laws, acts, historical dates, and statistics must only be cited when fully certain.
- Whenever a date, law number, figure, or institution detail is uncertain, append `[VERIFY: short reason]` immediately after the claim.
- When uncertain about a risky or minor factual claim, prefer leaving it out entirely rather than introducing inaccuracies.

### 1.7 Originality & Academic Integrity
- Every sentence must be written in the author's original words.
- Never copy or closely paraphrase textbooks, syllabus sheets, online encyclopedias, or past examination questions.
- Never invent past-exam years, marks weightages, or fraudulent claims such as "frequently asked" or "guaranteed question".

---

## 2. Legacy Profile (Semester 1 — Owner's Original Specification)

The **Legacy Profile** governs Semester 1 units, which were authored directly by the site owner. It is preserved for backwards compatibility and is validated with `--profile=legacy`.

### 2.1 File & Headings Convention
- Files: `content/tu/notes/<subject-slug>/unit-NN.md` and `unit-NN.map.json`.
- No level 1 heading (the site displays the unit title).

### 2.2 Legacy Structure
- A short "Unit overview" paragraph.
- An optional "Key terms" table (term, meaning).
- ONE level 2 heading for EVERY syllabus topic, in syllabus order, using the topic's own wording (when a topic is longer than 100 characters, use a faithful shortened heading and map it in `unit-NN.map.json`).
- Level 3 headings for every sub-topic the syllabus lists.
- Structural tail sections:
  - `## Quick revision` (8 to 12 bullets)
  - `## Answer-writing outlines` (suggested structures for long answers)
  - `## Practice questions` (5 to 8 original questions of mixed marks; answers only for numerical ones)

### 2.3 Legacy Pedagogy & Content Rules
- Simple definitions, clear explanations, key points as lists.
- Comparison tables whenever the syllabus implies a comparison or classification.
- Formulas in LaTeX (`$...$` and `$$...$$`). For numerical topics, a fully worked example with every step.
- Callouts: blockquotes starting with bold labels (`Key point`, `Example`, `Formula`, `Note`, `Warning`, `Exam tip`, `Remember`).
- Diagrams: at most 4 per unit, only when they genuinely help. SVG files at `frontend/public/notes-media/<subject-slug>/unit-NN/fig-NN-<name>.svg` under 30 KB, viewBox 800, white background rect, palette navy `#12264F`, teal `#0E9F6E`, orange `#D9780A`.
- Uncertainty: write `[VERIFY: short reason]` right after any date, law, figure, or institution not fully certain.
- Word count: recommended under 6,000 words total per unit, average at least 150 words per topic.
