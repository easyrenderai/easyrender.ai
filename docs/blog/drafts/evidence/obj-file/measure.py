# Counts the lines and bytes of each kind in an OBJ, and the size of its set of files (OBJ, MTL, picture and a ZIP of the three).
#   python3 measure.py <folder>/<name>.obj
import collections
import io
import os
import sys
import zipfile

path = sys.argv[1]
folder = os.path.dirname(path) or '.'
count, size = collections.Counter(), collections.Counter()
with open(path, 'rb') as f:
    for line in f:
        kind = line.split(maxsplit=1)[0].decode() if line.strip() else '(empty)'
        count[kind] += 1
        size[kind] += len(line)
total = os.path.getsize(path)
assert total == sum(size.values())
for kind, n in size.most_common():
    print(f'{kind:8} {count[kind]:7} lines {n:9} bytes {100 * n / total:5.1f} %')
print('lines', sum(count.values()))
files = sorted(os.listdir(folder))
for name in files:
    print(f'{name:28} {os.path.getsize(os.path.join(folder, name)):9} bytes')
box = io.BytesIO()
with zipfile.ZipFile(box, 'w', zipfile.ZIP_DEFLATED) as z:
    for name in files:
        z.write(os.path.join(folder, name), name)
print('ZIP of the set', len(box.getvalue()), 'bytes')
