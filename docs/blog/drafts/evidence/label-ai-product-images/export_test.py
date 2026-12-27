# Which export keeps the AI tag of a picture? It makes its own test image, writes DigitalSourceType in XMP, passes the
# image through sharp, Pillow, cwebp, ffmpeg and sips, and reads the value back from every file that comes out.
#   python3 export_test.py          (macOS, for sips; Pillow, cwebp, webpmux and ffmpeg on the PATH; `bun install` for sharp)
# Prints a table and writes results.json next to this file. The pictures go to a temporary folder that is deleted.
import json
import platform
import re
import struct
import subprocess
import tempfile
import zlib
import xml.etree.ElementTree as ET
from pathlib import Path

import PIL
from PIL import Image, ImageChops, features

HERE = Path(__file__).resolve().parent
VALUE = 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia'
FIELD = '{http://iptc.org/std/Iptc4xmpExt/2008-02-29/}DigitalSourceType'
RDF = '{http://www.w3.org/1999/02/22-rdf-syntax-ns#}'
PACKET = f'''<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about="" xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/">
   <Iptc4xmpExt:DigitalSourceType>{VALUE}</Iptc4xmpExt:DigitalSourceType>
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>'''


# ---------------------------------------------------------------- reading: find the XMP packet where each format keeps it

def jpeg_packet(data):
    head, at = b'http://ns.adobe.com/xap/1.0/\0', 2
    while data[at] == 0xFF and data[at + 1] != 0xDA:
        size = struct.unpack('>H', data[at + 2:at + 4])[0]
        body = data[at + 4:at + 2 + size]
        if data[at + 1] == 0xE1 and body.startswith(head):
            return body[len(head):]
        at += 2 + size
    return None


def webp_packet(data):
    at = 12
    while at + 8 <= len(data):
        size = struct.unpack('<I', data[at + 4:at + 8])[0]
        if data[at:at + 4] == b'XMP ':
            return data[at + 8:at + 8 + size]
        at += 8 + size + size % 2
    return None


def png_packet(data):
    at = 8
    while at + 8 <= len(data):
        size = struct.unpack('>I', data[at:at + 4])[0]
        body = data[at + 8:at + 8 + size]
        kind = data[at + 4:at + 8]
        if kind in (b'iTXt', b'zTXt') and body.startswith(b'XML:com.adobe.xmp\0'):
            rest = body[18:]
            if kind == b'zTXt':                       # always compressed: one byte for the method, then the text
                return zlib.decompress(rest[1:])
            text = rest[2:].split(b'\0', 2)[2]        # two flags, language, translated keyword, text
            return zlib.decompress(text) if rest[0] else text
        at += 12 + size
    return None


def boxes(data, at, end):
    while at + 8 <= end:
        size, kind = struct.unpack('>I4s', data[at:at + 8])
        head = 8
        if size == 1:
            size, head = struct.unpack('>Q', data[at + 8:at + 16])[0], 16
        size = size or end - at
        yield kind, at + head, at + size
        at += size


def heif_packet(data):
    """AVIF and HEIC: the item of type mime whose content is RDF, and where the item table says it is."""
    meta = next(((a, b) for k, a, b in boxes(data, 0, len(data)) if k == b'meta'), None)
    if not meta:
        return None
    inside = {k: (a, b) for k, a, b in boxes(data, meta[0] + 4, meta[1])}
    a, b = inside[b'iinf']
    wanted = None
    for kind, start, stop in boxes(data, a + (6 if data[a] == 0 else 8), b):
        wide = 4 if data[start] == 3 else 2
        item, rest = int.from_bytes(data[start + 4:start + 4 + wide], 'big'), data[start + 6 + wide:stop]
        if rest[:4] == b'mime' and b'application/rdf+xml' in rest:
            wanted = item
    if wanted is None:
        return None
    a, _ = inside[b'iloc']
    version, sizes = data[a], data[a + 4:a + 6]
    n_offset, n_length, n_base, n_index = sizes[0] >> 4, sizes[0] & 15, sizes[1] >> 4, sizes[1] & 15 if version else 0
    at = a + 6

    def number(size):
        nonlocal at
        at += size
        return int.from_bytes(data[at - size:at], 'big')

    for _ in range(number(4 if version == 2 else 2)):
        item = number(4 if version == 2 else 2)
        method = number(2) & 15 if version else 0
        number(2)
        base, packet = number(n_base), b''
        for _ in range(number(2)):
            number(n_index)
            offset, length = number(n_offset), number(n_length)
            start = base + offset + (inside[b'idat'][0] if method == 1 else 0)
            packet += data[start:start + length]
        if item == wanted:
            return packet
    return None


def read(path):
    """(the value in the XMP packet or None, whether its address is anywhere in the bytes)"""
    data = path.read_bytes()
    if data[:2] == b'\xff\xd8':
        packet = jpeg_packet(data)
    elif data[:4] == b'RIFF':
        packet = webp_packet(data)
    elif data[:4] == b'\x89PNG':
        packet = png_packet(data)
    else:
        packet = heif_packet(data)
    value = None
    if packet:
        text = packet.decode('utf-8').strip('\0\ufeff \n')
        root = ET.fromstring(re.sub(r'<\?xpacket.*?\?>', '', text, flags=re.S).strip('\ufeff \n'))
        for node in root.iter(RDF + 'Description'):       # the field may be written as an element or as an attribute
            value = value or node.get(FIELD) or (node.findtext(FIELD) or '').strip() or None
    return value, b'digitalsourcetype/' in data


# ---------------------------------------------------------------- the runs

def run(*command):
    return subprocess.run([str(c) for c in command], check=True, capture_output=True, text=True)


def sharp(folder, step):
    return json.loads(run('node', HERE / 'sharp_steps.cjs', folder, step).stdout)


def first_line(*command):
    done = run(*command)
    return (done.stdout or done.stderr).splitlines()[0]


with tempfile.TemporaryDirectory() as tmp:
    d = Path(tmp)
    (d / 'packet.xmp').write_text(PACKET, encoding='utf-8')
    versions = sharp(d, 'first')
    test, rows, notes = d / 'test.jpg', [], []

    def note(name, tool, how):
        value, in_bytes = read(d / name)
        rows.append({'file': name, 'tool': tool, 'how': how, 'bytes': (d / name).stat().st_size,
                     'value': value and value.rsplit('/', 1)[1], 'full_address_kept': value == VALUE, 'found_in_bytes': in_bytes})

    def attempt(name, tool, how, *command):
        """For combinations a tool may refuse: a refusal is a result too."""
        try:
            run(*command)
            note(name, tool, how)
        except subprocess.CalledProcessError as error:
            (d / name).unlink(missing_ok=True)
            notes.append(f'{tool}, {how}, {name}: no file. ' + re.sub(r'^\[.*?\] ', '', next((x for x in (error.stderr or error.stdout).splitlines() if 'rror' in x), '').strip().replace(tmp, '')))

    note('test.jpg', 'start', 'sharp withXmp')
    sharp(d, 'keep')
    for kind in ('jpg', 'webp', 'avif', 'png'):
        note(f'sharp-default.{kind}', 'sharp', 'default')
        note(f'sharp-keep.{kind}', 'sharp', '.keepMetadata()')

    im = Image.open(test)
    small = im.resize((800, 800), Image.LANCZOS)
    small.info = dict(im.info)
    for kind in ('jpg', 'webp', 'png'):
        extra = {} if kind == 'png' else {'quality': 85}
        small.save(d / f'pillow-default.{kind}', **extra)
        note(f'pillow-default.{kind}', 'Pillow', 'default')
        if kind != 'png':
            small.save(d / f'pillow-xmp.{kind}', xmp=im.info['xmp'], **extra)
            note(f'pillow-xmp.{kind}', 'Pillow', 'xmp=')
    # PNG has no xmp argument in Pillow: the packet goes in as a text chunk
    from PIL.PngImagePlugin import PngInfo
    info = PngInfo()
    info.add_itxt('XML:com.adobe.xmp', im.info['xmp'].decode('utf-8'))
    small.save(d / 'pillow-pnginfo.png', pnginfo=info)
    note('pillow-pnginfo.png', 'Pillow', 'pnginfo= with add_itxt')

    run('cwebp', '-quiet', '-q', 85, test, '-o', d / 'cwebp-default.webp')
    note('cwebp-default.webp', 'cwebp', 'default')
    for what in ('all', 'xmp'):
        run('cwebp', '-quiet', '-q', 85, '-metadata', what, test, '-o', d / f'cwebp-{what}.webp')
        note(f'cwebp-{what}.webp', 'cwebp', f'-metadata {what}')

    for kind in ('jpg', 'png', 'webp'):
        for name, how, extra in (('default', 'default', ()), ('map', '-map_metadata 0', ('-map_metadata', '0'))):
            attempt(f'ffmpeg-{name}.{kind}', 'ffmpeg', how, 'ffmpeg', '-loglevel', 'error', '-y', '-i', test, *extra, '-vf', 'scale=800:-1', '-frames:v', 1,
                    d / f'ffmpeg-{name}.{kind}')

    attempt('sips-resize.jpg', 'sips', 'default, -Z 800', 'sips', '-Z', 800, test, '--out', d / 'sips-resize.jpg')
    for kind, name in (('png', 'png'), ('heic', 'heic'), ('avif', 'avif'), ('org.webmproject.webp', 'webp')):
        attempt(f'sips-convert.{name}', 'sips', 'default, -s format', 'sips', '-s', 'format', kind, test, '--out', d / f'sips-convert.{name}')

    # A shop's usual route: make it smaller, then turn it into WebP
    route = 'resize, then WebP: '
    run('sips', '-Z', 800, test, '--out', d / 'small.jpg')
    run('cwebp', '-quiet', '-q', 85, d / 'small.jpg', '-o', d / 'route-sips-cwebp.webp')
    note('route-sips-cwebp.webp', 'route', route + 'sips, then cwebp by default')
    run('cwebp', '-quiet', '-q', 85, '-metadata', 'all', d / 'small.jpg', '-o', d / 'route-sips-cwebp-all.webp')
    note('route-sips-cwebp-all.webp', 'route', route + 'sips, then cwebp -metadata all')
    run('cwebp', '-quiet', '-q', 85, '-metadata', 'all', d / 'sharp-default.jpg', '-o', d / 'route-sharp-cwebp-all.webp')
    note('route-sharp-cwebp-all.webp', 'route', route + 'sharp by default, then cwebp -metadata all')

    # The value as the last step, over finished files that do not carry it
    small.save(d / 'finished.webp', quality=85)
    small.save(d / 'finished.jpg', quality=85)
    for kind in ('webp', 'jpg'):
        note(f'finished.{kind}', 'last step', 'finished file, before')
    sharp(d, 'last')
    for kind in ('webp', 'jpg'):
        note(f'last-sharp.{kind}', 'last step', 'sharp withXmp')
        Image.open(d / f'finished.{kind}').save(d / f'last-pillow.{kind}', quality=85, xmp=PACKET.encode('utf-8'))
        note(f'last-pillow.{kind}', 'last step', 'Pillow xmp=')
    run('webpmux', '-set', 'xmp', d / 'packet.xmp', d / 'finished.webp', '-o', d / 'last-webpmux.webp')
    note('last-webpmux.webp', 'last step', 'webpmux -set xmp')

    def pixels_changed(before, after):
        gap = ImageChops.difference(Image.open(d / before).convert('RGB'), Image.open(d / after).convert('RGB'))
        changed = sum(1 for p in gap.getdata() if p != (0, 0, 0))
        return {'file': after, 'pixels_changed_percent': round(100 * changed / (gap.width * gap.height), 2), 'largest_change_of_255': max(top for _, top in gap.getextrema())}

    rewritten = [pixels_changed(f'finished.{k}', f'last-{t}.{k}') for t, k in (('sharp', 'webp'), ('sharp', 'jpg'), ('pillow', 'webp'), ('pillow', 'jpg'), ('webpmux', 'webp'))]

versions.update({
    'Pillow': PIL.__version__, 'libwebp in Pillow': features.version('webp'), 'python': platform.python_version(),
    'cwebp': first_line('cwebp', '-version'), 'webpmux': first_line('webpmux', '-version'),
    'ffmpeg': first_line('ffmpeg', '-version').split()[2], 'sips': first_line('sips', '--version'), 'macOS': platform.mac_ver()[0],
})
notes += [f"{r['file']}: the packet carries the value but a plain search of the bytes does not find it (compressed)" for r in rows if r['value'] and not r['found_in_bytes']]
assert not [r for r in rows if r['found_in_bytes'] and not r['value']], 'the address is in the bytes but the packet was not read'
result = {'value_written': VALUE, 'packet_bytes': len(PACKET.encode('utf-8')), 'versions': versions, 'files': rows, 'notes': notes, 'last_step_rewrites_pixels': rewritten}
(HERE / 'results.json').write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
for r in rows:
    print(f"{r['tool']:<10} {r['how']:<62} {r['file']:<27} {r['bytes']:>7}  {r['value'] or 'none'}")
print(*notes, *rewritten, versions, f"packet: {result['packet_bytes']} bytes", sep='\n')
