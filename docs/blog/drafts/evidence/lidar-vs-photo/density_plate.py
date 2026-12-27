# The plate for the guide: the points of points2.py drawn on the front of the side table, 25 cm and 250 cm.
# Nothing is added or moved: every dot is a ray that hit the table in grid position (1, 1) of 16. From the repo root:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/lidar-vs-photo/points2.py -- docs/blog/drafts/evidence/sketch-to-3d-model/side-table.glb <points.json>
#   python3 docs/blog/drafts/evidence/lidar-vs-photo/density_plate.py <points.json> <out.png>       (needs Pillow)
# then cwebp -q 90 -m 6 <out.png> -o point-density.webp
import json
import sys

from PIL import Image, ImageDraw, ImageFont

points, out = sys.argv[1:3]
with open(points) as f:
    hits = json.load(f)
K = 2                                       # drawn twice as large, then reduced
WIDE, HIGH, PANEL = 1600 * K, 1040 * K, 800 * K
CM = 13.2 * K                               # pixels per centimetre, the same in both halves
DOT = 5.5 * K                               # radius, the same in both halves
BACK, BODY, EDGE, INK, SOFT = (13, 13, 14), (50, 50, 54), (110, 110, 116), (246, 246, 244), (70, 70, 74)
# the front of the table of sketch-to-3d-model/simple.py, in centimetres: left, bottom, right, top
TABLE = [(1, 0, 5, 52), (45, 0, 49, 52), (5, 16, 45, 18), (0, 52, 50, 55)]

im = Image.new('RGB', (WIDE, HIGH), BACK)
pen = ImageDraw.Draw(im)
font = ImageFont.load_default(66 * K)
for i, (name, label) in enumerate((('25cm', '25 cm'), ('250cm', '250 cm'))):
    left, floor = PANEL * i + (PANEL - 50 * CM) / 2, HIGH - 70 * K
    for x0, y0, x1, y1 in TABLE:
        pen.rectangle((left + x0 * CM, floor - y1 * CM, left + x1 * CM, floor - y0 * CM), fill=BODY, outline=EDGE, width=2 * K)
    for x, z, _ in hits[name]:
        cx, cy = left + x * 100 * CM, floor - z * 100 * CM
        pen.ellipse((cx - DOT, cy - DOT, cx + DOT, cy + DOT), fill=INK)
    pen.text((PANEL * (i + .5), 125 * K), label, fill=INK, font=font, anchor='mm')
pen.line((PANEL, 70 * K, PANEL, HIGH - 70 * K), fill=SOFT, width=2 * K)
im.resize((WIDE // K, HIGH // K), Image.LANCZOS).save(out)
