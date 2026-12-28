import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { zipSync } from 'fflate';
import { PLUGIN_ZIPS, type PluginZip } from './plugin-downloads';

// One fixed date, so the same source always gives the same file.
const MODIFIED = new Date('2026-01-01T00:00:00');

/** Reads the source, so it only runs at build time (the route is prerendered) and in tests. */
export function buildPluginZip(file: PluginZip): Uint8Array<ArrayBuffer> {
  const source = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    '../../plugins',
    PLUGIN_ZIPS[file],
  );
  const folder = path.basename(source);
  const files = readdirSync(source, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
    .map((entry) => path.join(entry.parentPath, entry.name))
    .map((full) => ({ full, name: path.relative(source, full).split(path.sep).join('/') }))
    .filter(({ name }) => !name.startsWith('tests/'))
    .sort((a, b) => a.name.localeCompare(b.name));
  return zipSync(
    Object.fromEntries(
      files.map(({ full, name }) => [`${folder}/${name}`, new Uint8Array(readFileSync(full))]),
    ),
    { level: 9, mtime: MODIFIED },
  );
}
