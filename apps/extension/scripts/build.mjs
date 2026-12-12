// Builds the unpacked extension into dist/: the bundled service worker, the manifest (with the
// version from package.json), the six languages and the icons. Load dist/ in chrome://extensions.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

const root = new URL('..', import.meta.url);
const at = (path) => new URL(path, root);
const pkg = JSON.parse(await readFile(at('package.json'), 'utf8'));
const manifest = JSON.parse(await readFile(at('manifest.json'), 'utf8'));
// Production unless a build for testing points the extension at another site (`bun run dev`).
const site = process.env.EASYRENDER_EXTENSION_SITE_URL ?? '';

await rm(at('dist'), { recursive: true, force: true });
await mkdir(at('dist'), { recursive: true });
await build({
  entryPoints: [at('src/background.ts').pathname],
  outfile: at('dist/background.js').pathname,
  bundle: true,
  format: 'iife',
  target: `chrome${manifest.minimum_chrome_version}`,
  define: { __SITE_URL__: JSON.stringify(site) },
});
await writeFile(
  at('dist/manifest.json'),
  `${JSON.stringify({ ...manifest, version: pkg.version }, null, 2)}\n`,
);
await cp(at('_locales'), at('dist/_locales'), { recursive: true });
await cp(at('icons'), at('dist/icons'), { recursive: true });
console.log(`Built the extension ${pkg.version} for ${site || 'https://easyrender.ai'} in dist/.`);
