import pypdfium2 as pdfium
import re
import json

def clean(t):
    return re.sub(r'\s+', ' ', t).strip()

def get_pdf_text(path):
    doc = pdfium.PdfDocument(path)
    full = ''
    for p in range(len(doc)):
        full += f'\n[[PAGE {p+1}]]\n' + doc[p].get_textpage().get_text_range()
    return full

def extract_units(text):
    units = []
    # Pattern: Unit N: Title (LHs) ...
    # Look for Unit \d+
    matches = list(re.finditer(r'Unit\s+(\d+)\s*[:.]\s*([^\n\r]+)(.*?)(?=(?:Unit\s+\d+\s*[:.]|Suggested|References|Text\s+Books|Evaluation|Course\s+Objectives|Course\s+Description|\Z))', text, re.DOTALL | re.IGNORECASE))
    for m in matches:
        unum = int(m.group(1))
        raw_title = clean(m.group(2))
        title = re.sub(r'\s*\d+\s*LHs?.*', '', raw_title, flags=re.IGNORECASE).strip()
        title = re.sub(r'^[^\w]+', '', title).strip()
        # Clean title further if contains trailing punctuation
        title = re.sub(r'[:.\-–—\s]+$', '', title).strip()
        raw_body = clean(m.group(3))
        # Formulate clean blurb
        blurb_text = raw_body[:180].strip()
        if len(raw_body) > 180 and '.' in raw_body[:180]:
            last_dot = raw_body[:180].rfind('.')
            if last_dot > 40:
                blurb_text = raw_body[:last_dot+1]
        
        # Ensure blurb is concise and <= 200 chars
        blurb_clean = f"Covers {blurb_text}" if not blurb_text.lower().startswith("covers") else blurb_text
        if len(blurb_clean) > 195:
            blurb_clean = blurb_clean[:192] + "..."
        if not blurb_clean.endswith('.'):
            blurb_clean += '.'

        units.append({
            "unitNumber": unum,
            "title": title[:200],
            "blurb": blurb_clean[:200]
        })
    return units

print("Extractor ready.")
