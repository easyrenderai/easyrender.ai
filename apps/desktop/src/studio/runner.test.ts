import { afterEach, beforeEach, expect, it } from 'bun:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { StudioJobRecord, StudioJobRequest, StudioToolsStatus } from '../shared/studio-types';
import { LocalStudioRunner } from './runner';

let dir: string;
beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'studio-runner-'));
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

/** Runs a job in which every tool is a program that succeeds and writes nothing. */
function runJob(
  request: StudioJobRequest,
  binaryPath = 'true',
  isSignedIn = true,
): Promise<StudioJobRecord> {
  const tool = {
    label: '',
    modelLabel: '',
    isAvailable: true,
    isSignedIn,
    version: '1',
    binaryPath,
  };
  class Runner extends LocalStudioRunner {
    protected override jobsRoot = path.join(dir, 'jobs');
    override async detectTools(): Promise<StudioToolsStatus> {
      return {
        claude: { ...tool, id: 'claude' },
        codex: { ...tool, id: 'codex' },
        blender: { ...tool, id: 'blender', isSignedIn: true },
      };
    }
  }
  return new Promise((resolve, reject) => {
    const runner = new Runner({
      userDataDir: dir,
      cleanupScriptPath: 'cleanup.py',
      checkScriptPath: 'check.py',
      emit: (event) => {
        if (event.type === 'job-updated' && event.job.finishedAt) resolve(event.job);
      },
    });
    runner.startJob(request).catch(reject);
  });
}

it('fails a job that ends without a 3D model', async () => {
  const ended = await runJob({ mode: 'generate', model: 'claude-opus-5-6', prompt: 'A stool' });
  expect(ended.status).toBe('failed');
  expect(ended.error).toContain('No 3D model');
});

it('gives the agent the photo inside its job folder, the only place it may read', async () => {
  const photoPath = path.join(dir, 'My chair.JPG');
  fs.writeFileSync(photoPath, 'photo');
  const ended = await runJob({ mode: 'generate', model: 'claude-opus-5-6', photoPath, prompt: '' });
  expect(path.dirname(ended.photoPath ?? '')).toBe(ended.workspaceDir);
  expect(fs.readFileSync(ended.photoPath ?? '', 'utf8')).toBe('photo');
  expect(ended.previewImages).toEqual([]);
  expect(ended.name).toBe('My chair');
});

it('does not hand back the input model as the cleaned one', async () => {
  const glbPath = path.join(dir, 'chair.glb');
  fs.writeFileSync(glbPath, 'glb');
  const ended = await runJob({ mode: 'cleanup', model: 'claude-opus-5-6', glbPath, prompt: '' });
  expect(path.dirname(ended.glbPath ?? '')).toBe(ended.workspaceDir);
  expect(ended.status).toBe('failed');
});

it('ends when the agent exits, even if something it started is still running', async () => {
  const agent = path.join(dir, 'agent.sh');
  fs.writeFileSync(agent, '#!/bin/sh\nsleep 12 &\n', { mode: 0o755 });
  const ended = await runJob(
    { mode: 'generate', model: 'claude-opus-5-6', prompt: 'A stool' },
    agent,
  );
  expect(ended.status).toBe('failed');
  // macOS checks a new script before its first start, which can take seconds.
}, 10_000);

it('does not start a job with an agent that is signed out', async () => {
  const request: StudioJobRequest = { mode: 'generate', model: 'gpt-6.3-astra', prompt: 'A stool' };
  await expect(runJob(request, 'true', false)).rejects.toThrow('codex login');
  expect(fs.existsSync(path.join(dir, 'jobs'))).toBe(false);
});
