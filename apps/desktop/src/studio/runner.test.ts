import { expect, it } from 'bun:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { StudioJobRecord, StudioToolsStatus } from '../shared/studio-types';
import { LocalStudioRunner } from './runner';

it('fails a job that ends without a 3D model', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'studio-runner-'));
  const tool = { label: '', modelLabel: '', isAvailable: true, version: '1' };
  // Every tool is a program that succeeds and writes nothing.
  class Runner extends LocalStudioRunner {
    protected override jobsRoot = dir;
    override async detectTools(): Promise<StudioToolsStatus> {
      return {
        claude: { ...tool, id: 'claude', binaryPath: 'true' },
        codex: { ...tool, id: 'codex', binaryPath: 'true' },
        blender: { ...tool, id: 'blender', binaryPath: 'true' },
      };
    }
  }
  try {
    const ended = await new Promise<StudioJobRecord>((resolve) => {
      const runner = new Runner({
        userDataDir: dir,
        cleanupScriptPath: 'cleanup.py',
        emit: (event) => {
          if (event.type === 'job-updated' && event.job.finishedAt) resolve(event.job);
        },
      });
      void runner.startJob({ mode: 'generate', model: 'claude-opus-5-6', prompt: 'A stool' });
    });
    expect(ended.status).toBe('failed');
    expect(ended.error).toContain('No 3D model');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
