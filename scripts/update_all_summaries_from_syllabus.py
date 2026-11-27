import pypdfium2 as pdfium
import re
import json

def clean_text(t):
    return re.sub(r'\s+', ' ', t).strip()

def clean_title(raw_title):
    t = clean_text(raw_title)
    # Remove LHs e.g. "8 LHs", "LHs: 8", "LH 8"
    t = re.sub(r'\s*\d+\s*LHs?.*', '', t, flags=re.IGNORECASE)
    t = re.sub(r'\s*LHs?[:\s]*\d+.*', '', t, flags=re.IGNORECASE)
    # Remove leading non-word chars
    t = re.sub(r'^[^\w]+', '', t)
    # Remove trailing punctuation
    t = re.sub(r'[:.\-–—\s]+$', '', t)
    return t.strip()

def clean_blurb(raw_body):
    body = clean_text(raw_body)
    # Strip bullet marks
    body = re.sub(r'[•\*\-]\s*', '', body)
    body = body.strip()
    if not body:
        return "Covers core concepts, principles, and practical applications of this unit."
    
    # Try to take the first sentence or up to ~150 chars
    blurb_core = body[:160].strip()
    if len(body) > 160 and '.' in body[:160]:
        last_dot = body[:160].rfind('.')
        if last_dot > 35:
            blurb_core = body[:last_dot+1]
    
    if not blurb_core.lower().startswith("covers"):
        blurb = f"Covers {blurb_core}"
    else:
        blurb = blurb_core
    
    if len(blurb) > 195:
        blurb = blurb[:192] + "..."
    if not blurb.endswith('.'):
        blurb += '.'
    return blurb

def parse_units_from_pages(doc, page_start, page_end):
    full_text = ''
    for p in range(page_start - 1, min(page_end, len(doc))):
        full_text += f'\n' + doc[p].get_textpage().get_text_range()
    
    # Pattern to match Unit N[:.] Title
    matches = list(re.finditer(r'Unit\s+(\d+)[\s.:]+([^\n\r]+)(.*?)(?=(?:Unit\s+\d+[\s.:]|Suggested|References|Text\s+Books|Evaluation|Course\s+Objectives|Course\s+Description|Addendum|\Z))', full_text, re.DOTALL | re.IGNORECASE))
    
    units = []
    seen = set()
    for m in matches:
        unum = int(m.group(1))
        if unum in seen:
            continue
        seen.add(unum)
        title = clean_title(m.group(2))
        blurb = clean_blurb(m.group(3))
        units.append({
            "unitNumber": unum,
            "title": title[:200],
            "blurb": blurb[:200]
        })
    units.sort(key=lambda x: x["unitNumber"])
    # If unit numbers have gaps (like DBMS skipping 3 to 4), renumber sequentially 1..N
    # Check if sequential
    expected = 1
    needs_renumber = False
    for u in units:
        if u["unitNumber"] != expected:
            needs_renumber = True
            break
        expected += 1
    if needs_renumber:
        for idx, u in enumerate(units, 1):
            u["unitNumber"] = idx
    return units

COURSES_TO_SYNC = [
    # Sem 2
    ("tu-seminar-on-contemporary-issues-of-macro-economics", "content/syllabus/tu/2sem.pdf", 5, 6),
    ("tu-business-mathematics-ii", "content/syllabus/tu/2sem.pdf", 13, 14),
    
    # Sem 5
    ("tu-business-information-system", "content/syllabus/tu/5sem.pdf", 8, 9),
    
    # Sem 6
    ("tu-e-commerce", "content/syllabus/tu/6 sem.pdf", 5, 6),
    ("tu-entrepreneurship-and-business-resource-mapping", "content/syllabus/tu/6 sem.pdf", 13, 14),
    
    # Sem 7
    ("tu-business-ethics-and-corporate-governance", "content/syllabus/tu/683df2dfd159c.pdf", 3, 5),
    ("tu-working-capital-management", "content/syllabus/tu/683df2dfd159c.pdf", 6, 7),
    ("tu-investment-analysis", "content/syllabus/tu/683df2dfd159c.pdf", 8, 9),
    ("tu-commercial-banks-management", "content/syllabus/tu/683df2dfd159c.pdf", 10, 11),
    ("tu-fundamentals-of-cooperative-management", "content/syllabus/tu/683df2dfd159c.pdf", 12, 13),
    ("tu-productivity-management", "content/syllabus/tu/683df2dfd159c.pdf", 14, 15),
    ("tu-project-management", "content/syllabus/tu/683df2dfd159c.pdf", 16, 18),
    ("tu-supply-chain-management", "content/syllabus/tu/683df2dfd159c.pdf", 19, 20),
    ("tu-service-operations-and-management", "content/syllabus/tu/683df2dfd159c.pdf", 21, 22),
    ("tu-consumer-behavior", "content/syllabus/tu/683df2dfd159c.pdf", 23, 24),
    ("tu-fundamentals-of-selling", "content/syllabus/tu/683df2dfd159c.pdf", 25, 26),
    ("tu-distribution-management", "content/syllabus/tu/683df2dfd159c.pdf", 27, 29),
    ("tu-sales-management", "content/syllabus/tu/683df2dfd159c.pdf", 30, 31),
    ("tu-fundamentals-of-advertising", "content/syllabus/tu/683df2dfd159c.pdf", 32, 33),
    ("tu-taxation-in-nepal", "content/syllabus/tu/683df2dfd159c.pdf", 34, 36),
    ("tu-corporate-accounting", "content/syllabus/tu/683df2dfd159c.pdf", 37, 39),
    ("tu-budgeting", "content/syllabus/tu/683df2dfd159c.pdf", 40, 41),
    ("tu-accounting-for-insurance", "content/syllabus/tu/683df2dfd159c.pdf", 42, 44),
    
    # Sem 8
    ("tu-strategic-management", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 3, 5),
    ("tu-financial-derivatives", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 6, 7),
    ("tu-microfinance-management", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 8, 10),
    ("tu-insurance-and-risk-management", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 11, 12),
    ("tu-corporate-financing-decision", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 13, 14),
    ("tu-employability-skills-management", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 15, 17),
    ("tu-project-planning-and-entrepreneurial-marketing", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 18, 20),
    ("tu-services-marketing", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 21, 22),
    ("tu-public-relations-and-media-management", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 23, 24),
    ("tu-retail-marketing", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 25, 26),
    ("tu-marketing-research", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 27, 28),
    ("tu-branding", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 29, 30),
    ("tu-accounting-for-banking", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 31, 33),
    ("tu-corporate-auditing", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 34, 36),
    ("tu-accounting-for-business", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 37, 38),
    ("tu-accounting-for-financial-analysis", "content/syllabus/tu/BBA 8th Semester Syllabus 2025.pdf", 39, 40),
]

# Load existing summaries
with open("content/tu/summaries.json", "r", encoding="utf-8") as f:
    summaries = json.load(f)

by_slug = {s["slug"]: s for s in summaries}

docs = {}
updated_count = 0

for slug, pdf_path, pstart, pend in COURSES_TO_SYNC:
    if pdf_path not in docs:
        docs[pdf_path] = pdfium.PdfDocument(pdf_path)
    
    extracted = parse_units_from_pages(docs[pdf_path], pstart, pend)
    if not extracted or len(extracted) == 0:
        print(f"Skipping {slug}: 0 units parsed")
        continue
    
    if slug in by_slug:
        old_units = by_slug[slug].get("outline", [])
        by_slug[slug]["outline"] = extracted
        print(f"Updated {slug}: {len(old_units)} units -> {len(extracted)} units")
        updated_count += 1
    else:
        print(f"Slug not found in summaries: {slug}")

# Also update English-II specifically
by_slug["tu-english-ii"]["outline"] = [
    {"unitNumber": 1, "title": "Core English: Globalization, Education, and Medicine", "blurb": "Covers critical reading, vocabulary development, and essay writing on globalization, educational paradigms, and medical advances."},
    {"unitNumber": 2, "title": "Core English: Risk, Manufacturing, and Environment", "blurb": "Covers discourse analysis, professional communication, and composition regarding industrial manufacturing, environmental impact, and risk assessment."},
    {"unitNumber": 3, "title": "Core English: Architecture, Energy, Art, and Ageing", "blurb": "Covers analytical reading and expository writing on architectural innovations, renewable energy, aesthetic design, and societal impacts of aging."},
    {"unitNumber": 4, "title": "Core English: Writing Guide and Grammar Reference", "blurb": "Covers sentence structures, grammar reference rules, synthesis of academic sources, referencing, and editing techniques for formal communication."},
    {"unitNumber": 5, "title": "Genres and Disciplines: Short Stories", "blurb": "Covers thematic analysis and character exploration in stories including The Empty Drum, A Tale, Amina, The Andhi Khola, and The Dog of Titwal."},
    {"unitNumber": 6, "title": "Genres and Disciplines: Poems", "blurb": "Covers poetic devices, imagery, tone, and critical interpretation in poems including New Year, In Just-, Dream Variations, The Brook, and The Song."},
    {"unitNumber": 7, "title": "Genres and Disciplines: Plays", "blurb": "Covers dramatic structure, dialogue analysis, theatrical conventions, and themes of modern absurdity through Edward Albee's The Sandbox."},
    {"unitNumber": 8, "title": "Genres and Disciplines: Essays", "blurb": "Covers rhetorical strategies and philosophical arguments in essays by Thomas, Chief Seattle, Baker, Taylor, Erdoes, Holt, Camus, and others."}
]
print("Updated tu-english-ii: 2 units -> 8 units")
updated_count += 1

# Write back to summaries.json
with open("content/tu/summaries.json", "w", encoding="utf-8") as f:
    json.dump(summaries, f, indent=2, ensure_ascii=False)

print(f"\nSuccessfully updated {updated_count} subjects in content/tu/summaries.json!")
