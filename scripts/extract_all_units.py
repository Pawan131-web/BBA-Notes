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
    return units

MAPPING = [
    # Sem 1
    ("tu-micro-economics-for-business", "content/syllabus/tu/1sem.pdf", 1, 8),
    ("tu-foundation-of-business-management", "content/syllabus/tu/1sem.pdf", 9, 10),
    ("tu-business-mathematics-i", "content/syllabus/tu/1sem.pdf", 11, 12),
    ("tu-it-and-applications", "content/syllabus/tu/1sem.pdf", 13, 15),
    
    # Sem 2
    ("tu-financial-accounting", "content/syllabus/tu/2sem.pdf", 2, 4),
    ("tu-seminar-on-contemporary-issues-of-macro-economics", "content/syllabus/tu/2sem.pdf", 5, 6),
    ("tu-macro-economics-for-business", "content/syllabus/tu/2sem.pdf", 11, 12),
    ("tu-business-mathematics-ii", "content/syllabus/tu/2sem.pdf", 13, 14),
    ("tu-database-management-system", "content/syllabus/tu/2sem.pdf", 15, 16),
    
    # Sem 3
    ("tu-cost-and-management-accounting", "content/syllabus/tu/3sem.pdf", 2, 4),
    ("tu-business-communication", "content/syllabus/tu/3sem.pdf", 5, 8),
    ("tu-fundamentals-of-finance", "content/syllabus/tu/3sem.pdf", 9, 11),
    ("tu-leadership-and-organizational-behavior", "content/syllabus/tu/3sem.pdf", 12, 14),
    ("tu-seminar-in-leadership-and-organizational-behavior", "content/syllabus/tu/3sem.pdf", 15, 15),
    ("tu-business-statistics", "content/syllabus/tu/3sem.pdf", 16, 17),
    
    # Sem 4
    ("tu-financial-management", "content/syllabus/tu/4sem.pdf", 12, 13),
    ("tu-legal-environment-for-business-in-nepal", "content/syllabus/tu/4sem.pdf", 14, 16),
    ("tu-human-resource-management-and-technology", "content/syllabus/tu/4sem.pdf", 17, 19),
    ("tu-fundamentals-of-marketing", "content/syllabus/tu/4sem.pdf", 20, 22),
    ("tu-sociology-for-business-management", "content/syllabus/tu/4sem.pdf", 23, 27),
    
    # Sem 5
    ("tu-psychology", "content/syllabus/tu/5sem.pdf", 2, 4),
    ("tu-taxation-and-auditing", "content/syllabus/tu/5sem.pdf", 5, 7),
    ("tu-business-information-system", "content/syllabus/tu/5sem.pdf", 8, 9),
    ("tu-operations-management", "content/syllabus/tu/5sem.pdf", 10, 13),
    ("tu-business-environment", "content/syllabus/tu/5sem.pdf", 14, 15),
    
    # Sem 6
    ("tu-nepalese-history-and-politics", "content/syllabus/tu/6 sem.pdf", 2, 4),
    ("tu-e-commerce", "content/syllabus/tu/6 sem.pdf", 5, 6),
    ("tu-business-research-methods", "content/syllabus/tu/6 sem.pdf", 7, 8),
    ("tu-financial-markets-and-services", "content/syllabus/tu/6 sem.pdf", 9, 12),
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

docs = {}
results = {}

for slug, pdf_path, pstart, pend in MAPPING:
    if pdf_path not in docs:
        docs[pdf_path] = pdfium.PdfDocument(pdf_path)
    u_list = parse_units_from_pages(docs[pdf_path], pstart, pend)
    results[slug] = u_list
    print(f"{slug:48} -> {len(u_list):2} units")
    if len(u_list) == 0:
        print(f"  WARNING: 0 units parsed for {slug} on pages {pstart}-{pend} of {pdf_path}")

print(f"Total mapped subjects parsed: {len(results)}")
