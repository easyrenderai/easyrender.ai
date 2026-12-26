# Cuts one picture of the table into the three shapes Google asks for and sets them side by side.
#   python3 docs/blog/drafts/evidence/furniture-store-seo/ratios.py <table_above.png> <out.png>
# then cwebp -q 90 -m 6 -sharp_yuv. Needs Pillow, and the Geist font that `bun install` brings.
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[5]
FONT = next(ROOT.glob('node_modules/.bun/geist@*/node_modules/geist/dist/fonts/geist-mono/GeistMono-Medium.ttf'))
SHAPES = [(16, 9), (4, 3), (1, 1)]
WIDE, GAP, EDGE, LABEL = 1920, 36, 36, 118
AIR = .085                          # white round the table, as a share of the crop's tighter side
SHEET, INK = (18, 18, 20), (236, 235, 231)

photo = Image.open(sys.argv[1]).convert('RGB')
# where the table is: everything much darker than the floor, shadow excluded
dark = photo.convert('L').point(lambda v: 255 if v < 118 else 0)
left, top, right, bottom = dark.getbbox()
middle = ((left + right) / 2, (top + bottom) / 2)
tall = round((WIDE - 2 * EDGE - 2 * GAP) / sum(a / b for a, b in SHAPES))
sheet = Image.new('RGB', (WIDE, EDGE + tall + LABEL), SHEET)
draw = ImageDraw.Draw(sheet)
font = ImageFont.truetype(str(FONT), 68)
x = EDGE
for a, b in SHAPES:
    height = max((bottom - top), (right - left) * b / a) / (1 - 2 * AIR)
    width = height * a / b
    box = [middle[0] - width / 2, middle[1] - height / 2, middle[0] + width / 2, middle[1] + height / 2]
    assert box[0] >= 0 and box[1] >= 0 and box[2] <= photo.width and box[3] <= photo.height, (a, b, box, photo.size)
    out = round(tall * a / b)
    sheet.paste(photo.resize((out, tall), Image.LANCZOS, box=box), (x, EDGE))
    draw.text((x + out / 2, EDGE + tall + LABEL / 2 - 2), f'{a}:{b}', font=font, fill=INK, anchor='mm')
    print(f'{a}:{b}', [round(v) for v in box], 'table', (left, top, right, bottom))
    x += out + GAP
sheet.save(sys.argv[2])
print(sheet.size)
