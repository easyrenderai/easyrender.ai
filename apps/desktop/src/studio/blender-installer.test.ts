import { afterEach, beforeEach, describe, expect, it } from 'bun:test';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { BLENDER_VERSION, type BlenderBuild } from '../shared/blender-release';
import type { BlenderInstallState } from '../shared/studio-types';
import { BlenderInstaller } from './blender-installer';

// A stand-in for Blender: a tar with one script, served by a local server.
let dir: string;
let root: string;
let server: ReturnType<typeof Bun.serve>;
let archive: Buffer;
let respond: () => Response;

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'blender-installer-'));
  root = path.join(dir, 'root');
  fs.mkdirSync(path.join(dir, 'pkg'));
  fs.writeFileSync(path.join(dir, 'pkg', 'blender'), '#!/bin/sh\necho Blender 5\n', {
    mode: 0o755,
  });
  execFileSync('tar', ['-cJf', path.join(dir, 'a.tar.xz'), '-C', dir, 'pkg']);
  archive = fs.readFileSync(path.join(dir, 'a.tar.xz'));
  respond = () => new Response(new Uint8Array(archive));
  server = Bun.serve({ port: 0, fetch: () => respond() });
});

afterEach(() => {
  server.stop(true);
  fs.rmSync(dir, { recursive: true, force: true });
});

function installer(changes: Partial<BlenderBuild> = {}) {
  const states: BlenderInstallState[] = [];
  const build: BlenderBuild = {
    url: `http://127.0.0.1:${server.port}/blender`,
    sha256: crypto.createHash('sha256').update(archive).digest('hex'),
    bytes: archive.length,
    archive: 'tar.xz',
    executable: ['pkg', 'blender'],
    ...changes,
  };
  return { states, it: new BlenderInstaller({ root, build, emit: (s) => states.push(s) }) };
}
const binary = () => path.join(root, BLENDER_VERSION, 'pkg', 'blender');

describe('BlenderInstaller', () => {
  it('leaves a working Blender and no temporary files', async () => {
    const run = installer();
    expect(await run.it.install()).toEqual({ status: 'installed' });
    expect(execFileSync(binary(), { encoding: 'utf8' })).toContain('Blender');
    expect(fs.readdirSync(root)).toEqual([BLENDER_VERSION]);
    expect(run.states.map((s) => s.status)).toContain('unpacking');
  });

  it('refuses a file that is not the official one', async () => {
    const run = installer({ sha256: '0'.repeat(64) });
    expect(await run.it.install()).toEqual({ status: 'failed', reason: 'checksum' });
    expect(fs.readdirSync(root)).toEqual([]);
  });

  it('reports a failed download and works on the next try', async () => {
    const run = installer();
    const ok = respond;
    respond = () => new Response('no', { status: 503 });
    expect(await run.it.install()).toEqual({ status: 'failed', reason: 'download' });
    respond = ok;
    expect(await run.it.install()).toEqual({ status: 'installed' });
  });

  it('reports an archive without a working Blender', async () => {
    const run = installer({ executable: ['pkg', 'missing'] });
    expect(await run.it.install()).toEqual({ status: 'failed', reason: 'unpack' });
    expect(fs.existsSync(path.join(root, BLENDER_VERSION))).toBe(false);
  });

  it('goes back to the start when cancelled', async () => {
    respond = () =>
      new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(new Uint8Array(10));
          },
        }),
      );
    const run = installer();
    const done = run.it.install();
    await Bun.sleep(100);
    run.it.cancel();
    expect(await done).toEqual({ status: 'idle' });
    expect(fs.readdirSync(root)).toEqual([]);
  });

  it('stops before the download when the disk is too full', async () => {
    const run = installer({ bytes: Number.MAX_SAFE_INTEGER });
    expect(await run.it.install()).toEqual({ status: 'failed', reason: 'disk' });
  });
});
