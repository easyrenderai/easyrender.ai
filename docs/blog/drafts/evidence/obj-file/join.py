# Puts the three renders side by side, untouched: python3 join.py <all.png> <no-mtl.png> <no-picture.png> <out.png>
import sys

from PIL import Image

*parts, out = sys.argv[1:]
images = [Image.open(p).convert('RGB') for p in parts]
w, h = images[0].size
sheet = Image.new('RGB', (w * len(images), h))
for i, im in enumerate(images):
    sheet.paste(im, (w * i, 0))
sheet.save(out)
