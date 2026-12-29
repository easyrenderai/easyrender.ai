import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { promisify } from 'node:util';
import { BLENDER_VERSION, type BlenderBuild } from '../shared/blender-release';
import type { BlenderInstallState } from '../shared/studio-types';

const execFileAsync = promisify(execFile);
// No bytes for this long means the connection is dead, not slow.
const STALL_MS = 60_000;
const PROGRESS_STEP_MS = 250;
const UNPACK_TIMEOUT_MS = 10 * 60_000;
// The archive plus the unpacked app, with room to spare.
const FREE_SPACE_FACTOR = 5;

async function unpack(
  build: BlenderBuild,
  archive: string,
  into: string,
  signal: AbortSignal,
): Promise<void> {
  const options = { signal, timeout: UNPACK_TIMEOUT_MS };
  if (build.archive !== 'dmg') {
    // Windows ships bsdtar, which also reads zip. Named in full so a GNU tar on PATH is not used.
    const tar =
      process.platform === 'win32'
        ? path.join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'tar.exe')
        : 'tar';
    await execFileAsync(tar, ['-xf', archive, '-C', into], options);
    return;
  }
  const mount = `${into}-mount`;
  fs.mkdirSync(mount, { recursive: true });
  await execFileAsync(
    'hdiutil',
    ['attach', archive, '-nobrowse', '-readonly', '-noautoopen', '-mountpoint', mount],
    options,
  );
  try {
    await execFileAsync(
      'ditto',
      [path.join(mount, 'Blender.app'), path.join(into, 'Blender.app')],
      options,
    );
  } finally {
    await execFileAsync('hdiutil', ['detach', mount, '-force']);
    fs.rmdirSync(mount);
  }
}

/** Downloads the official Blender, checks it and puts it in easyrender's own folder. */
export class BlenderInstaller {
  private controller: AbortController | null = null;
  private state: BlenderInstallState = { status: 'idle' };

  constructor(
    private readonly options: {
      root: string;
      build: BlenderBuild | null;
      emit: (state: BlenderInstallState) => void;
    },
  ) {}

  getState(): BlenderInstallState {
    return this.state;
  }

  cancel(): void {
    this.controller?.abort();
  }

  async install(): Promise<BlenderInstallState> {
    const { build, root } = this.options;
    if (this.controller) return this.state;
    if (!build) return this.set({ status: 'failed', reason: 'unsupported' });

    const controller = new AbortController();
    this.controller = controller;
    let work: string | null = null;
    try {
      fs.mkdirSync(root, { recursive: true });
      const disk = await fs.promises.statfs(root);
      if (disk.bavail * disk.bsize < build.bytes * FREE_SPACE_FACTOR)
        return this.set({ status: 'failed', reason: 'disk' });

      // Inside `root`, so the last step is a rename: a half-unpacked copy is never found.
      work = fs.mkdtempSync(path.join(root, '.installing-'));
      const archive = path.join(work, `blender.${build.archive}`);
      this.set({ status: 'downloading', receivedBytes: 0, totalBytes: build.bytes });
      const digest = await this.download(build, archive, controller);
      if (digest !== build.sha256) return this.set({ status: 'failed', reason: 'checksum' });

      this.set({ status: 'unpacking' });
      const unpacked = path.join(work, 'app');
      fs.mkdirSync(unpacked);
      await unpack(build, archive, unpacked, controller.signal);
      await execFileAsync(path.join(unpacked, ...build.executable), ['--version'], {
        signal: controller.signal,
        timeout: 60_000,
      });

      const target = path.join(root, BLENDER_VERSION);
      fs.rmSync(target, { recursive: true, force: true });
      fs.renameSync(unpacked, target);
      return this.set({ status: 'installed' });
    } catch {
      const isStalled = controller.signal.reason === 'stalled';
      if (controller.signal.aborted && !isStalled) return this.set({ status: 'idle' });
      const reason = this.state.status === 'unpacking' ? 'unpack' : 'download';
      return this.set({ status: 'failed', reason });
    } finally {
      this.controller = null;
      if (work) fs.rmSync(work, { recursive: true, force: true });
    }
  }

  private async download(
    build: BlenderBuild,
    archive: string,
    controller: AbortController,
  ): Promise<string> {
    const hash = crypto.createHash('sha256');
    let receivedBytes = 0;
    let lastEmit = 0;
    const stalled = () => controller.abort('stalled');
    let stall = setTimeout(stalled, STALL_MS);
    try {
      const response = await fetch(build.url, { signal: controller.signal });
      if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);
      const meter = new Transform({
        transform: (chunk: Buffer, _encoding, done) => {
          clearTimeout(stall);
          stall = setTimeout(stalled, STALL_MS);
          hash.update(chunk);
          receivedBytes += chunk.length;
          const now = Date.now();
          if (now - lastEmit >= PROGRESS_STEP_MS) {
            lastEmit = now;
            this.set({ status: 'downloading', receivedBytes, totalBytes: build.bytes });
          }
          done(null, chunk);
        },
      });
      await pipeline(response.body, meter, fs.createWriteStream(archive), {
        signal: controller.signal,
      });
      return hash.digest('hex');
    } finally {
      clearTimeout(stall);
    }
  }

  private set(state: BlenderInstallState): BlenderInstallState {
    this.state = state;
    this.options.emit(state);
    return state;
  }
}
