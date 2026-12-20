"""Render the Holon Evolution delivery counts in the larger KEA context.

Usage: python3 render-kea-implementation-dashboard.py
Requires Pillow and macOS Arial fonts. Source counts are reused without reclassification.
"""

import json
from collections import Counter
from html import escape
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent
CONTEXT = json.loads((ROOT / "kea-implementation-context.json").read_text())
DATA = json.loads((ROOT / CONTEXT["holon_evolution_source"]).read_text())
W, H = 2400, 2540
INK, MUTED = "#172e3a", "#566b7c"
PANEL, TRACK, FULL, PART = "#f0f4f7", "#dce5eb", "#167e72", "#c18b30"
VIOLET, VIOLET_TINT = "#65527d", "#f3f0f6"
FONT_ROOT = Path("/System/Library/Fonts/Supplemental")
IMG = Image.new("RGB", (W, H), "white")
DRAW = ImageDraw.Draw(IMG)
SVG = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc">',
       '<title id="title">KEA implementation — Holon Evolution delivery in context</title>',
       '<desc id="desc">The quantified track is KEA-01 Holon Evolution: IE1 and IE2 delivered, IE3 through IE5 partial, 2 of 5 increments complete. Two selected prerequisites are separately delivered. Broader coordinated knowledge evolution capabilities KEA-02 through KEA-07 remain planned, with publication substrate delivered. There is no overall KEA completion percentage.</desc>',
       f'<rect width="{W}" height="{H}" fill="white"/>']
FONTS, BOUNDS = {}, []


def font(size, bold=False):
    key = size, bold
    if key not in FONTS:
        FONTS[key] = ImageFont.truetype(str(FONT_ROOT / ("Arial Bold.ttf" if bold else "Arial.ttf")), size)
    return FONTS[key]


def wrap(value, size, width, bold=False):
    lines, current = [], ""
    for word in value.split():
        trial = f"{current} {word}".strip()
        if current and font(size, bold).getlength(trial) > width:
            lines.append(current)
            current = word
        else:
            current = trial
    return lines + ([current] if current else [])


def text(x, y, value, size=30, color=INK, bold=False, width=None):
    lines = wrap(value, size, width, bold) if width else [value]
    for i, line in enumerate(lines):
        yy = y + i * round(size * 1.35)
        DRAW.text((x, yy), line, font=font(size, bold), fill=color, anchor="lt")
        SVG.append(f'<text x="{x}" y="{yy + size * .84}" font-family="Arial, sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" fill="{color}">{escape(line)}</text>')
        BOUNDS.append((x, yy, x + font(size, bold).getlength(line), yy + size * 1.3))
    return len(lines) * round(size * 1.35)


def rect(x, y, w, h, color, radius=0):
    DRAW.rounded_rectangle((x, y, x + w, y + h), radius=radius, fill=color)
    SVG.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{color}"/>')


def counts(rows):
    tally = Counter(row["status"] for row in rows)
    assert set(tally) <= {"full", "partial", "missing"}
    return {status: tally[status] for status in ("full", "partial", "missing")}


def bar(x, y, width, height, c):
    total = sum(c.values())
    assert total
    rect(x, y, width, height, TRACK)
    offset = 0
    for key, color in [("full", FULL), ("partial", PART)]:
        segment = width * c[key] / total
        if segment:
            rect(x + offset, y, segment, height, color)
        offset += segment


increments = DATA["increments"]
assert [r["id"] for r in increments] == [f"IE{i}" for i in range(1, 6)]
text(72, 52, "MAP / KNOWLEDGE EVOLUTION ARCHITECTURE", 28, MUTED)
text(72, 115, CONTEXT["title"], 80)
text(72, 220, CONTEXT["subtitle"], 30, MUTED)

rect(72, 290, 2256, 143, PANEL, 20)
rect(72, 290, 9, 143, FULL, 3)
text(105, 315, "KEA-01 / Holon Evolution", 38, INK, True)
text(105, 372, CONTEXT["focus"]["description"], 28, MUTED)
text(1110, 315, CONTEXT["focus"]["scope"], 28, INK, True)
text(1110, 363, CONTEXT["broader_context"], 27, MUTED, width=1170)

card_w = (W - 144 - 64) / 3
stats = []
for i, card in enumerate(DATA["cards"]):
    rows = DATA[card["inventory"]]
    if "group" in card:
        rows = [r for r in rows if r["group"] == card["group"]]
    c, total = counts(rows), len(rows)
    pct = 100 * c["full"] / total
    x, y = 72 + i * (card_w + 32), 480
    rect(x, y, card_w, 425, PANEL, 25)
    text(x + 35, y + 38, card["title"], 38)
    text(x + 35, y + 109, f"{pct:.1f}%", 110)
    unit = "increments" if card["inventory"] == "increments" else "work units"
    text(x + 35, y + 247, f'{c["full"]} of {total} {unit} fully delivered', 29)
    bar(x + 35, y + 308, card_w - 70, 23, c)
    text(x + 35, y + 350, f'{c["full"]} delivered · {c["partial"]} partial · {c["missing"]} missing', 27)
    text(x + 6, 931, card["scope"], 25, MUTED)
    text(x + 6, 969, card["evidence"], 24, MUTED)
    stats.append({"card": card["title"], "full": c["full"], "partial": c["partial"], "missing": c["missing"], "total": total, "percent": pct})

all_counts = counts(increments)
pct = 100 * all_counts["full"] / len(increments)
text(72, 1050, "Holon Evolution increments complete", 33)
bar(1070, 1054, 755, 24, all_counts)
text(1900, 1042, f'{all_counts["full"]} / {len(increments)} · {pct:.1f}%', 43)
text(72, 1108, "IE1–IE5 only · Not effort-weighted · Prerequisites are separate · No overall KEA completion percentage", 27, MUTED)

text(72, 1190, CONTEXT["delivery_heading"], 42)
for i, row in enumerate(increments):
    y = 1285 + 89 * i
    rect(72, y + 5, 8, 52, FULL if row["status"] == "full" else PART, 3)
    text(104, y, f'{row["id"]}  {row["title"]}', 32)
    text(1130, y + 5, row["detail"], 25, MUTED)
    SVG.append(f'<a href="https://github.com/evomimic/map-holons/issues/{row["issues"][0]}">')
    text(2180, y, "Delivered" if row["status"] == "full" else "Partial", 31, FULL if row["status"] == "full" else "#986813", True)
    SVG.append('</a>')
text(72, 1764, DATA["activation"]["label"], 32)
text(1130, 1764, DATA["activation"]["status"], 32, "#986813", True)

text(72, 1870, "Beyond Holon Evolution: coordinated knowledge evolution", 45)
text(72, 1930, "EU configuration materialization and the broader capabilities below remain planned; reusable substrate already exists.", 28, MUTED)
for i, area in enumerate(CONTEXT["broader_capabilities"]):
    x, y = 72 + (i % 3) * (card_w + 32), 1993 + (i // 3) * 168
    rect(x, y, card_w, 146, VIOLET_TINT, 15)
    text(x + 23, y + 20, f'{area["id"]}  {area["title"]}', 29, VIOLET, True)
    text(x + 23, y + 66, area["description"], 27, INK, width=card_w - 46)

text(72, 2350, "Broader KEA capabilities are outside the five-increment denominator; family labels do not prescribe a delivery sequence.", 27, MUTED)
text(72, 2410, "Sources: KEA framework §17 · Holon Evolution Implementation Plan · PRs #904 / #905 / #910 · map-holons d7bc24d2", 26, MUTED)
text(72, 2460, "Supported unaffiliated resolution scope · Existing design retained · Historical verification evidence; no new runtime test run", 26, MUTED)

assert all_counts == {"full": 2, "partial": 3, "missing": 0}
assert [s["total"] for s in stats] == [2, 3, 2]
assert [round(s["percent"], 1) for s in stats] == [100.0, 0.0, 100.0]
assert [a["id"] for a in CONTEXT["broader_capabilities"]] == [f"KEA-0{i}" for i in range(2, 8)]
assert all(0 <= x1 < x2 <= W - 35 and 0 <= y1 < y2 <= H for x1, y1, x2, y2 in BOUNDS), "Text exceeds canvas"
SVG.append('</svg>')
(ROOT / "kea-implementation-dashboard.svg").write_text("\n".join(SVG) + "\n")
IMG.save(ROOT / "kea-implementation-dashboard.png", optimize=True)
print(json.dumps({"size": [W, H], "increment_counts": all_counts, "holon_evolution_percent": pct, "broader_families": len(CONTEXT["broader_capabilities"])}))
