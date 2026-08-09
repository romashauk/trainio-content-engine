#!/usr/bin/env python3
# Frame a raw website screenshot in the TRAINIO blog house style and export WebP (1600x800).
# Ported from the EducateMe engine + restyled to Trainio brand (green accents, not indigo).
# Two styles:
#   card    (default) — clean rounded card, thin green-tinted border, soft green shadow,
#                       brand-green dotted corner accents, NO browser chrome.
#   browser           — macOS-style window with traffic-light dots (green shadow).
# Capture WIDE (≈1600–1920 CSS px) and TALL (≥1300 px) so nav + hero + below-the-fold show.
#   python3 frame.py in=raw.png out=name.webp [style=card] [w=1600] [h=800]
import sys
from PIL import Image, ImageDraw, ImageFilter

# --- Trainio brand tokens ---
BRAND_600 = (5, 102, 49)          # #056631 (shadow tint)
BRAND_200 = (168, 215, 188)       # #a8d7bc (dotted accents)
BORDER    = (208, 232, 216, 255)  # soft green-neutral card border
BG_CARD   = (244, 246, 245, 255)  # #f4f6f5 near-white (Trainio surface)
BG_BROWSER= (241, 244, 242, 255)

a = dict(kv.split('=', 1) for kv in sys.argv[1:] if '=' in kv)
inp = a['in']
out = a.get('out', 'framed.webp')
W, H = int(a.get('w', 1600)), int(a.get('h', 800))
style = a.get('style', 'card')
radius = int(a.get('radius', 22))

if style == 'card':
    mx, mtop, mbot = 70, 26, 26
    bar_h = 0
    bg = BG_CARD
else:
    mx, mtop, mbot = 44, 30, 30
    bar_h = 42
    bg = BG_BROWSER

win = (mx, mtop, W - mx, H - mbot)
win_w, win_h = win[2] - win[0], win[3] - win[1]

canvas = Image.new('RGBA', (W, H), bg)
d = ImageDraw.Draw(canvas)

# dotted corner accents (behind the card) — brand green, card style only
if style == 'card':
    def dots(cx0, cy0, cols, rows, step=15, r=2, col=BRAND_200 + (255,)):
        for i in range(cols):
            for j in range(rows):
                x, y = cx0 + i * step, cy0 + j * step
                d.ellipse([x - r, y - r, x + r, y + r], fill=col)
    dots(W - mx - 10, 8, 6, 5)            # top-right, peeking above the card
    dots(18, H - mbot - 60, 5, 6)         # bottom-left, peeking beside the card

# soft shadow — brand green, low alpha
shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
ImageDraw.Draw(shadow).rounded_rectangle(
    [win[0], win[1] + 8, win[2], win[3] + 8], radius=radius, fill=BRAND_600 + (40,))
canvas = Image.alpha_composite(canvas, shadow.filter(ImageFilter.GaussianBlur(18)))
d = ImageDraw.Draw(canvas)

# browser bar (legacy style only)
content_top = win[1] + bar_h
if bar_h:
    d.rounded_rectangle(list(win), radius=radius, fill=(255, 255, 255, 255))
    cy = win[1] + bar_h // 2
    for i, c in enumerate([(255, 95, 87), (254, 188, 46), (40, 200, 64)]):
        cx = win[0] + 26 + i * 22
        d.ellipse([cx - 7, cy - 7, cx + 7, cy + 7], fill=c)

# screenshot content — fit to card WIDTH, crop bottom
shot = Image.open(inp).convert('RGB')
cw, ch = win_w, win[3] - content_top
sw, sh = shot.size
shot = shot.resize((cw, max(1, round(sh * cw / sw))), Image.LANCZOS)
if shot.size[1] < ch:
    pad = Image.new('RGB', (cw, ch), (255, 255, 255))
    pad.paste(shot, (0, 0))
    shot = pad
else:
    shot = shot.crop((0, 0, cw, ch))

mask = Image.new('L', (cw, ch), 0)
md = ImageDraw.Draw(mask)
if bar_h:
    md.rectangle([0, 0, cw, ch - radius], fill=255)
    md.rounded_rectangle([0, ch - 2 * radius, cw, ch], radius=radius, fill=255)
else:
    md.rounded_rectangle([0, 0, cw, ch], radius=radius, fill=255)
canvas.paste(shot, (win[0], content_top), mask)

# thin green-tinted border on top
d = ImageDraw.Draw(canvas)
d.rounded_rectangle(list(win), radius=radius, outline=BORDER, width=2)

canvas.convert('RGB').save(out, 'WEBP', quality=90, method=6)
print('saved', out, f'{W}x{H}', f'style={style}', 'trainio-brand')
