import json

with open('content/tu/subjects-final.json', 'r', encoding='utf-8') as f:
    data = json.load(f)
    subjects = data['subjects']

with open('content/tu/summaries.json', 'r', encoding='utf-8') as f:
    summaries = {x['slug']: x for x in json.load(f)}

for s in subjects:
    slug = s['slug']
    sem = s['semester']
    code = s.get('courseCode', '') or ''
    name = s['name']
    sum_data = summaries.get(slug, {})
    outline = sum_data.get('outline', [])
    needsReview = sum_data.get('needsReview', False)
    exclude = s.get('excludeFromLibrary', False)
    print(f"Sem {sem} | {code:7} | {slug:48} | {len(outline):2} units | review={str(needsReview):5} | excl={str(exclude):5} | {name}")
