# Reads the results of tests.py, prints the numbers of the guide and builds its figures from the renders.
#   python3 measure.py <folder with the results> <folder for the figures>
# Then cwebp -q 90 -m 6 <figure.png> -o <figure.webp>.
import json
import os
import statistics
import sys

import numpy as np
from PIL import Image

IN, OUT = sys.argv[1:3]
SHADOW = (1150, 1700, 1270, 1820)        # the edge of the shadow under the near cup, in the dark set: x0, y0, x1, y1


def load(name, mode='RGB'):
    return np.asarray(Image.open(os.path.join(IN, name + '.png')).convert(mode)).astype(np.float64)


def info(name):
    return json.load(open(os.path.join(IN, name + '.json')))


def side_by_side(images, name, size=None):
    """The renders next to each other, resized and nothing else."""
    images = [i.resize(size, Image.LANCZOS) if size else i for i in images]
    out = Image.new('RGB', (sum(i.width for i in images), images[0].height))
    x = 0
    for i in images:
        out.paste(i, (x, 0))
        x += i.width
    out.save(os.path.join(OUT, name + '.png'))
    print('FIGURE', name, out.size)


def picture(pixels):
    return Image.fromarray(np.clip(np.rint(pixels), 0, 255).astype(np.uint8))


# ---------------------------------------------------------------- the pair
side_by_side([Image.open(os.path.join(IN, n + '.png')).convert('RGB') for n in ('bright', 'dark')], 'two-lights', (800, 800))
for name in ('bright', 'bright-no-card'):
    p = load(name).mean(2)
    print('FLOOR %-15s corners: top %.0f %.0f, bottom %.0f %.0f' % (name, p[5:45, 5:45].mean(), p[5:45, -45:-5].mean(), p[-45:-5, 5:45].mean(), p[-45:-5, -45:-5].mean()))
p = load('dark').mean(2)
rows = p[:, 5:45].mean(1)
print('DARK left edge, from the top, every 200 px:', [round(float(v)) for v in rows[::200]], ' biggest step between two rows: %.1f' % np.abs(np.diff(rows)).max())
print('SCALE five times bigger and 25 times the watts: average difference %.2f of 255' % np.abs(load('bright') - load('bright-five-times')).mean())
print('SAMPLES 64 against 256, with Denoise: bright %.2f, dark %.2f' % tuple(np.abs(load(n) - load(n + '-256')).mean() for n in ('bright', 'dark')))

# ---------------------------------------------------------------- white background
cut, alone = load('white-cutout', 'RGBA'), load('white-mask', 'RGBA')
mask = alone[..., 3] > 250
a = cut[..., 3:] / 255
print('PRODUCT covers %.1f %% of the picture; transparent corner: alpha %.0f' % (100 * mask.mean(), cut[5:45, 5:45, 3].mean()))
states = [('AgX', load('white-agx')), ('Khronos PBR Neutral', load('white-neutral')), ('Standard', load('white-standard')),
          ('Transparent PNG laid on 255', cut[..., :3] * a + 255 * (1 - a))]
for name, p in states:
    q = np.rint(p)
    print('WHITE %-28s top left %s  bottom right %s  product %s, mean %.0f  clipped in the product: all three channels %.1f %%, any %.1f %%' % (
        name, p[5:45, 5:45].reshape(-1, 3).mean(0).round(0), p[-45:-5, -45:-5].reshape(-1, 3).mean(0).round(0), p[mask].mean(0).round(0), p[mask].mean(),
        100 * (q[mask].min(1) >= 255).mean(), 100 * (q[mask].max(1) >= 255).mean()))
ground = (~mask) & (cut[..., 3] > 0)
print('SHADOW darkest 1 %%: in the scene %.0f, in the PNG on white %.0f' % (np.percentile(states[2][1][ground].mean(1), 1), np.percentile(states[3][1][ground].mean(1), 1)))
side_by_side([picture(p) for _, p in states[:3]], 'white-background', (600, 600))

# ---------------------------------------------------------------- samples
runs = {}
for r in info('samples')['renders']:
    if r['name'][-2:] in ('-1', '-2', '-3'):
        runs.setdefault(r['name'][:-2], []).append(r)
best = load('reference')
x0, y0, x1, y1 = SHADOW
for name, r in runs.items():
    line = 'TIME %-14s median %6.2f s  runs %s  load %s' % (name, statistics.median(x['seconds'] for x in r), [x['seconds'] for x in r], [x['load'] for x in r])
    if name.startswith('s'):
        d = (load(name + '-1') - best) ** 2
        line += '  difference: whole %.2f, shadow %.2f' % (d.mean() ** .5, d[y0:y1, x0:x1].mean() ** .5)
    print(line)
crops = [Image.open(os.path.join(IN, n + '-1.png')).convert('RGB').crop(SHADOW).resize((600, 600), Image.NEAREST) for n in ('s16-raw', 's256-raw', 's16-clean')]
side_by_side(crops, 'shadow-samples')
