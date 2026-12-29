import { describe, expect, it } from 'bun:test';
import {
  ASTRA_CODEX_MODEL,
  buildAgentPrompt,
  buildBlenderCleanupArgs,
  buildClaudeArgs,
  buildCodexArgs,
  CLAUDE_OPUS_MODEL,
  candidateBinaryPaths,
  validateStudioRequest,
} from './studio-commands';

describe('studio-commands', () => {
  it('builds Claude Opus 5.6 non-interactive args', () => {
    const args = buildClaudeArgs('Build a wooden table', '/opt/homebrew/bin/blender');
    expect(args).toContain('--model');
    expect(args).toContain(CLAUDE_OPUS_MODEL);
    expect(args).toContain('-p');
    expect(args.at(-1)).toBe('Build a wooden table');
    expect(args[args.indexOf('--setting-sources') + 1]).toBe('project');
    expect(args[args.indexOf('--allowedTools') + 1]).toBe('Bash(/opt/homebrew/bin/blender *)');
  });

  it('builds Astra 6.3 Codex exec args', () => {
    const args = buildCodexArgs('Clean up mesh', '/tmp/job-1');
    expect(args[0]).toBe('exec');
    expect(args).toContain(ASTRA_CODEX_MODEL);
    expect(args).toContain('/tmp/job-1');
    expect(args).toContain('--full-auto');
  });

  it('builds Blender cleanup args with optional reference photo', () => {
    const args = buildBlenderCleanupArgs({
      scriptPath: '/app/dist/blender-cleanup.py',
      inputGlbPath: '/in/chair.glb',
      outputGlbPath: '/out/cleaned.glb',
      previewPath: '/out/preview.png',
      photoPath: '/in/chair.jpg',
    });
    expect(args).toContain('--background');
    expect(args).toContain('--python');
    expect(args).toContain('/app/dist/blender-cleanup.py');
    expect(args).toContain('--photo');
    expect(args).toContain('/in/chair.jpg');
  });

  it('includes reopened-GLB verification rules in generated prompts', () => {
    const prompt = buildAgentPrompt({
      request: {
        mode: 'generate',
        model: 'claude-opus-5-6',
        photoPath: '/photos/table.jpg',
        prompt: 'Oak bedside table',
        dimensionsCm: '50x40x60',
      },
      workspaceDir: '/tmp/job-2',
      outputGlbPath: '/tmp/job-2/output.glb',
      previewPath: '/tmp/job-2/preview.png',
      blenderPath: '/opt/homebrew/bin/blender',
      cleanupScriptPath: '/app/dist/blender-cleanup.py',
    });
    expect(prompt).toContain('Reopen the exported GLB');
    expect(prompt).toContain('Bump nodes');
    expect(prompt).toContain('50x40x60');
  });

  it('validates requests before spawning local processes', () => {
    expect(
      validateStudioRequest({ mode: 'generate', model: 'claude-opus-5-6', prompt: '' }),
    ).toBeTruthy();
    expect(
      validateStudioRequest({ mode: 'cleanup', model: 'gpt-6.3-astra', prompt: '' }),
    ).toBeTruthy();
    expect(
      validateStudioRequest({
        mode: 'generate',
        model: 'blender-only',
        photoPath: '/a.png',
        prompt: '',
      }),
    ).toBeTruthy();
    expect(
      validateStudioRequest({
        mode: 'cleanup',
        model: 'blender-only',
        glbPath: '/a.glb',
        prompt: '',
      }),
    ).toBeNull();
  });

  it('includes macOS default install locations for local tools', () => {
    expect(candidateBinaryPaths('blender', '/Users/test')).toContain(
      '/Applications/Blender.app/Contents/MacOS/Blender',
    );
    expect(candidateBinaryPaths('claude', '/Users/test')).toContain(
      '/Users/test/.local/bin/claude',
    );
    expect(candidateBinaryPaths('codex', '/Users/test')).toContain('/opt/homebrew/bin/codex');
  });
});
