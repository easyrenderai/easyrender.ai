// Vendor image-to-3D bake-off: builds photos with Tripo H3.1, Meshy 6, Hunyuan 3.1 and Rodin Gen-2 (all through fal, one
// card-billed key) so they can be compared with the TRELLIS builds in docs/benchmarks. Each model
// gets the photo alone, like the TRELLIS.2 Medium and High rows. Shape and texture are judged by a
// person looking at the GLBs; the script reports what code can see: size, triangles and which PBR
// maps the file carries.
//
// Usage: FAL_KEY=... bun packages/harness/scripts/vendor3d-bakeoff.ts --spend
//          [--candidates=tripo-std,tripo-hd,meshy6,hunyuan-pro,hunyuan-rapid,rodin2] [--photos=armchair,david]
//          [--photo-dir=packages/harness/scripts/fixtures/sculptures] [--out=vendor3d-out]
//
// It spends money on fal, so it refuses to run without --spend. Prices are fal's list prices for
// the model pages (2026-12-01); Tripo's own list price for the same settings is the same.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, extname } from 'node:path';
import { checkGlb } from '../src/index.ts';

type Candidate = {
  id: string;
  model: string;
  listedUsd: number;
  input: Record<string, unknown>;
  // The input field that takes the photo (image_url unless the model says otherwise), and whether
  // it takes a list of URLs.
  imageField?: string;
  isImageList?: boolean;
};

const CANDIDATES: Candidate[] = [
  {
    // Standard geometry and texture with PBR maps, 200,000 faces: the Medium settings of TRELLIS.2.
    id: 'tripo-std',
    model: 'tripo3d/h3.1/image-to-3d',
    listedUsd: 0.3,
    input: {
      pbr: true,
      texture_quality: 'standard',
      geometry_quality: 'standard',
      face_limit: 200_000,
    },
  },
  {
    // Detailed geometry and HD texture ($0.30 + $0.10 + $0.20), 500,000 faces: the High settings.
    id: 'tripo-hd',
    model: 'tripo3d/h3.1/image-to-3d',
    listedUsd: 0.6,
    input: {
      pbr: true,
      texture_quality: 'detailed',
      geometry_quality: 'detailed',
      face_limit: 500_000,
    },
  },
  {
    id: 'meshy6',
    model: 'fal-ai/meshy/v6/image-to-3d',
    listedUsd: 0.8,
    input: {
      enable_pbr: true,
      should_remesh: true,
      target_polycount: 200_000,
      topology: 'triangle',
    },
  },
  {
    // Textured with PBR maps ($0.375 + $0.15), the default 500,000 faces (a custom count costs more).
    id: 'hunyuan-pro',
    model: 'fal-ai/hunyuan-3d/v3.1/pro/image-to-3d',
    listedUsd: 0.525,
    imageField: 'input_image_url',
    input: { generate_type: 'Normal', enable_pbr: true },
  },
  {
    // The cheap Hunyuan 3.1, textured without PBR maps.
    id: 'hunyuan-rapid',
    model: 'fal-ai/hunyuan-3d/v3.1/rapid/image-to-3d',
    listedUsd: 0.225,
    imageField: 'input_image_url',
    input: { enable_pbr: false },
  },
  {
    // Rodin Gen-2, 500,000 triangles, PBR.
    id: 'rodin2',
    model: 'fal-ai/hyper3d/rodin/v2',
    listedUsd: 0.4,
    imageField: 'input_image_urls',
    isImageList: true,
    input: { quality_mesh_option: '500K Triangle', material: 'PBR', geometry_file_format: 'glb' },
  },
];

const arg = (name: string) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const list = (value: string | undefined) => value?.split(',').filter(Boolean);

if (!process.argv.includes('--spend')) {
  console.error('This spends money on fal. Run again with --spend.');
  process.exit(1);
}
const falKey = process.env.FAL_KEY ?? '';
if (!falKey) {
  console.error('FAL_KEY is not set. Nothing was run or spent.');
  process.exit(1);
}

const out = arg('out') ?? 'vendor3d-out';
const photoDir = arg('photo-dir') ?? 'apps/web/public/showcase';
const wantedCandidates = list(arg('candidates'));
const wantedPhotos = list(arg('photos'));
const photos = readdirSync(photoDir)
  .filter((file) => /\.jpe?g$/i.test(file) && !file.includes('-angles'))
  .map((file) => basename(file, extname(file)))
  .filter((name) => !wantedPhotos || wantedPhotos.includes(name));
const candidates = CANDIDATES.filter((c) => !wantedCandidates || wantedCandidates.includes(c.id));
if (photos.length === 0 || candidates.length === 0) throw new Error('Nothing selected to run.');

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const headers = { Authorization: `Key ${falKey}`, 'Content-Type': 'application/json' };

// The first URL in the output that points at a GLB, else null.
function glbUrl(value: unknown): string | null {
  if (typeof value === 'string') return /^https?:\/\/[^\s]+\.glb(\?|$)/i.test(value) ? value : null;
  if (Array.isArray(value)) return value.map(glbUrl).find(Boolean) ?? null;
  if (value && typeof value === 'object') {
    // Prefer the named main file over the variants list.
    const record = value as Record<string, unknown>;
    for (const key of ['model_glb', 'model_mesh', 'pbr_model', 'glb']) {
      const found = glbUrl(record[key]);
      if (found) return found;
    }
    return Object.values(record).map(glbUrl).find(Boolean) ?? null;
  }
  return null;
}

async function runFal(candidate: Candidate, jpeg: Uint8Array) {
  const dataUri = `data:image/jpeg;base64,${Buffer.from(jpeg).toString('base64')}`;
  const queued = await fetch(`https://queue.fal.run/${candidate.model}`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      ...candidate.input,
      [candidate.imageField ?? 'image_url']: candidate.isImageList ? [dataUri] : dataUri,
    }),
  });
  if (!queued.ok) throw new Error(`fal ${queued.status} ${(await queued.text()).slice(0, 200)}`);
  const job = (await queued.json()) as {
    status_url: string;
    response_url: string;
    cancel_url?: string;
  };
  const deadline = Date.now() + 25 * 60_000;
  for (;;) {
    if (Date.now() > deadline) {
      if (job.cancel_url) await fetch(job.cancel_url, { method: 'PUT', headers }).catch(() => {});
      throw new Error('fal request timed out and was cancelled');
    }
    await sleep(4000);
    const status = (await (await fetch(job.status_url, { headers })).json()) as {
      status?: string;
    };
    if (status.status === 'COMPLETED') break;
    if (status.status && !['IN_QUEUE', 'IN_PROGRESS'].includes(status.status)) {
      throw new Error(`fal status ${status.status}`);
    }
  }
  const result = await fetch(job.response_url, { headers });
  if (!result.ok)
    throw new Error(`fal result ${result.status} ${(await result.text()).slice(0, 300)}`);
  return (await result.json()) as unknown;
}

type GlbFacts = {
  triangles: number;
  materials: number;
  textures: number;
  hasBaseColor: boolean;
  hasMetalRough: boolean;
  hasNormal: boolean;
};

// What the GLB carries: triangles and which texture slots its materials use.
function glbFacts(bytes: Uint8Array): GlbFacts {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const jsonLength = view.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + jsonLength))) as {
    accessors?: { count: number }[];
    meshes?: { primitives: { indices?: number; mode?: number }[] }[];
    materials?: {
      pbrMetallicRoughness?: { baseColorTexture?: unknown; metallicRoughnessTexture?: unknown };
      normalTexture?: unknown;
    }[];
    textures?: unknown[];
  };
  let triangles = 0;
  for (const mesh of json.meshes ?? []) {
    for (const primitive of mesh.primitives) {
      const index = primitive.indices;
      if (index !== undefined && (primitive.mode ?? 4) === 4) {
        triangles += (json.accessors?.[index]?.count ?? 0) / 3;
      }
    }
  }
  const materials = json.materials ?? [];
  return {
    triangles,
    materials: materials.length,
    textures: json.textures?.length ?? 0,
    hasBaseColor: materials.some((m) => m.pbrMetallicRoughness?.baseColorTexture),
    hasMetalRough: materials.some((m) => m.pbrMetallicRoughness?.metallicRoughnessTexture),
    hasNormal: materials.some((m) => m.normalTexture),
  };
}

type Row = {
  photo: string;
  candidate: string;
  ok: boolean;
  note: string;
  seconds?: number;
  costUsd?: number;
  bytes?: number;
  facts?: GlbFacts;
};

async function runOne(photo: string, candidate: Candidate): Promise<Row> {
  const row: Row = { photo, candidate: candidate.id, ok: false, note: '' };
  const started = Date.now();
  try {
    const dir = `${out}/${photo}`;
    mkdirSync(dir, { recursive: true });
    const jpeg = new Uint8Array(readFileSync(`${photoDir}/${photo}.jpg`));
    const output = await runFal(candidate, jpeg);
    row.seconds = (Date.now() - started) / 1000;
    row.costUsd = candidate.listedUsd;
    writeFileSync(`${dir}/${candidate.id}.output.json`, JSON.stringify(output, null, 2));
    const url = glbUrl(output);
    if (!url) throw new Error('the output has no .glb URL (see the output json)');
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} answered ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    writeFileSync(`${dir}/${candidate.id}.glb`, bytes);
    row.bytes = bytes.byteLength;
    const check = checkGlb(bytes);
    row.ok = check.ok;
    row.note = check.ok ? 'valid GLB' : `${check.code}: ${check.message}`;
    if (check.ok) row.facts = glbFacts(bytes);
  } catch (error) {
    row.note = error instanceof Error ? error.message : String(error);
  }
  return row;
}

mkdirSync(out, { recursive: true });
const jobs = photos.flatMap((photo) => candidates.map((candidate) => ({ photo, candidate })));
const rows: Row[] = [];
let next = 0;
await Promise.all(
  Array.from({ length: 3 }, async () => {
    while (next < jobs.length) {
      const job = jobs[next++];
      if (!job) return;
      const row = await runOne(job.photo, job.candidate);
      rows.push(row);
      console.log(`${row.photo} / ${row.candidate}: ${row.note}`);
    }
  }),
);

rows.sort((a, b) => a.photo.localeCompare(b.photo) || a.candidate.localeCompare(b.candidate));
writeFileSync(`${out}/results.json`, `${JSON.stringify(rows, null, 2)}\n`);
const usd = (value: number | undefined) => (value === undefined ? '-' : `$${value.toFixed(2)}`);
const mb = (value: number | undefined) => (value === undefined ? '-' : (value / 1e6).toFixed(1));
const yes = (value: boolean | undefined) => (value === undefined ? '-' : value ? 'yes' : 'no');
const summary = [
  '# Vendor 3D bake-off',
  '',
  '| photo | candidate | result | seconds | cost | MB | triangles | base colour | metal/rough | normal |',
  '|---|---|---|---|---|---|---|---|---|---|',
  ...rows.map(
    (r) =>
      `| ${r.photo} | ${r.candidate} | ${r.ok ? 'ok' : 'FAIL'} ${r.note.replace(/\|/g, '/')} | ${r.seconds?.toFixed(0) ?? '-'} | ${usd(r.costUsd)} | ${mb(r.bytes)} | ${r.facts ? Math.round(r.facts.triangles) : '-'} | ${yes(r.facts?.hasBaseColor)} | ${yes(r.facts?.hasMetalRough)} | ${yes(r.facts?.hasNormal)} |`,
  ),
  '',
  'Cost is the fal list price per build. Shape and texture are judged by eye on the GLBs.',
  '',
].join('\n');
writeFileSync(`${out}/summary.md`, summary);
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY)
  writeFileSync(process.env.GITHUB_STEP_SUMMARY, summary, { flag: 'a' });
if (!rows.some((row) => row.ok)) {
  console.error('No candidate produced a usable model.');
  process.exit(1);
}
