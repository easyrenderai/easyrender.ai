# Joins the two foot renders into one 1600x900 WebP with a transparent gutter and no text.
# python3 foot_pair.py <left.png> <right.png> <out.webp>
import sys
from PIL import Image

left, right = (Image.open(p).convert("RGBA") for p in sys.argv[1:3])
pair = Image.new("RGBA", (1600, 900), (0, 0, 0, 0))
pair.paste(left, (0, 0))
pair.paste(right, (1600 - right.width, 0))
pair.save(sys.argv[3], quality=90, method=6)
