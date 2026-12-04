// Low recipe bake-off: why does a Low (free pilot) build come out lumpy or miss parts?
//
// Production Low draws a 1K angle sheet, then builds with TRELLIS v1 from the photo plus all nine
// cells of that sheet. This script takes one photo through the same two steps and then builds the
// same sheet several ways, so the sheet model (Nano Banana 2.1 or Lite, which since #442 draws the
// free sheet whenever 2.1 is slow) and the cells that go into the build can be compared by eye:
//
//   prod      photo + all nine cells (what production does)
//   no-top    photo + the eight turnaround cells (drops the top-down cell)
//   side4     photo + front, right, back and left cells
//   photo     the photo alone
//   t2-mid    TRELLIS.2 Medium on the photo alone (the Medium tier, for reference)
//
// Usage: REPLICATE_API_TOKEN=... bun packages/harness/scripts/low-recipe-bakeoff.ts --spend
//          [--photos=armchair,vase] [--photo-dir=apps/web/public/showcase] [--sheets=nb21,lite,nb21-pose,lite-pose]
//          [--variants=prod,no-top,side4,photo,t2-mid] [--out=low-recipe-out]
// Extra photos can come from the environment: EXTRA_PHOTOS="name=<base64 jpeg>;name2=<base64>".
//
// It spends money on Replicate, so it refuses to run without --spend. It writes every sheet, GLB
// and results.json.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import {
  buildCostUsd,
  buildRequest,
  buildRequestFor,
  checkGlb,
  checkSheet,
  createReplicate,
  cutCells,
  DEFAULT_BUILD_SETTINGS,
  DEFAULT_SHEET_SETTINGS,
  FALLBACK_SHEET_SETTINGS,
  findGlbUrl,
  isSettled,
  LIMITS,
  type Prediction,
  type ReplicateClient,
  SHEET_PROMPT,
  sheetOutputUrl,
  sheetRequest,
} from '../src/index.ts';

// A sentence that pins the pose, tried as a candidate rule for the sheet prompt: the sheet model
// tends to turn a squatting dog into a sitting one in the front view, and TRELLIS blends the
// disagreeing views into lumps.
const POSE_RULE =
  'Pose consistency: every cell shows the same pose of the same subject and only the camera moves. Keep every limb, the head, the tail, straps and accessories exactly where the reference photo has them. Never change a posture (for example from squatting to sitting or standing) and never turn a limb to a different position between cells. For a part the photo does not show, extend the surface that is visible instead of redesigning it.';

const SHEETS = {
  nb21: { settings: DEFAULT_SHEET_SETTINGS, rule: '' },
  lite: { settings: FALLBACK_SHEET_SETTINGS, rule: '' },
  'nb21-pose': { settings: DEFAULT_SHEET_SETTINGS, rule: POSE_RULE },
  'lite-pose': { settings: FALLBACK_SHEET_SETTINGS, rule: POSE_RULE },
} as const;
type SheetId = keyof typeof SHEETS;

// Cell indexes in VIEWS order: front, front_right, right, back_right, back, back_left, left,
// front_left, top.
const CELL_SETS: Record<string, number[] | null> = {
  prod: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  'no-top': [0, 1, 2, 3, 4, 5, 6, 7],
  side4: [0, 2, 4, 6],
};

const arg = (name: string) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const list = (value: string | undefined) => value?.split(',').filter(Boolean);

if (!process.argv.includes('--spend')) {
  console.error('This spends money on Replicate. Run again with --spend.');
  process.exit(1);
}
const token = process.env.REPLICATE_API_TOKEN ?? '';
const out = arg('out') ?? 'low-recipe-out';
const photoDir = arg('photo-dir') ?? 'apps/web/public/showcase';
const sheetIds = (list(arg('sheets')) ?? ['nb21', 'lite']) as SheetId[];
const variants = list(arg('variants')) ?? ['prod', 'no-top', 'side4', 'photo', 't2-mid'];

const photos = new Map<string, Uint8Array>();
const wanted = list(arg('photos'));
for (const file of readdirSync(photoDir).filter((f) => f.endsWith('.jpg'))) {
  const name = file.replace(/\.jpg$/, '');
  if (!wanted || wanted.includes(name))
    photos.set(name, new Uint8Array(readFileSync(`${photoDir}/${file}`)));
}
for (const entry of (process.env.EXTRA_PHOTOS ?? '').split(';').filter(Boolean)) {
  const [name, data] = entry.split('=');
  if (name && data) photos.set(name, new Uint8Array(Buffer.from(data, 'base64')));
}
if (photos.size === 0) throw new Error('No photos to run.');

const client: ReplicateClient = {
  upload: (...args) => createReplicate(token).upload(...args),
  start: (...args) => createReplicate(token).start(...args),
  get: (id) => createReplicate(token).get(id),
  cancel: (id) => createReplicate(token).cancel(id),
};
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function settle(first: Prediction, limitMs: number): Promise<Prediction> {
  let prediction = first;
  const deadline = Date.now() + limitMs;
  while (!isSettled(prediction.status)) {
    if (Date.now() > deadline) throw new Error(`prediction ${prediction.id} timed out`);
    await sleep(4000);
    prediction = await client.get(prediction.id);
  }
  return prediction;
}

async function fetchBytes(url: string): Promise<Uint8Array> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}

type Row = {
  photo: string;
  sheet: string;
  variant: string;
  ok: boolean;
  note: string;
  seconds?: number;
  costUsd?: number;
  glbBytes?: number;
};
const rows: Row[] = [];

async function build(
  photo: string,
  source: Uint8Array,
  sheetId: string,
  variant: string,
  cells: Uint8Array[] | null,
) {
  const dir = `${out}/${photo}`;
  const row: Row = { photo, sheet: sheetId, variant, ok: false, note: '' };
  try {
    const images = [await client.upload(source, `${photo}.jpg`, 'image/jpeg')];
    const picks = CELL_SETS[variant];
    if (cells && picks) {
      for (const index of picks)
        images.push(
          await client.upload(cells[index] as Uint8Array, `view-${index}.png`, 'image/png'),
        );
    }
    const request =
      variant === 't2-mid'
        ? buildRequestFor('medium', images)
        : buildRequest(images, DEFAULT_BUILD_SETTINGS);
    const done = await settle(await client.start('/predictions', request), 15 * 60_000);
    row.seconds = done.metrics?.predict_time;
    row.costUsd = buildCostUsd(done.metrics?.predict_time);
    const url = done.status === 'succeeded' ? findGlbUrl(done.output) : null;
    if (!url) throw new Error(done.error ?? `build ${done.status}`);
    const glb = await fetchBytes(url);
    writeFileSync(`${dir}/${sheetId}-${variant}.glb`, glb);
    const check = checkGlb(glb);
    row.glbBytes = glb.byteLength;
    row.ok = check.ok;
    row.note = check.ok ? 'valid GLB' : `${check.code}: ${check.message}`;
  } catch (error) {
    row.note = error instanceof Error ? error.message : String(error);
  }
  console.log(`${photo} / ${sheetId} / ${variant}: ${row.note}`);
  rows.push(row);
}

async function runPhoto(photo: string, source: Uint8Array) {
  const dir = `${out}/${photo}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/photo.jpg`, source);
  const jobs: Promise<void>[] = [];
  const sheetVariants = variants.filter((v) => v in CELL_SETS);
  for (const sheetId of sheetIds) {
    jobs.push(
      (async () => {
        let sheet: Uint8Array;
        try {
          const sourceUrl = await client.upload(source, `${photo}.jpg`, 'image/jpeg');
          const { settings, rule } = SHEETS[sheetId];
          const request = sheetRequest(
            sourceUrl,
            null,
            undefined,
            settings,
            rule ? `${SHEET_PROMPT}\n${rule}` : SHEET_PROMPT,
          );
          const done = await settle(await client.start(request.path, request.body), 10 * 60_000);
          const url = done.status === 'succeeded' ? sheetOutputUrl(done.output) : null;
          if (!url) throw new Error(done.error ?? `sheet ${done.status}`);
          sheet = await fetchBytes(url);
          writeFileSync(`${dir}/${sheetId}-sheet.png`, sheet);
          const check = await checkSheet(sheet, LIMITS);
          rows.push({
            photo,
            sheet: sheetId,
            variant: 'sheet',
            ok: check.ok,
            note: check.ok ? 'passes the guardrails' : `${check.code}: ${check.message}`,
            seconds: done.metrics?.predict_time,
          });
        } catch (error) {
          const note = error instanceof Error ? error.message : String(error);
          console.log(`${photo} / ${sheetId}: ${note}`);
          rows.push({ photo, sheet: sheetId, variant: 'sheet', ok: false, note });
          return;
        }
        const cells = await cutCells(sheet);
        await Promise.all(sheetVariants.map((v) => build(photo, source, sheetId, v, cells)));
      })(),
    );
  }
  for (const variant of variants.filter((v) => !(v in CELL_SETS)))
    jobs.push(build(photo, source, 'none', variant, null));
  await Promise.all(jobs);
}

await Promise.all([...photos].map(([photo, source]) => runPhoto(photo, source)));
rows.sort((a, b) => a.photo.localeCompare(b.photo) || a.sheet.localeCompare(b.sheet));
writeFileSync(`${out}/results.json`, JSON.stringify(rows, null, 2));
const total = rows.reduce((sum, r) => sum + (r.costUsd ?? 0), 0);
console.log(`Build spend about $${total.toFixed(2)} (plus sheets). Results in ${out}/results.json`);
