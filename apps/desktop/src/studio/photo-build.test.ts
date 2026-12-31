import { afterEach, beforeEach, expect, it } from 'bun:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildFromPhoto } from './photo-build';

let dir: string;
beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'photo-build-'));
  fs.writeFileSync(path.join(dir, 'photo.jpg'), 'photo');
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

/**
 * Stands in for the agents and Blender. A model is its text; `prefers` says which text a reviewer
 * likes best, and `firstShown` makes it biased to whatever it sees first.
 */
function build(options: {
  models: (string | null)[];
  outlines?: Record<string, number>;
  prefers?: string[] | 'firstShown';
  faults?: string[];
  correction?: string;
}) {
  const logs: string[] = [];
  const { prefers = [], faults = [] } = options;
  const workspaceDir = fs.mkdtempSync(path.join(dir, 'job-'));
  const result = buildFromPhoto({
    request: {
      mode: 'generate',
      model: 'claude-opus-5-6',
      photoPath: path.join(dir, 'photo.jpg'),
      prompt: '',
    },
    workspaceDir,
    blenderPath: 'blender',
    checkScriptPath: 'check.py',
    agents: ['claude', 'claude'],
    isCancelled: () => false,
    log: (line) => logs.push(line),
    runAgent: async (_agent, _prompt, cwd, label) => {
      expect(fs.existsSync(path.join(cwd, 'photo.jpg'))).toBe(true);
      if (label.startsWith('build-')) {
        const model = options.models[Number(label.at(-1)) - 1];
        if (model) fs.writeFileSync(path.join(cwd, 'model.glb'), model);
      } else if (label === 'correction') {
        fs.writeFileSync(path.join(cwd, 'model.glb'), options.correction ?? 'worse');
      } else {
        const shown = ['A', 'B']
          .map((letter) => path.join(cwd, `${letter}-views.png`))
          .filter((file) => fs.existsSync(file))
          .map((file) => fs.readFileSync(file, 'utf8'));
        const rank = (model: string | undefined) =>
          prefers === 'firstShown' || !model ? 0 : prefers.indexOf(model);
        const better = shown[1] && rank(shown[1]) > rank(shown[0]) ? 'B' : 'A';
        fs.writeFileSync(
          path.join(cwd, 'review.json'),
          JSON.stringify({ better, faults: { A: faults, B: faults } }),
        );
      }
    },
    runBlender: async (args) => {
      const model = fs.readFileSync(args[args.indexOf('--glb') + 1] ?? '', 'utf8');
      if (model === 'broken') throw new Error('Blender exited with code 1');
      const out = args[args.indexOf('--out') + 1] ?? '';
      fs.mkdirSync(out, { recursive: true });
      fs.writeFileSync(
        path.join(out, 'check.json'),
        JSON.stringify({
          outline: options.outlines?.[model] ?? 0.9,
          problems: model.includes('no UV') ? ['Rim has no UV map'] : [],
        }),
      );
      for (const view of ['match', 'views']) fs.writeFileSync(path.join(out, `${view}.png`), model);
    },
  });
  return result.then(({ glbPath }) => ({ model: fs.readFileSync(glbPath, 'utf8'), logs }));
}

it('hands over the build the reviewer prefers in both orders', async () => {
  expect((await build({ models: ['plain', 'good'], prefers: ['plain', 'good'] })).model).toBe(
    'good',
  );
  expect((await build({ models: ['good', 'plain'], prefers: ['plain', 'good'] })).model).toBe(
    'good',
  );
});

it('lets the outline decide when the reviewer just likes the first one', async () => {
  const outlines = { one: 0.8, two: 0.95 };
  const { model } = await build({ models: ['one', 'two'], outlines, prefers: 'firstShown' });
  expect(model).toBe('two');
});

it('uses the other build when one is missing or does not open', async () => {
  expect((await build({ models: [null, 'good'] })).model).toBe('good');
  expect((await build({ models: ['good', 'broken'] })).model).toBe('good');
  await expect(build({ models: [null, 'broken'] })).rejects.toThrow('No 3D model');
});

it('keeps a correction only when it is clearly better', async () => {
  const faults = ['Left side panel is missing'];
  const prefers = ['worse', 'one', 'two', 'fixed'];
  const base = { models: ['one', 'two'], faults };
  expect((await build({ ...base, prefers, correction: 'fixed' })).model).toBe('fixed');
  expect((await build({ ...base, prefers, correction: 'worse' })).model).toBe('two');
  expect((await build({ ...base, prefers, correction: 'broken' })).model).toBe('two');
  const unsure = await build({ ...base, prefers: 'firstShown', correction: 'fixed' });
  expect(unsure.model).toBe('one');
});

it('corrects a file that breaks on the web even when the reviewer sees no fault', async () => {
  const models = ['no UV', 'no UV'];
  const repaired = await build({ models, prefers: 'firstShown', correction: 'repaired' });
  expect(repaired.model).toBe('repaired');
  const still = await build({ models, prefers: 'firstShown', correction: 'still no UV' });
  expect(still.model).toBe('no UV');
});
