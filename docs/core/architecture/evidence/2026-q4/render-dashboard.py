"""Render the dated KEA dashboard from dashboard-data.json to PNG and SVG.

Usage: python3 render-dashboard.py
Requires Pillow and the macOS Arial font family. No network access is used.
"""

import json
from html import escape
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "dashboard-data.json").read_text())
FONT_DIR = Path("/System/Library/Fonts/Supplemental")
WIDTH = 1920
MARGIN = 64
GAP = 30
COL = (WIDTH - 2 * MARGIN - 2 * GAP) / 3
BG = "#f4f3ed"
PANEL = "#fffef9"
INK = "#16333c"
MUTED = "#52656b"
LINE = "#dadfd8"
COLORS = ["#17654e", "#986014", "#59638d"]
TINTS = ["#e5efe8", "#f6ebd6", "#e9eaf2"]
FONTS = {}


def font(size, bold=False):
    key = (size, bold)
    if key not in FONTS:
        path = FONT_DIR / ("Arial Bold.ttf" if bold else "Arial.ttf")
        FONTS[key] = ImageFont.truetype(str(path), size)
    return FONTS[key]


def wrap(text, size, width, bold=False):
    lines, current = [], ""
    for word in text.split():
        trial = f"{current} {word}".strip()
        if current and font(size, bold).getlength(trial) > width:
            lines.append(current)
            current = word
        else:
            current = trial
    return lines + ([current] if current else [])


def item_height(item):
    width = COL - 80
    return (
        len(wrap(item["title"], 25, width, True)) * 31
        + len(wrap(item["detail"], 23, width)) * 31
        + len(wrap(item["evidence"], 19, width)) * 25
        + 39
    )


TOP = 240
HEAD = 180
ITEM_HEIGHTS = [[item_height(item) for item in group["items"]] for group in DATA["groups"]]
BODY = max(sum(heights) for heights in ITEM_HEIGHTS)
BOUNDARY = 155
PANEL_BOTTOM = TOP + HEAD + BODY + BOUNDARY
HEIGHT = int(PANEL_BOTTOM + 300)
IMAGE = Image.new("RGB", (WIDTH, HEIGHT), BG)
DRAW = ImageDraw.Draw(IMAGE)
SVG = [
    f'<svg xmlns="http://www.w3.org/2000/svg" width="{WIDTH}" height="{HEIGHT}" viewBox="0 0 {WIDTH} {HEIGHT}" role="img" aria-labelledby="title desc">',
    '<title id="title">KEA cumulative delivery status — December 20, 2026</title>',
    '<desc id="desc">Three groups: delivered foundations, remaining integration, and broader planned capabilities. No overall completion percentage. Full evidence and limitations accompany the dashboard.</desc>',
    f'<rect width="{WIDTH}" height="{HEIGHT}" fill="{BG}"/>',
]
BOUNDS = []


def rect(x, y, w, h, fill, radius=0):
    DRAW.rounded_rectangle((x, y, x + w, y + h), radius, fill=fill)
    SVG.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}"/>')


def line(x1, y1, x2, y2, fill=LINE, width=1):
    DRAW.line((x1, y1, x2, y2), fill=fill, width=width)
    SVG.append(f'<path d="M {x1} {y1} L {x2} {y2}" stroke="{fill}" stroke-width="{width}" fill="none"/>')


def text(x, y, label, size=23, fill=INK, bold=False, width=None):
    rows = wrap(label, size, width, bold) if width else [label]
    height = round(size * 1.35)
    for i, row in enumerate(rows):
        yy = y + i * height
        DRAW.text((x, yy), row, font=font(size, bold), fill=fill, anchor="lt")
        SVG.append(f'<text x="{x}" y="{yy + size * .85}" font-family="Arial, sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" fill="{fill}">{escape(row)}</text>')
        BOUNDS.append((x, yy, x + font(size, bold).getlength(row), yy + height))
    return len(rows) * height


def mark(x, y, index, color):
    if index == 0:
        line(x, y + 7, x + 5, y + 12, color, 3)
        line(x + 5, y + 12, x + 16, y, color, 3)
    elif index == 1:
        rect(x, y, 15, 15, color, 2)
        rect(x + 8, y + 2, 5, 11, PANEL)
    else:
        # An open diamond distinguishes planned work in grayscale, too.
        SVG.append(f'<path d="M {x+8} {y} L {x+16} {y+8} L {x+8} {y+16} L {x} {y+8} Z" stroke="{color}" stroke-width="2" fill="none"/>')
        DRAW.line([(x + 8, y), (x + 16, y + 8), (x + 8, y + 16), (x, y + 8), (x + 8, y)], fill=color, width=2)


text(MARGIN, 48, "MEMETIC ACTIVATION PLATFORM  /  SOLAR-QUARTER CLOSEOUT", 20, MUTED, True)
text(MARGIN, 98, DATA["title"], 64, INK, True)
text(MARGIN, 183, "Cumulative delivery · December solstice 2026 · Assessed December 20 · Includes earlier quarters", 26, MUTED)

for index, group in enumerate(DATA["groups"]):
    x = MARGIN + index * (COL + GAP)
    color = COLORS[index]
    rect(x, TOP, COL, PANEL_BOTTOM - TOP, PANEL, 12)
    rect(x, TOP, COL, 7, color)
    rect(x + 25, TOP + 28, COL - 50, 35, TINTS[index], 4)
    text(x + 38, TOP + 38, group["status"], 18, color, True)
    text(x + 25, TOP + 84, group["title"], 29, INK, True, COL - 50)
    text(x + 25, TOP + 133, group["summary"], 22, MUTED, width=COL - 50)
    y = TOP + HEAD
    for item, allocated in zip(group["items"], ITEM_HEIGHTS[index]):
        start = y
        mark(x + 25, y + 3, index, color)
        tx, usable = x + 53, COL - 80
        y += text(tx, y, item["title"], 25, INK, True, usable)
        y += 7
        y += text(tx, y, item["detail"], 23, INK, width=usable)
        y += 8
        target = item.get("prs", item.get("issues", []))
        if target:
            kind = "pull" if item.get("prs") else "issues"
            SVG.append(f'<a href="https://github.com/evomimic/map-holons/{kind}/{target[0]}">')
        y += text(tx, y, item["evidence"], 19, MUTED, width=usable)
        if target:
            SVG.append('</a>')
        if y + 8 > start + allocated:
            raise ValueError(f"Item exceeds allocation: {item['title']}")
        line(x + 25, start + allocated - 12, x + COL - 25, start + allocated - 12)
        y = start + allocated
    boundary_y = TOP + HEAD + BODY + 24
    text(x + 25, boundary_y, group["boundary"], 21, MUTED, width=COL - 50)

ty = PANEL_BOTTOM + 32
text(MARGIN, ty, "CUMULATIVE MILESTONES", 18, MUTED, True)
for i, milestone in enumerate(DATA["milestones"]):
    x = MARGIN + i * ((WIDTH - 2 * MARGIN) / 4)
    text(x, ty + 44, milestone["date"], 20, COLORS[0], True)
    text(x, ty + 78, milestone["title"], 23, INK, True, 410)
    text(x, ty + 145, milestone["evidence"], 19, MUTED)
line(MARGIN, HEIGHT - 78, WIDTH - MARGIN, HEIGHT - 78)
text(MARGIN, HEIGHT - 53, "Qualitative capability groups · No overall completion percentage · Evidence review; no new test run", 21, MUTED)
text(WIDTH - 355, HEIGHT - 53, "map-holons d7bc24d2  /  #135", 19, MUTED)

assert all(0 <= x1 < x2 <= WIDTH and 0 <= y1 < y2 <= HEIGHT for x1, y1, x2, y2 in BOUNDS), "Text exceeds canvas"
SVG.append('</svg>')
(ROOT / "delivery-dashboard.svg").write_text("\n".join(SVG) + "\n")
IMAGE.save(ROOT / "delivery-dashboard.png", optimize=True)
print(json.dumps({"width": WIDTH, "height": HEIGHT, "items": [len(g["items"]) for g in DATA["groups"]], "png_bytes": (ROOT / "delivery-dashboard.png").stat().st_size}))
