// Stand-ins for Replicate and OpenRouter on the test copy. Every photo passes the screen, every
// angle sheet is the same drawing, and a High build returns a model as heavy as a real one (about
// 30 MB and a million triangles), so the memory it takes to prepare is the real one too.
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { crc32, deflateSync } from 'node:zlib';

const PORT = 3917;
const DELAY_MS = 600;

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body) >>> 0, 8 + data.length);
  return out;
}

function png(side, paint) {
  const rows = Buffer.alloc(side * (1 + side * 3));
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) rows.set(paint(x, y), y * (1 + side * 3) + 1 + x * 3);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(side, 0);
  header.writeUInt32BE(side, 4);
  header.set([8, 2], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows, { level: 3 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// Nine different views on white, which the sheet checks accept.
function angleSheet(side = 1056) {
  const cell = side / 3;
  return png(side, (x, y) => {
    const view = Math.floor(y / cell) * 3 + Math.floor(x / cell);
    const [left, top] = [x % cell, y % cell];
    const isObject =
      Math.abs(left - cell / 2) < cell * (0.16 + 0.025 * view) &&
      top > cell * 0.2 &&
      top < cell * 0.8;
    const tone = 30 + view * 18;
    return isObject ? [tone, tone + (left % 40), 60 + view * 12] : [255, 255, 255];
  });
}

// A dented ball of `grid` x `grid` squares with two textures.
function model(grid, textureSide) {
  const vertices = (grid + 1) ** 2;
  const positions = new Float32Array(vertices * 3);
  const normals = new Float32Array(vertices * 3);
  const uvs = new Float32Array(vertices * 2);
  const indices = new Uint32Array(grid * grid * 6);
  const min = [9, 9, 9];
  const max = [-9, -9, -9];
  for (let row = 0, i = 0; row <= grid; row++)
    for (let column = 0; column <= grid; column++, i++) {
      const around = (column / grid) * Math.PI * 2;
      const down = (row / grid) * Math.PI;
      const radius =
        0.5 +
        0.02 * Math.sin(around * 9) * Math.sin(down * 7) +
        0.0004 * Math.sin(column * 1.7 + row * 2.3);
      const normal = [
        Math.sin(down) * Math.cos(around),
        Math.cos(down),
        Math.sin(down) * Math.sin(around),
      ];
      for (let axis = 0; axis < 3; axis++) {
        normals[i * 3 + axis] = normal[axis];
        positions[i * 3 + axis] = normal[axis] * radius;
        min[axis] = Math.min(min[axis], positions[i * 3 + axis]);
        max[axis] = Math.max(max[axis], positions[i * 3 + axis]);
      }
      uvs.set([column / grid, row / grid], i * 2);
    }
  for (let row = 0, at = 0; row < grid; row++)
    for (let column = 0; column < grid; column++, at += 6) {
      const a = row * (grid + 1) + column;
      const b = a + grid + 1;
      indices.set([a, b, a + 1, a + 1, b, b + 1], at);
    }
  const colour = png(textureSide, (x, y) => [
    (x >> 4) & 255,
    ((y >> 4) + ((x ^ y) & 3)) & 255,
    120,
  ]);
  const surface = png(textureSide / 2, (x, y) => [0, ((x + y) >> 3) & 255, ((x ^ y) & 1) * 4]);
  const parts = [positions, normals, uvs, indices, colour, surface].map((part) =>
    Buffer.from(part.buffer, part.byteOffset, part.byteLength),
  );
  let length = 0;
  const bufferViews = parts.map((part, i) => {
    const view = { buffer: 0, byteOffset: length, byteLength: part.length };
    if (i < 4) view.target = i < 3 ? 34962 : 34963;
    length += Math.ceil(part.length / 4) * 4;
    return view;
  });
  const float = (bufferView, type, extra = {}) => ({
    bufferView,
    componentType: 5126,
    count: vertices,
    type,
    ...extra,
  });
  let json = Buffer.from(
    JSON.stringify({
      asset: { version: '2.0' },
      scene: 0,
      scenes: [{ nodes: [0] }],
      nodes: [{ mesh: 0 }],
      meshes: [
        {
          primitives: [
            { attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 }, indices: 3, material: 0 },
          ],
        },
      ],
      materials: [
        {
          pbrMetallicRoughness: {
            baseColorTexture: { index: 0 },
            metallicRoughnessTexture: { index: 1 },
          },
        },
      ],
      textures: [{ source: 0 }, { source: 1 }],
      images: [
        { bufferView: 4, mimeType: 'image/png' },
        { bufferView: 5, mimeType: 'image/png' },
      ],
      accessors: [
        float(0, 'VEC3', { min, max }),
        float(1, 'VEC3'),
        float(2, 'VEC2'),
        { bufferView: 3, componentType: 5125, count: indices.length, type: 'SCALAR' },
      ],
      bufferViews,
      buffers: [{ byteLength: length }],
    }),
  );
  json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 32)]);
  const out = Buffer.alloc(28 + json.length + length);
  out.write('glTF');
  out.writeUInt32LE(2, 4);
  out.writeUInt32LE(out.length, 8);
  out.writeUInt32LE(json.length, 12);
  out.write('JSON', 16);
  json.copy(out, 20);
  out.writeUInt32LE(length, 20 + json.length);
  out.write('BIN\0', 24 + json.length);
  parts.forEach((part, i) => {
    part.copy(out, 28 + json.length + bufferViews[i].byteOffset);
  });
  return out;
}

const files = { sheet: angleSheet(), high: model(708, 4096), low: model(220, 2048) };
const predictions = new Map();

createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://providers');
  const origin = `http://${request.headers.host}`;
  const json = (status, body) => {
    response.writeHead(status, { 'content-type': 'application/json' });
    response.end(JSON.stringify(body));
  };
  const file = /^\/files\/(sheet|high|low)-/.exec(pathname)?.[1];
  if (file) {
    response.writeHead(200, {
      'content-type': file === 'sheet' ? 'image/png' : 'model/gltf-binary',
      'content-length': files[file].length,
    });
    return void response.end(files[file]);
  }
  if (pathname === '/openrouter/v1/messages') {
    request.resume();
    return json(200, {
      id: 'test',
      type: 'message',
      role: 'assistant',
      model: 'test',
      content: [{ type: 'text', text: '{"explicit": false}' }],
      stop_reason: 'end_turn',
      stop_sequence: null,
      usage: { input_tokens: 1, output_tokens: 1 },
    });
  }
  if (request.method === 'POST' && pathname.endsWith('/predictions')) {
    const chunks = [];
    for await (const part of request) chunks.push(part);
    const input = JSON.parse(Buffer.concat(chunks).toString()).input ?? {};
    // Sheets run on a named model, builds on a pinned version.
    const build = input.decimation_target >= 500_000 ? 'high' : 'low';
    const kind = pathname.startsWith('/v1/models/') ? 'sheet' : build;
    const id = `${kind}-${randomUUID()}`;
    predictions.set(id, Date.now());
    return json(201, { id, status: 'starting' });
  }
  const id = /^\/v1\/predictions\/([^/]+)$/.exec(pathname)?.[1];
  const startedAt = id && predictions.get(id);
  if (!startedAt) return json(404, { detail: 'not found' });
  if (Date.now() - startedAt < DELAY_MS) return json(200, { id, status: 'processing' });
  // The app only takes a model whose address ends in .glb.
  const output = `${origin}/files/${id}`;
  return json(200, {
    id,
    status: 'succeeded',
    output: id.startsWith('sheet') ? [`${output}.png`] : { model_file: `${output}.glb` },
    metrics: { predict_time: 1 },
  });
}).listen(PORT, () => console.log('providers ready'));
