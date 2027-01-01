// Bundles the Electron main process, preloads, and Local 3D Studio assets into dist/.
import { copyFile, mkdir } from 'node:fs/promises';
import { build } from 'esbuild';

const shared = { bundle: true, platform: 'node', target: 'node22', external: ['electron'] };

const SAMPLE_PHOTOS = ['bedside-table', 'vase', 'swivel-chair', 'armchair'];

await mkdir('dist/samples', { recursive: true });

await Promise.all([
  build({ ...shared, entryPoints: ['src/main.ts'], outfile: 'dist/main.js', format: 'cjs' }),
  // Sandboxed preloads have to be single CommonJS files that only require electron.
  build({ ...shared, entryPoints: ['src/preload.ts'], outfile: 'dist/preload.cjs', format: 'cjs' }),
  build({
    ...shared,
    entryPoints: ['src/preload-studio.ts'],
    outfile: 'dist/preload-studio.cjs',
    format: 'cjs',
  }),
  build({
    bundle: true,
    platform: 'browser',
    target: 'chrome130',
    entryPoints: ['src/studio/renderer.ts'],
    outfile: 'dist/studio.js',
    format: 'iife',
  }),
  // The same photos the website shows, so there is one copy of each in the repo.
  ...SAMPLE_PHOTOS.map((name) =>
    copyFile(`../web/public/showcase/${name}.jpg`, `dist/samples/${name}.jpg`),
  ),
  copyFile('src/studio/studio.html', 'dist/studio.html'),
  copyFile('src/studio/studio.css', 'dist/studio.css'),
  copyFile('src/studio/blender-cleanup.py', 'dist/blender-cleanup.py'),
  copyFile('src/studio/model-check.py', 'dist/model-check.py'),
]);
