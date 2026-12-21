"""PDF katalog üreticisi (isteğe bağlı; üretilen PDF'ler depoya eklenmiştir).
Kullanım: python3 scripts/generate_catalogs.py  (reportlab ve DejaVu fontları gerekir)
"""
import json
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEED = os.path.join(ROOT, 'server-api', 'data', 'seed')
OUT = os.path.join(ROOT, 'public', 'katalog')
os.makedirs(OUT, exist_ok=True)
pdfmetrics.registerFont(TTFont('DV', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DVB', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))


def load(name):
    with open(os.path.join(SEED, name), encoding='utf-8') as f:
        return json.load(f)


books, authors, cats, series = load('books.json'), load('authors.json'), load('categories.json'), load('series.json')
author = {a['id']: a['name'] for a in authors}
cat = {c['id']: c for c in cats}
ser = {s['id']: s['name'] for s in series}


def build(filename, title, subset):
    path = os.path.join(OUT, filename)
    c = canvas.Canvas(path, pagesize=A4)
    w, h = A4
    c.setFillColorRGB(0.09, 0.21, 0.5)
    c.rect(0, h - 70 * mm, w, 70 * mm, fill=1, stroke=0)
    c.setFillColorRGB(1, 1, 1)
    c.setFont('DVB', 26)
    c.drawString(20 * mm, h - 35 * mm, 'Kültür Kitap Yayınları')
    c.setFont('DV', 16)
    c.drawString(20 * mm, h - 48 * mm, title)
    c.setFont('DV', 9)
    c.drawString(20 * mm, h - 60 * mm, 'Eğitim projesi için hazırlanmış örnek katalogdur. Fiyatlar örnektir.')
    y = h - 85 * mm
    groups = {}
    for b in subset:
        top = next((cat[i]['name'] for i in b['categoryIds'] if cat[i]['parentId'] is None), 'Diğer')
        groups.setdefault(top, []).append(b)
    for gname in sorted(groups):
        if y < 40 * mm:
            c.showPage()
            y = h - 25 * mm
        c.setFillColorRGB(0.09, 0.21, 0.5)
        c.setFont('DVB', 12)
        c.drawString(20 * mm, y, gname)
        y -= 7 * mm
        c.setFillColorRGB(0.1, 0.1, 0.1)
        for b in sorted(groups[gname], key=lambda x: x['title']):
            if y < 20 * mm:
                c.showPage()
                y = h - 25 * mm
            c.setFont('DV', 9)
            c.drawString(22 * mm, y, b['title'][:58])
            c.drawString(110 * mm, y, author.get(b['authorId'], '')[:30])
            c.drawString(160 * mm, y, b['isbn'])
            c.drawRightString(200 * mm, y - 4 * mm, f"{b['listPrice']:.2f} TL")
            c.setFont('DV', 7)
            c.setFillColorRGB(0.4, 0.4, 0.4)
            c.drawString(22 * mm, y - 4 * mm, f"{ser.get(b['seriesId'], '')} · {b['pageCount']} sayfa · {b['coverType']}")
            c.setFillColorRGB(0.1, 0.1, 0.1)
            y -= 10 * mm
        y -= 4 * mm
    c.save()
    return os.path.getsize(path)


children = [b for b in books if any('cocuk' in i for i in b['categoryIds'])]
s1 = build('kultur-kitap-genel-katalog-2026.pdf', '2026 Genel Katalog', books)
s2 = build('kultur-kitap-cocuk-katalog-2026.pdf', '2026 Çocuk Kitapları Kataloğu', children)
cat_path = os.path.join(SEED, 'catalogs.json')
data = load('catalogs.json')
for item in data:
    item['sizeKb'] = round((s1 if 'genel' in item['file'] else s2) / 1024)
with open(cat_path, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('Kataloglar üretildi:', s1, s2)
