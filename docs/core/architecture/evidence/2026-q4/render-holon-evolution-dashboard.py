"""Render the plan-increment dashboard as a shareable PNG and linked SVG.

Run with Pillow and the macOS Arial fonts: python3 render-holon-evolution-dashboard.py
All numbers are calculated from holon-evolution-delivery-data.json, without network access.
"""

import json
from collections import Counter
from html import escape
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "holon-evolution-delivery-data.json").read_text())
W, H = 2400, 1820
INK, MUTED = "#172e3a", "#566b7c"
PANEL, TRACK = "#f0f4f7", "#dce5eb"
FULL, PART = "#167e72", "#c18b30"
FONT_ROOT = Path("/System/Library/Fonts/Supplemental")
IMG = Image.new("RGB", (W, H), "#ffffff")
DRAW = ImageDraw.Draw(IMG)
SVG = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc">',
       '<title id="title">Holon Evolution delivery, December 20, 2026</title>',
       '<desc id="desc">IE1 and IE2 are delivered in the supported unaffiliated scope. IE3, IE4 and IE5 are partial. Two of five named increments are complete, 40 percent. Selected prerequisites 834 and 892 are separately delivered. Partial delivery earns no completion credit. Ordinary navigation activation remains pending.</desc>',
       '<rect width="2400" height="1820" fill="white"/>']
FONTS, BOUNDS = {}, []


def font(size, bold=False):
    key = size, bold
    if key not in FONTS:
        FONTS[key] = ImageFont.truetype(str(FONT_ROOT / ("Arial Bold.ttf" if bold else "Arial.ttf")), size)
    return FONTS[key]


def text(x, y, value, size=30, color=INK, bold=False):
    DRAW.text((x, y), value, font=font(size, bold), fill=color, anchor="lt")
    SVG.append(f'<text x="{x}" y="{y + size * .84}" font-family="Arial, sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" fill="{color}">{escape(value)}</text>')
    BOUNDS.append((x, y, x + font(size, bold).getlength(value), y + size * 1.3))


def rect(x, y, w, h, color, radius=0):
    DRAW.rounded_rectangle((x, y, x + w, y + h), radius=radius, fill=color)
    SVG.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{color}"/>')


def counts(rows):
    tally = Counter(row["status"] for row in rows)
    assert set(tally) <= {"full", "partial", "missing"}
    return {status: tally[status] for status in ("full", "partial", "missing")}


def bar(x, y, width, height, c):
    total = sum(c.values())
    assert total > 0
    rect(x, y, width, height, TRACK)
    offset = 0
    for key, color in [("full", FULL), ("partial", PART)]:
        segment = width * c[key] / total
        if segment:
            rect(x + offset, y, segment, height, color)
        offset += segment


increments = DATA["increments"]
assert [r["id"] for r in increments] == [f"IE{i}" for i in range(1, 6)]
assert len({r["id"] for r in DATA["prerequisites"]}) == len(DATA["prerequisites"])
assert {r["id"] for r in increments}.isdisjoint({r["id"] for r in DATA["prerequisites"]})
text(72, 52, "MAP / HOLON EVOLUTION DELIVERY", 28, MUTED)
text(72, 120, DATA["title"], 76)
text(72, 220, "Cumulative review: December 20, 2026 · Equal weight per named unit · Partial delivery earns no completion credit", 31, MUTED)

card_w, card_gap = (W - 144 - 64) / 3, 32
stats = []
for i, card in enumerate(DATA["cards"]):
    rows = DATA[card["inventory"]]
    if "group" in card:
        rows = [r for r in rows if r["group"] == card["group"]]
    c, total = counts(rows), len(rows)
    percent = 100 * c["full"] / total
    x, y = 72 + i * (card_w + card_gap), 300
    rect(x, y, card_w, 425, PANEL, 25)
    text(x + 35, y + 38, card["title"], 38)
    text(x + 35, y + 109, f"{percent:.1f}%", 110)
    unit = "increments" if card["inventory"] == "increments" else "work units"
    text(x + 35, y + 247, f'{c["full"]} of {total} {unit} fully delivered', 29)
    bar(x + 35, y + 308, card_w - 70, 23, c)
    text(x + 35, y + 350, f'{c["full"]} delivered · {c["partial"]} partial · {c["missing"]} missing', 27)
    stats.append({"card": card["title"], "full": c["full"], "partial": c["partial"], "missing": c["missing"], "total": total, "percent": percent})
    text(x + 6, 751, card["scope"], 25, MUTED)
    text(x + 6, 789, card["evidence"], 24, MUTED)

all_counts = counts(increments)
total_pct = 100 * all_counts["full"] / len(increments)
text(72, 870, "Named delivery increments complete", 33)
bar(1070, 874, 755, 24, all_counts)
text(1900, 862, f'{all_counts["full"]} / {len(increments)} · {total_pct:.1f}%', 43)
text(72, 928, "IE1–IE5 only · Prerequisites are separate · Named-unit completion is not effort or total KEA completion", 27, MUTED)

text(72, 1010, "Foundation ≠ integration ≠ activation", 48)
for i, row in enumerate(increments):
    y = 1105 + 89 * i
    rect(72, y + 5, 8, 52, FULL if row["status"] == "full" else PART, 3)
    text(104, y, f'{row["id"]}  {row["title"]}', 32)
    text(1130, y + 5, row["detail"], 25, MUTED)
    issue = row["issues"][0]
    SVG.append(f'<a href="https://github.com/evomimic/map-holons/issues/{issue}">')
    text(2180, y, "Delivered" if row["status"] == "full" else "Partial", 31, FULL if row["status"] == "full" else "#986813", True)
    SVG.append('</a>')

text(72, 1584, DATA["activation"]["label"], 32)
text(1130, 1584, DATA["activation"]["status"], 32, "#986813", True)
text(72, 1667, "Source: Holon Evolution Implementation Plan · IE1–IE5 · PRs #904, #905, #910 · Runtime: d7bc24d2", 26, MUTED)
text(72, 1710, "Supported unaffiliated scope · Selected prerequisites are not an exhaustive dependency list · No new runtime test run", 26, MUTED)
text(72, 1753, "Existing design baseline retained · Broader EU/release/adoption capabilities are outside these increment percentages", 26, MUTED)

assert all(0 <= x1 < x2 <= W - 35 and 0 <= y1 < y2 <= H for x1, y1, x2, y2 in BOUNDS), "Text outside canvas"
assert [s["total"] for s in stats] == [2, 3, 2]
assert [round(s["percent"], 1) for s in stats] == [100.0, 0.0, 100.0]
assert all_counts == {"full": 2, "partial": 3, "missing": 0}
SVG.append('</svg>')
(ROOT / "holon-evolution-delivery-dashboard.svg").write_text("\n".join(SVG) + "\n")
IMG.save(ROOT / "holon-evolution-delivery-dashboard.png", optimize=True)
(ROOT / "holon-evolution-delivery-calculated.json").write_text(json.dumps({"cards": stats, "increments": all_counts, "increment_completion_percent": total_pct}, indent=2) + "\n")
print(json.dumps({"cards": stats, "increments": all_counts, "increment_completion_percent": total_pct, "size": [W, H]}))
