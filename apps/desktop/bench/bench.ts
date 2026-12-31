// Is the Local 3D Studio better than asking the same agent directly? Three steps, each can be started
// again and only does what is missing. See README.md in this folder.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { ASTRA_CODEX_MODEL, buildClaudeArgs } from '../src/shared/studio-commands';
import { LocalStudioRunner } from '../src/studio/runner';

const VERDICTS = ['shape', 'materials', 'overall'] as const;
type Judgement = Record<(typeof VERDICTS)[number], string> & { reason: string; first: string };

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    photos: { type: 'string' },
    out: { type: 'string' },
    truth: { type: 'string' },
    arms: { type: 'string', default: 'plain,studio' },
    jobs: { type: 'string', default: '2' },
    blender: { type: 'string', default: 'blender' },
  },
});
const out = path.resolve(required('out'));
const arms = values.arms.split(',');

function required(name: 'photos' | 'out'): string {
  const value = values[name];
  if (!value) throw new Error(`--${name} is required`);
  return value;
}

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function run(command: string, args: string[], cwd: string): Promise<number | null> {
  return new Promise((resolve, reject) => {
    const log = fs.openSync(path.join(cwd, 'log.txt'), 'a');
    const child = spawn(command, args, { cwd, stdio: ['ignore', log, log] });
    fs.closeSync(log);
    child.on('error', reject);
    child.on('close', resolve);
  });
}

async function inParallel<T>(items: T[], work: (item: T) => Promise<void>): Promise<void> {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: Number(values.jobs) }, async () => {
      for (let item = queue.shift(); item !== undefined; item = queue.shift()) await work(item);
    }),
  );
}

async function buildStudio(photoPath: string, dir: string): Promise<void> {
  class Runner extends LocalStudioRunner {
    protected override jobsRoot = path.join(dir, 'jobs');
  }
  const model = await new Promise<string | undefined>((resolve, reject) => {
    const runner = new Runner({
      userDataDir: dir,
      cleanupScriptPath: '',
      checkScriptPath: path.join(import.meta.dir, '../src/studio/model-check.py'),
      emit: (event) => {
        if (event.type === 'job-log') {
          fs.appendFileSync(path.join(dir, 'log.txt'), `${event.line}\n`);
        } else if (event.job.finishedAt) {
          resolve(event.job.outputGlbPath);
        }
      },
    });
    runner
      .startJob({ mode: 'generate', model: 'claude-opus-5-6', photoPath, prompt: '' })
      .catch(reject);
  });
  if (model) fs.copyFileSync(model, path.join(dir, 'model.glb'));
}

/** The plain agent gets the same model and permissions as the studio, and one plain sentence. */
async function buildPlain(photoPath: string, dir: string): Promise<void> {
  const photo = path.join(dir, 'photo.jpg');
  fs.copyFileSync(photoPath, photo);
  const prompt = `Turn the product in this photo into a 3D model: ${photo}\nBlender is installed at ${values.blender}. Save the model as ${path.join(dir, 'model.glb')}`;
  await run('claude', buildClaudeArgs(prompt, values.blender), dir);
}

async function build(): Promise<void> {
  const photosDir = path.resolve(required('photos'));
  const names = fs.readdirSync(photosDir).filter((file) => file.endsWith('.jpg'));
  const todo = names.flatMap((file) => arms.map((arm) => ({ file, arm })));
  await inParallel(todo, async ({ file, arm }) => {
    const photoDir = path.join(out, path.basename(file, '.jpg'));
    const dir = path.join(photoDir, arm);
    const rowPath = path.join(dir, 'row.json');
    if (fs.existsSync(rowPath)) return;
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    fs.copyFileSync(path.join(photosDir, file), path.join(photoDir, 'photo.jpg'));
    const started = Date.now();
    await (arm === 'plain' ? buildPlain : buildStudio)(path.join(photosDir, file), dir);
    const row = {
      isBuilt: fs.existsSync(path.join(dir, 'model.glb')),
      seconds: Math.round((Date.now() - started) / 1000),
    };
    fs.writeFileSync(rowPath, JSON.stringify(row));
    print(`${file} ${arm} ${JSON.stringify(row)}`);
  });
}

function builtModels(): { photo: string; arm: string; dir: string }[] {
  return fs
    .readdirSync(out)
    .flatMap((photo) => arms.map((arm) => ({ photo, arm, dir: path.join(out, photo, arm) })))
    .filter(({ dir }) => fs.existsSync(path.join(dir, 'model.glb')));
}

async function score(): Promise<void> {
  const script = path.join(import.meta.dir, 'score.py');
  await inParallel(builtModels(), async ({ photo, arm, dir }) => {
    if (fs.existsSync(path.join(dir, 'sheet.jpg'))) return;
    const truth = values.truth && path.resolve(values.truth, `${photo}.glb`);
    const args = [path.join(dir, 'model.glb'), dir];
    if (truth && fs.existsSync(truth)) args.push(truth);
    const code = await run(
      values.blender,
      ['-b', '--python-exit-code', '1', '--python', script, '--', ...args],
      dir,
    );
    const result = code === 0 ? fs.readFileSync(path.join(dir, 'score.json'), 'utf8') : 'FAILED';
    print(`${photo} ${arm} ${result}`);
  });
}

const JUDGE_PROMPT = `The first image is a product photo. The second image is 3D model A and the third is 3D model B, each shown from eight sides, 45 degrees apart. Both were built from that one photo.
You buy 3D models for an online shop. Decide which model you would publish as this product. Judge only the images. Which side a sheet starts from, overall scale and lighting do not matter.
shape: which has the truer form, proportions and parts, from every side. materials: which has the truer colour and surface. overall: which you would publish. Use tie only when you truly cannot choose. Give one short reason naming the visible difference.`;

const JUDGE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: [...VERDICTS, 'reason'],
  properties: {
    ...Object.fromEntries(
      VERDICTS.map((name) => [name, { type: 'string', enum: ['A', 'B', 'tie'] }]),
    ),
    reason: { type: 'string' },
  },
};

/** A model from another maker judges, so no model grades itself. It never sees which arm is which. */
async function judgeOnce(photo: string, shown: string[], resultPath: string): Promise<void> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'judge-'));
  fs.copyFileSync(path.join(out, photo, 'photo.jpg'), path.join(dir, 'photo.jpg'));
  for (const [index, arm] of shown.entries()) {
    fs.copyFileSync(path.join(out, photo, arm, 'sheet.jpg'), path.join(dir, `${'AB'[index]}.jpg`));
  }
  fs.writeFileSync(path.join(dir, 'schema.json'), JSON.stringify(JUDGE_SCHEMA));
  const images = ['photo.jpg', 'A.jpg', 'B.jpg'].flatMap((file) => ['-i', file]);
  const flags = ['--ephemeral', '--skip-git-repo-check', '--ignore-user-config', '-s', 'read-only'];
  const answer = ['--output-schema', 'schema.json', '-o', 'answer.json'];
  await run(
    'codex',
    ['exec', '-m', ASTRA_CODEX_MODEL, ...flags, ...answer, ...images, '--', JUDGE_PROMPT],
    dir,
  );
  const answerPath = path.join(dir, 'answer.json');
  if (!fs.existsSync(answerPath)) return print(`${photo}: the judge gave no answer, run it again`);
  const raw = JSON.parse(fs.readFileSync(answerPath, 'utf8'));
  const named = VERDICTS.map((name) => [name, shown['AB'.indexOf(raw[name])] ?? 'tie']);
  const judgement = { ...Object.fromEntries(named), reason: raw.reason, first: shown[0] };
  fs.writeFileSync(resultPath, JSON.stringify(judgement));
  fs.rmSync(dir, { recursive: true, force: true });
}

async function judge(): Promise<void> {
  const [one, two] = arms;
  if (!one || !two) throw new Error('--arms needs two names to compare');
  const isScored = (photo: string, arm: string) =>
    fs.existsSync(path.join(out, photo, arm, 'sheet.jpg'));
  const photos = fs
    .readdirSync(out)
    .filter((photo) => isScored(photo, one) && isScored(photo, two))
    .sort();
  const rounds = photos.flatMap((photo) =>
    [
      [one, two],
      [two, one],
    ].map((shown) => ({
      photo,
      shown,
      resultPath: path.join(out, photo, `judge-${shown.join('-')}.json`),
    })),
  );
  await inParallel(
    rounds.filter(({ resultPath }) => !fs.existsSync(resultPath)),
    ({ photo, shown, resultPath }) => judgeOnce(photo, shown, resultPath),
  );

  // A win counts only when both orders agree; anything else is a split.
  const tally = Object.fromEntries(
    VERDICTS.map((name) => [name, { [one]: 0, [two]: 0, tie: 0, split: 0 }]),
  );
  for (const photo of photos) {
    const results = rounds
      .filter((round) => round.photo === photo && fs.existsSync(round.resultPath))
      .map(({ resultPath }): Judgement => JSON.parse(fs.readFileSync(resultPath, 'utf8')));
    const [a, b] = results;
    if (!a || !b) continue;
    for (const name of VERDICTS) {
      const counts = tally[name];
      const key = a[name] === b[name] ? a[name] : 'split';
      if (counts) counts[key] = (counts[key] ?? 0) + 1;
    }
    print(`${photo}: ${a.overall} / ${b.overall} | ${a.reason}`);
  }
  print(JSON.stringify(tally, null, 2));
}

const steps: Record<string, () => Promise<void>> = { build, score, judge };
const step = steps[positionals[0] ?? ''];
if (!step) throw new Error('Say which step: build, score or judge');
await step();
