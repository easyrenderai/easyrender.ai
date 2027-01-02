// Ships the desktop app for Macs with an Apple chip. Runs on the Mac that holds the Developer ID
// certificate: `bun run release 0.1.0`, or with `--check` to build and verify without publishing.
import { copyFile, mkdtemp, readdir, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { $ } from 'bun';

const FEED = 'desktop-latest';
const args = process.argv.slice(2);
const isCheck = args.includes('--check');
const version = args.find((arg) => /^\d+\.\d+\.\d+$/.test(arg));
const tag = `desktop-v${version}`;

function stop(message: string): never {
  console.error(message);
  process.exit(1);
}

if (!version) stop('Usage: bun run release 0.1.0 [--check]');
for (const name of ['APPLE_API_KEY', 'APPLE_API_KEY_ID', 'APPLE_API_ISSUER']) {
  if (!process.env[name]) stop(`Set ${name}: Apple notarises the app with it.`);
}

const commit = (await $`git rev-parse HEAD`.text()).trim();
if (!isCheck) {
  await $`git fetch --quiet --tags origin`;
  if ((await $`git status --porcelain`.text()).trim())
    stop('Commit or remove local changes first.');
  if ((await $`git merge-base --is-ancestor ${commit} origin/main`.nothrow()).exitCode !== 0)
    stop('Release a commit that is on main.');
  if ((await $`git tag --list ${tag}`.text()).trim()) stop(`${tag} already exists.`);
}

await rm('release', { recursive: true, force: true });
await $`bun install --frozen-lockfile`;
await $`bun run typecheck`;
await $`bun run test`;
await $`bun run build`;
// Without a certificate or a notarised result the build fails instead of making an unsigned app.
await $`bunx electron-builder --mac --publish never -c.forceCodeSigning=true -c.mac.notarize=true -c.extraMetadata.version=${version}`;

const files = (await readdir('release')).map((name) => path.join('release', name));
const ending = (...ends: string[]) =>
  files.filter((file) => ends.some((end) => file.endsWith(end)));
const [dmg] = ending('.dmg');
if (!dmg || ending('.zip').length !== 1) stop('The build made no installer.');

// What a user's Mac checks when they open the download.
const mount = await mkdtemp(path.join(os.tmpdir(), 'easyrender-dmg-'));
await $`hdiutil attach -quiet -readonly -nobrowse -mountpoint ${mount} ${dmg}`;
try {
  const app = path.join(mount, 'Easy Render.app');
  await $`codesign --verify --deep --strict ${app}`;
  await $`xcrun stapler validate ${app}`;
  await $`spctl --assess --type execute --verbose=2 ${app}`;
  const built =
    await $`defaults read ${path.join(app, 'Contents/Info')} CFBundleShortVersionString`;
  if (built.text().trim() !== version) stop(`The app says it is ${built.text().trim()}.`);
} finally {
  await $`hdiutil detach -quiet ${mount}`;
}
if (isCheck) {
  console.log(`${dmg} is signed, notarised and ready. Nothing was published.`);
  process.exit(0);
}

// Never GitHub's "latest" release: that one belongs to the website.
await $`gh release create ${tag} ${ending('.dmg', '.zip')} --target ${commit} --latest=false --title ${`Desktop ${version}`} --notes ${'Easy Render for Macs with an Apple chip.'}`;

// Installed apps read this second release, and the website links to its easy-render-mac.dmg. The feed file goes last, and older files stay, so an
// update that is already downloading still finds its file.
if ((await $`gh release view ${FEED}`.quiet().nothrow()).exitCode !== 0) {
  await $`gh release create ${FEED} --target ${commit} --latest=false --title ${'Desktop update feed'} --notes ${'Installed apps read their updates here. To install, use easy-render-mac.dmg.'}`;
}
await $`gh release upload ${FEED} ${ending('.zip', '.blockmap')} --clobber`;
await $`gh release upload ${FEED} ${path.join('release', 'latest-mac.yml')} --clobber`;
const download = path.join('release', 'easy-render-mac.dmg');
await copyFile(dmg, download);
await $`gh release upload ${FEED} ${download} --clobber`;
console.log(`${tag} is out.`);
