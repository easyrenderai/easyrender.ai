// Zips dist/ for the Chrome Web Store upload: release/easyrender-extension-<version>.zip.
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, rm } from 'node:fs/promises';

const root = new URL('..', import.meta.url);
const { version } = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
const file = new URL(`release/easyrender-extension-${version}.zip`, root).pathname;
await mkdir(new URL('release', root), { recursive: true });
await rm(file, { force: true });
execFileSync('zip', ['-r', '-X', file, '.'], {
  cwd: new URL('dist', root).pathname,
  stdio: 'ignore',
});
console.log(`Packed ${file}`);
