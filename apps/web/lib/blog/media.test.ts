import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BLOG_IMAGES, BLOG_MODELS } from './images';

// The media a guide may show are a closed list (images.ts). The list and the files must agree:
// every entry exists on disk at the size it declares (next/image reserves that box, so a wrong
// size distorts the picture or shifts the page), every file in the guides' media folders is in the
// list or linked from a page (a file nobody shows is shipped to every deploy for nothing), and no
// picture is heavier than a guide page can afford.

const PUBLIC = join(process.cwd(), 'public');
const MEDIA_FOLDERS = ['/blog/figures', '/blog/illustrations', '/blog/models'];
/** A figure or illustration this heavy needs to be re-encoded (WebP at about quality 80). */
const MAX_PICTURE_BYTES = 300 * 1024;
const PICTURE = /\.(webp|jpe?g|png)$/i;

type Size = { width: number; height: number };

/** Pixel size from the file header: PNG, JPEG and WebP (lossy, lossless and extended). */
function imageSize(data: Buffer): Size | null {
  if (data.subarray(1, 4).toString('latin1') === 'PNG') {
    return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  }
  if (data[0] === 0xff && data[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < data.length) {
      if (data[offset] !== 0xff) return null;
      const marker = data[offset + 1] as number;
      const length = data.readUInt16BE(offset + 2);
      // Start of frame: every SOFn except DHT (C4), JPG (C8) and DAC (CC).
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: data.readUInt16BE(offset + 7), height: data.readUInt16BE(offset + 5) };
      }
      offset += 2 + length;
    }
    return null;
  }
  if (data.subarray(0, 4).toString('latin1') === 'RIFF') {
    const chunk = data.subarray(12, 16).toString('latin1');
    if (chunk === 'VP8 ') {
      return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
    }
    if (chunk === 'VP8L') {
      const bits = data.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === 'VP8X') {
      return { width: data.readUIntLE(24, 3) + 1, height: data.readUIntLE(27, 3) + 1 };
    }
  }
  return null;
}

const sizeOf = (path: string): Size | null => imageSize(readFileSync(join(PUBLIC, path)));
const exists = (path: string): boolean => {
  try {
    return statSync(join(PUBLIC, path)).isFile();
  } catch {
    return false;
  }
};

function filesUnder(folder: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(join(PUBLIC, folder), { withFileTypes: true })) {
    const path = `${folder}/${entry.name}`;
    if (entry.isDirectory()) out.push(...filesUnder(path));
    else if (entry.isFile() && !entry.name.startsWith('.')) out.push(path);
  }
  return out;
}

/** Every markdown page under content/: guides and comparisons, in every language. */
function contentText(folder = join(process.cwd(), 'content')): string {
  return readdirSync(folder, { withFileTypes: true })
    .map((entry) => {
      const path = join(folder, entry.name);
      if (entry.isDirectory()) return contentText(path);
      return entry.name.endsWith('.md') ? readFileSync(path, 'utf8') : '';
    })
    .join('\n');
}

describe('reading a picture size from its header', () => {
  it('reads PNG, JPEG and the three kinds of WebP', () => {
    const png = Buffer.alloc(24);
    png.write('\x89PNG', 0, 'latin1');
    png.writeUInt32BE(640, 16);
    png.writeUInt32BE(480, 20);
    expect(imageSize(png)).toEqual({ width: 640, height: 480 });

    // SOI, an APP0 segment of 4 bytes, then SOF0 with height 300 and width 400.
    const jpeg = Buffer.from([
      0xff, 0xd8, 0xff, 0xe0, 0x00, 0x04, 0x00, 0x00, 0xff, 0xc0, 0x00, 0x11, 0x08, 0x01, 0x2c,
      0x01, 0x90, 0x03,
    ]);
    expect(imageSize(jpeg)).toEqual({ width: 400, height: 300 });

    const webp = (chunk: string, write: (data: Buffer) => void) => {
      const data = Buffer.alloc(32);
      data.write('RIFF', 0, 'latin1');
      data.write('WEBP', 8, 'latin1');
      data.write(chunk, 12, 'latin1');
      write(data);
      return data;
    };
    const lossy = webp('VP8 ', (data) => {
      data.writeUInt16LE(1280, 26);
      data.writeUInt16LE(720, 28);
    });
    const lossless = webp('VP8L', (data) => data.writeUInt32LE((800 - 1) | ((584 - 1) << 14), 21));
    const extended = webp('VP8X', (data) => {
      data.writeUIntLE(1618 - 1, 24, 3);
      data.writeUIntLE(520 - 1, 27, 3);
    });
    expect(imageSize(lossy)).toEqual({ width: 1280, height: 720 });
    expect(imageSize(lossless)).toEqual({ width: 800, height: 584 });
    expect(imageSize(extended)).toEqual({ width: 1618, height: 520 });
    expect(imageSize(Buffer.from('not a picture'))).toBeNull();
  });
});

describe('the guides’ media on disk', () => {
  it('has every registered picture at its registered pixel size', () => {
    const wrong: string[] = [];
    for (const [path, size] of Object.entries(BLOG_IMAGES)) {
      if (!exists(path)) {
        wrong.push(`${path}: missing`);
        continue;
      }
      const actual = sizeOf(path);
      if (actual?.width !== size.width || actual?.height !== size.height) {
        wrong.push(
          `${path}: registered ${size.width}x${size.height}, file ${JSON.stringify(actual)}`,
        );
      }
    }
    expect(wrong).toEqual([]);
  });

  it('has every registered 3D model and its poster, at the poster’s registered size', () => {
    const wrong: string[] = [];
    for (const [path, model] of Object.entries(BLOG_MODELS)) {
      if (!exists(path)) wrong.push(`${path}: missing`);
      if (!exists(model.poster)) {
        wrong.push(`${model.poster}: missing`);
        continue;
      }
      const actual = sizeOf(model.poster);
      if (actual?.width !== model.width || actual?.height !== model.height) {
        wrong.push(
          `${model.poster}: registered ${model.width}x${model.height}, file ${JSON.stringify(actual)}`,
        );
      }
    }
    expect(wrong).toEqual([]);
  });

  it('keeps no file in the media folders that is neither registered nor linked from a page', () => {
    const registered = new Set([
      ...Object.keys(BLOG_IMAGES),
      ...Object.keys(BLOG_MODELS),
      ...Object.values(BLOG_MODELS).map((model) => model.poster),
    ]);
    const pages = contentText();
    const orphans = MEDIA_FOLDERS.flatMap(filesUnder).filter(
      (path) => !registered.has(path) && !pages.includes(`](${path}`),
    );
    expect(orphans.sort()).toEqual([]);
  });

  it('keeps every picture in the media folders under 300 KB', () => {
    const heavy = MEDIA_FOLDERS.flatMap(filesUnder)
      .filter((path) => PICTURE.test(path))
      .map((path) => ({ path, bytes: statSync(join(PUBLIC, path)).size }))
      .filter(({ bytes }) => bytes > MAX_PICTURE_BYTES)
      .map(({ path, bytes }) => `${path}: ${Math.round(bytes / 1024)} KB`);
    expect(heavy).toEqual([]);
  });
});
