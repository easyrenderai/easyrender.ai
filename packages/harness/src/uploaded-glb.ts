import sharp from 'sharp';
import { type Check, checkGlb, type GlbMeasures } from './guardrails';

// A model somebody uploads is untrusted: the server decodes it to make the viewing copy, and every
// visitor's phone opens it. Files we build ourselves are checked by checkGlb alone. This adds what
// a hostile or broken file could abuse: links to other servers, data that unpacks to far more than
// its size, and node graphs that never end.

export const MAX_UPLOADED_GLB_BYTES = 40 * 1024 * 1024;
const MAX_JSON_BYTES = 8 * 1024 * 1024;
const MAX_NODES = 20_000;
const MAX_ACCESSORS = 60_000;
const MAX_DECODED_BYTES = 128 * 1024 * 1024;
const MAX_MATERIALS = 1000;
const MAX_IMAGES = 48;
const MAX_IMAGE_PIXELS = 8192 * 8192;
const MAX_TOTAL_PIXELS = 4 * MAX_IMAGE_PIXELS;

// Each of these makes the file smaller than what it unpacks to, or draws one mesh many times.
const REFUSED_EXTENSIONS = new Set([
  'KHR_draco_mesh_compression',
  'EXT_meshopt_compression',
  'KHR_meshopt_compression',
  'KHR_texture_basisu',
  'EXT_mesh_gpu_instancing',
]);
const IMAGE_FORMATS: ReadonlySet<string | undefined> = new Set(['png', 'jpeg', 'webp']);
const COMPONENT_BYTES: Record<number, number> = {
  5120: 1,
  5121: 1,
  5122: 2,
  5123: 2,
  5125: 4,
  5126: 4,
};
const TYPE_SIZE: Record<string, number> = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16,
};

type Entry = Record<string, unknown>;
type Range = { start: number; end: number };

const isCount = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

class InvalidGlb extends Error {}

function entries(json: Entry, key: string, max: number): Entry[] {
  const value = json[key] ?? [];
  if (!Array.isArray(value) || value.length > max) throw new InvalidGlb(key);
  for (const item of value)
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new InvalidGlb(key);
  return value as Entry[];
}

function readChunks(bytes: Uint8Array): { json: Entry; binary: Uint8Array } {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const jsonBytes = view.getUint32(12, true);
  const jsonEnd = 20 + jsonBytes;
  if (jsonBytes > MAX_JSON_BYTES || jsonEnd + 8 > bytes.byteLength) throw new InvalidGlb('chunk');
  const binaryEnd = jsonEnd + 8 + view.getUint32(jsonEnd, true);
  if (view.getUint32(jsonEnd + 4, true) !== 0x004e4942 || binaryEnd > bytes.byteLength)
    throw new InvalidGlb('binary');
  const json: unknown = JSON.parse(new TextDecoder().decode(bytes.subarray(20, jsonEnd)));
  if (!json || typeof json !== 'object' || Array.isArray(json)) throw new InvalidGlb('json');
  return { json: json as Entry, binary: bytes.subarray(jsonEnd + 8, binaryEnd) };
}

/** Every node has at most one parent and no node is its own ancestor, as glTF requires. */
function assertTree(nodes: Entry[]) {
  const parents = new Map<number, number>();
  nodes.forEach((node, index) => {
    const children = node.children ?? [];
    if (!Array.isArray(children)) throw new InvalidGlb('children');
    for (const child of children) {
      if (!isCount(child) || child >= nodes.length || parents.has(child))
        throw new InvalidGlb('children');
      parents.set(child, index);
    }
  });
  const rooted = new Set<number>();
  for (const start of nodes.keys()) {
    const path = new Set<number>();
    let index: number | undefined = start;
    while (index !== undefined && !rooted.has(index)) {
      if (path.has(index)) throw new InvalidGlb('cycle');
      path.add(index);
      index = parents.get(index);
    }
    for (const seen of path) rooted.add(seen);
  }
}

function readViews(json: Entry, binaryBytes: number): Range[] {
  return entries(json, 'bufferViews', MAX_ACCESSORS).map((item) => {
    const start = item.byteOffset ?? 0;
    const length = item.byteLength;
    if (item.buffer !== 0 || !isCount(start) || !isCount(length) || start + length > binaryBytes)
      throw new InvalidGlb('bufferView');
    return { start, end: start + length };
  });
}

function assertAccessors(json: Entry, views: Range[]) {
  let decoded = 0;
  for (const accessor of entries(json, 'accessors', MAX_ACCESSORS)) {
    const size =
      (TYPE_SIZE[String(accessor.type)] ?? Number.NaN) *
      (COMPONENT_BYTES[Number(accessor.componentType)] ?? Number.NaN);
    // Without stored data an accessor is all zeros, at any length it cares to state.
    if (!isCount(accessor.count) || !isCount(accessor.bufferView) || !views[accessor.bufferView])
      throw new InvalidGlb('accessor');
    decoded += accessor.count * size;
    if (!(decoded <= MAX_DECODED_BYTES)) throw new InvalidGlb('accessor size');
  }
}

async function assertImages(json: Entry, views: Range[], binary: Uint8Array) {
  let pixels = 0;
  for (const image of entries(json, 'images', MAX_IMAGES)) {
    const range = isCount(image.bufferView) ? views[image.bufferView] : undefined;
    if (image.uri !== undefined || !range) throw new InvalidGlb('image');
    const { format, width, height } = await sharp(binary.subarray(range.start, range.end), {
      limitInputPixels: MAX_IMAGE_PIXELS,
    }).metadata();
    pixels += width * height;
    if (
      !IMAGE_FORMATS.has(format) ||
      width * height > MAX_IMAGE_PIXELS ||
      pixels > MAX_TOTAL_PIXELS
    )
      throw new InvalidGlb('image size');
  }
}

/** Checks a model that came from a user's computer before it is decoded, stored or served. */
export async function checkUploadedGlb(bytes: Uint8Array): Promise<Check<GlbMeasures>> {
  const refuse = (code: string, message: string): Check<GlbMeasures> => ({
    ok: false,
    code,
    message,
  });
  if (bytes.byteLength > MAX_UPLOADED_GLB_BYTES)
    return refuse('glb_large', 'The 3D model is larger than 40 MB.');
  try {
    const { json, binary } = readChunks(bytes);
    for (const key of ['extensionsUsed', 'extensionsRequired']) {
      const names = json[key] ?? [];
      if (!Array.isArray(names)) throw new InvalidGlb(key);
      if (names.some((name) => REFUSED_EXTENSIONS.has(name)))
        return refuse('glb_compressed', 'Export the 3D model without compression.');
    }
    const buffers = entries(json, 'buffers', 1);
    if (buffers.some((buffer) => buffer.uri !== undefined)) throw new InvalidGlb('buffer');
    assertTree(entries(json, 'nodes', MAX_NODES));
    entries(json, 'materials', MAX_MATERIALS);
    const views = readViews(json, binary.byteLength);
    assertAccessors(json, views);
    await assertImages(json, views, binary);
    if (!entries(json, 'meshes', MAX_NODES).length)
      return refuse('glb_empty', 'The file has no 3D model in it.');
    return checkGlb(bytes);
  } catch {
    return refuse('glb_invalid', 'The 3D model file is not valid.');
  }
}
