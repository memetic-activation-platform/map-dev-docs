"""Render DAHN closeout PNG, linked SVG, HTML and evidence transcript from JSON.

Requires Pillow and macOS Arial fonts; no network or dependency installation.
"""
import json
from html import escape
from pathlib import Path
import xml.etree.ElementTree as ET

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "dashboard-data.json").read_text())
W, H = 2400, 2620
INK, MUTED = "#172e3a", "#566b7c"
TEAL, AMBER, VIOLET = "#167e72", "#986813", "#65527d"
PANEL, WARM, LILAC = "#f0f4f7", "#fbf5e9", "#f3f0f6"
IMG = Image.new("RGB", (W, H), "white")
DRAW = ImageDraw.Draw(IMG)
SVG = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc">',
       '<title id="title">DAHN delivery status — December solstice closeout</title>',
       '<desc id="desc">Reusable foundations delivered through Space Navigator. Integration gaps and broader capabilities remain. Q1 2027 focuses on supporting Arcos and harvesting visualizers into DAHN. Qualitative assessment without a completion percentage.</desc>',
       f'<rect width="{W}" height="{H}" fill="white"/>']
FONTS, BOUNDS = {}, []


def font(size, bold=False):
    key = size, bold
    if key not in FONTS:
        name = "Arial Bold.ttf" if bold else "Arial.ttf"
        FONTS[key] = ImageFont.truetype(str(Path('/System/Library/Fonts/Supplemental') / name), size)
    return FONTS[key]


def text(x, y, value, size=30, color=INK, bold=False, width=None, bottom=None):
    lines, current = [], ""
    for word in value.split():
        trial = f"{current} {word}".strip()
        if width and current and font(size, bold).getlength(trial) > width:
            lines.append(current)
            current = word
        else:
            current = trial
    if current:
        lines.append(current)
    for i, line in enumerate(lines):
        yy = y + i * round(size * 1.35)
        DRAW.text((x, yy), line, font=font(size, bold), fill=color, anchor="lt")
        SVG.append(f'<text x="{x}" y="{yy + size * .84}" font-family="Arial, sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" fill="{color}">{escape(line)}</text>')
        BOUNDS.append((x, yy, x + font(size, bold).getlength(line), yy + size * 1.3))
    end = y + len(lines) * round(size * 1.35)
    if bottom:
        assert end <= bottom, (value, end, bottom)
    return end


def rect(x, y, w, h, color, radius=0):
    DRAW.rounded_rectangle((x, y, x+w, y+h), radius=radius, fill=color)
    SVG.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{color}"/>')


def refs(row):
    kind = "pull" if "refs" in row else "issues"
    return [(f'#{n}', f'https://github.com/evomimic/map-holons/{kind}/{n}') for n in row.get('refs', row.get('issues', []))]


def reference_line(x, y, row):
    label = 'PRs ' if 'refs' in row else 'Issues '
    x = x + font(24).getlength(label + ' ')
    text(x - font(24).getlength(label + ' '), y, label, 24, MUTED)
    for label, url in refs(row):
        SVG.append(f'<a href="{escape(url, quote=True)}">')
        text(x, y, label, 24, MUTED)
        SVG.append('</a>')
        x += font(24).getlength(label) + 20


text(72, 52, 'MAP / DYNAMIC ADAPTIVE HOLON NAVIGATOR', 28, MUTED)
text(72, 112, DATA['title'], 86)
text(72, 226, DATA['subtitle'] + ' · ' + DATA['date'], 29, MUTED)
rect(72, 296, 2256, 158, PANEL, 20)
rect(72, 296, 9, 158, TEAL, 3)
text(108, 324, DATA['message'], 46, bold=True)
text(108, 391, DATA['summary'], 29, MUTED, width=2160, bottom=450)

cw = (2256 - 64) / 3
for i, (label, title, detail, color) in enumerate([
    ('DELIVERED', 'Reusable foundation', 'Inspection, navigation, selection, themes and composition demonstrated in Space Navigator.', TEAL),
    ('INCOMPLETE', 'Broader capabilities', 'Editing, adaptation and Commons remain unfinished; integration gaps are retained explicitly.', AMBER),
    ('Q1 2027', 'Arcos-led development', 'Support Arcos, then harvest useful visualizers into reusable DAHN Visualizers.', VIOLET)
]):
    x = 72 + i * (cw+32)
    rect(x, 497, cw, 260, PANEL, 24)
    text(x+30, 526, label, 25, color, True)
    text(x+30, 578, title, 40)
    text(x+30, 641, detail, 29, MUTED, width=cw-60, bottom=749)

text(72, 811, 'Delivered foundations', 44)
text(72, 872, 'Cumulative capability delivery extends beyond the plan’s older “through Phase 3” checkpoint.', 28, MUTED)
for i, row in enumerate(DATA['delivered']):
    x, y = 72 + (i%3)*(cw+32), 932 + (i//3)*262
    rect(x, y, cw, 238, PANEL, 18)
    rect(x, y, 7, 238, TEAL, 3)
    text(x+28, y+25, row['title'], 34, bold=True, width=cw-56, bottom=y+78)
    text(x+28, y+81, row['detail'], 29, width=cw-56, bottom=y+196)
    reference_line(x+28, y+199, row)

text(72, 1482, 'Remaining integration & conformance', 42)
for i, row in enumerate(DATA['integration']):
    x, y, width = 72+i*1144, 1554, 1112
    rect(x, y, width, 193, WARM, 18)
    text(x+26, y+22, row['title'], 33, AMBER, True)
    text(x+26, y+76, row['detail'], 29, width=width-52, bottom=y+160)
    reference_line(x+26, y+155, row)

text(72, 1793, 'Capabilities still outstanding', 42)
for i, row in enumerate(DATA['outstanding']):
    x, y, width = 72+(i%2)*1144, 1864+(i//2)*170, 1112
    rect(x, y, width, 150, PANEL, 16)
    text(x+24, y+18, row['title'], 32, bold=True)
    text(x+24, y+65, row['detail'], 28, MUTED, width=width-48, bottom=y+149)

rect(72, 2236, 2256, 254, LILAC, 20)
text(106, 2262, DATA['q1']['title'], 42, VIOLET, True)
for i, step in enumerate(DATA['q1']['steps']):
    x = 106+i*751
    text(x, 2336, f'{i+1:02d}  {step["title"]}', 34, VIOLET, True)
    text(x, 2390, step['detail'], 28, width=650, bottom=2476)
    if i < 2:
        text(x+681, 2347, '→', 40, VIOLET)
text(72, 2517, 'Unfinished capabilities remain a backlog to revisit through Arcos experience. No overall completion percentage.', 27, MUTED)
text(72, 2564, 'Sources: DAHN roadmap v1.12 · Space Navigator plan v1.8 · Linked merged PR evidence · No fresh runtime audit', 25, MUTED)
assert all(0 <= a < c <= W-35 and 0 <= b < d <= H for a,b,c,d in BOUNDS), 'Text exceeds canvas'
SVG.append('</svg>')
svg_text = '\n'.join(SVG)+'\n'
ET.fromstring(svg_text)
(ROOT/'delivery-dashboard.svg').write_text(svg_text)
IMG.save(ROOT/'delivery-dashboard.png', optimize=True)

sections = [('Delivered foundations', DATA['delivered'], 'done'),
            ('Remaining integration & conformance', DATA['integration'], 'partial'),
            ('Capabilities still outstanding', DATA['outstanding'], 'planned')]
html_sections, md = [], ['# DAHN delivery status', '', f'**{DATA["date"]}** · {DATA["subtitle"]}', '', DATA['message'], '', DATA['summary'], '']
for title, rows, cls in sections:
    cards = []
    md += [f'## {title}', '']
    for row in rows:
        evidence = ' · '.join(f'<a href="{url}">{label}</a>' for label,url in refs(row))
        note = row.get('plan', row.get('scope', row.get('note', '')))
        cards.append(f'<article class="{cls}"><h3>{escape(row["title"])}</h3><p>{escape(row["detail"])}</p><small>{escape(note)}</small><p class="refs">{evidence}</p></article>')
        links = ' · '.join(f'[{label}]({url})' for label,url in refs(row))
        md += [f'### {row["title"]}', '', row['detail'], '', note, '', links, '']
    html_sections.append(f'<section><h2>{escape(title)}</h2><div class="grid">{"".join(cards)}</div></section>')
steps = ''.join(f'<article><h3>{i+1:02d} {escape(s["title"])}</h3><p>{escape(s["detail"])}</p></article>' for i,s in enumerate(DATA['q1']['steps']))
sources = ' · '.join(f'<a href="{s["url"]}">{escape(s["title"])}</a>' for s in DATA['sources'])
style = '''body{margin:0;background:#fff;color:#172e3a;font:17px/1.5 Arial,sans-serif}main{max-width:1200px;margin:auto;padding:48px 32px}header small{letter-spacing:.12em;color:#566b7c}h1{font-size:64px;line-height:1.1;font-weight:400;margin:20px 0}h2{font-size:30px;margin:34px 0 18px}h3{font-size:21px;margin:0 0 12px}p{margin:8px 0 14px}.subtitle,small,footer{color:#566b7c}.lead,article{background:#f0f4f7;padding:24px;border-radius:14px}.lead{border-left:5px solid #167e72;margin-top:30px}.lead strong{font-size:28px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.done{border-top:4px solid #167e72}.partial{border-top:4px solid #986813;background:#fbf5e9}.planned{border-top:4px solid #65527d}.refs{font-size:14px;margin-bottom:0}a{color:inherit;text-underline-offset:3px}.direction{background:#f3f0f6;padding:24px;border-radius:14px;margin-top:36px}.direction h2{color:#65527d;margin-top:0}.direction article{background:transparent;padding:12px 0}footer{margin-top:32px;font-size:14px}details{margin-top:20px}summary{cursor:pointer;font-weight:bold}@media(max-width:800px){.grid{grid-template-columns:1fr}h1{font-size:44px}main{padding:28px 20px}}@media print{main{padding:0}article{break-inside:avoid}details{display:block}}'''
html = f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DAHN delivery status</title><style>{style}</style><main><header><small>MAP / DYNAMIC ADAPTIVE HOLON NAVIGATOR</small><h1>{escape(DATA["title"])}</h1><p class="subtitle">{escape(DATA["subtitle"])} · {escape(DATA["date"])}</p></header><div class="lead"><strong>{escape(DATA["message"])}</strong><p>{escape(DATA["summary"])}</p></div>{"".join(html_sections)}<section class="direction"><h2>{escape(DATA["q1"]["title"])}</h2><div class="grid">{steps}</div><p>{escape(DATA["q1"]["boundary"])}</p></section><footer><p>{escape(DATA["method"])}</p><p>{sources}</p><details><summary>Evidence and assessment boundaries</summary><p>{escape(DATA["limitations"])}</p><p>Local implementation snapshot: {DATA["implementation_snapshot"]}<br>Design snapshot: {DATA["design_snapshot"]}</p><p>The integrated plan’s historical checkpoint is reconciled with later merged work. An open issue may overlap implemented mechanisms; implementation evidence does not automatically establish full acceptance.</p></details></footer></main></html>'
(ROOT/'delivery-dashboard.html').write_text(html+'\n')
md += ['## '+DATA['q1']['title'], '', DATA['q1']['boundary'], '']
for s in DATA['q1']['steps']:
    md += [f'- **{s["title"]}:** {s["detail"]}']
md += ['', '## Method and sources', '', DATA['method'], '', DATA['limitations'], '']
md += [f'- [{s["title"]}]({s["url"]})' for s in DATA['sources']]
md += ['', 'The integrated plan’s older status labels are reconciled with later merged evidence. Restore remains a documented conformance discrepancy. Theme validation is separate from delivered Theme loading. Personal choice does not establish collective learning. MAP mutation substrate does not establish the full Navigator editing experience.', '', f'Local implementation snapshot: `{DATA["implementation_snapshot"]}`.', '', f'Design snapshot: `{DATA["design_snapshot"]}`.', '']
(ROOT/'delivery-assessment.md').write_text('\n'.join(md))
print(json.dumps({'size':[W,H], 'delivered_groups':len(DATA['delivered']), 'integration_groups':len(DATA['integration']), 'outstanding_groups':len(DATA['outstanding']), 'text_bounds_checked':len(BOUNDS), 'svg_xml':'valid'}))
