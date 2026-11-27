import json
with open('content/tu/summaries.json', 'r', encoding='utf-8') as f:
    s = json.load(f)
for x in s:
    if x['slug'] in ['tu-english-i', 'tu-english-ii']:
        print(x['slug'])
        for u in x['outline']:
            print(f"  {u['unitNumber']}: {u['title']}")
