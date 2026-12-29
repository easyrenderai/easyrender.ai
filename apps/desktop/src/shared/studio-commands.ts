// Pure command and prompt builders for Local 3D Studio.
// No Electron imports so everything here is unit tested with `bun test`.

import path from 'node:path';
import type { StudioJobRequest } from './studio-types';

export const CLAUDE_OPUS_MODEL = 'claude-opus-5-6';
export const ASTRA_CODEX_MODEL = 'gpt-6.3-astra';

export interface CommandSpec {
  command: string;
  args: string[];
  cwd: string;
}

/**
 * `acceptEdits` covers files only, and a `-p` run has nobody to approve a command, so Claude is
 * refused Blender unless it is named here. Nothing else is allowed. Personal settings are left out: a
 * hook that rewrites commands makes Claude refuse them, and a job has to behave the same everywhere.
 */
export function buildClaudeArgs(prompt: string, blenderPath: string): string[] {
  return [
    '-p',
    '--model',
    CLAUDE_OPUS_MODEL,
    '--setting-sources',
    'project',
    '--permission-mode',
    'acceptEdits',
    '--allowedTools',
    `Bash(${blenderPath} *)`,
    '--output-format',
    'text',
    prompt,
  ];
}

export function buildCodexArgs(prompt: string, workspaceDir: string): string[] {
  return ['exec', '-m', ASTRA_CODEX_MODEL, '-C', workspaceDir, '--full-auto', prompt];
}

export function buildBlenderCleanupArgs(options: {
  scriptPath: string;
  inputGlbPath: string;
  outputGlbPath: string;
  previewPath: string;
  photoPath?: string;
}): string[] {
  const args = [
    '--background',
    '--python',
    options.scriptPath,
    '--',
    '--input',
    options.inputGlbPath,
    '--output',
    options.outputGlbPath,
    '--preview',
    options.previewPath,
  ];
  if (options.photoPath) {
    args.push('--photo', options.photoPath);
  }
  return args;
}

export function buildAgentPrompt(options: {
  request: StudioJobRequest;
  workspaceDir: string;
  outputGlbPath: string;
  previewPath: string;
  blenderPath: string;
  cleanupScriptPath: string;
  stage?: 'plan' | 'build' | 'single';
}): string {
  const { request, workspaceDir, outputGlbPath, previewPath, blenderPath, cleanupScriptPath } =
    options;
  const stage = options.stage ?? 'single';
  const lines: string[] = [];

  if (stage === 'plan') {
    lines.push(
      'You are the 3D technical director (Claude Opus 5.6) for easyrender Local 3D Studio.',
      'Inspect the inputs and write a concise, actionable Blender build/cleanup specification to `plan.md` in the workspace.',
      'Do not run long renders; focus on exact geometry proportions, named parts, material roughness/metallic targets, and glTF export rules.',
    );
  } else if (stage === 'build') {
    lines.push(
      'You are the Blender 3D engineer (Astra 6.3) for easyrender Local 3D Studio.',
      'Read `plan.md` in the workspace if present, then write and execute the Blender Python script to produce the final validated GLB and preview render.',
    );
  } else {
    lines.push(
      'You are a local Blender 3D artist and engineer for easyrender Local 3D Studio.',
      'Complete the requested 3D job locally using Blender with zero paid cloud API calls.',
    );
  }

  lines.push(
    '',
    `Workspace directory: ${workspaceDir}`,
    `Blender binary: ${blenderPath}`,
    `Target output GLB: ${outputGlbPath}`,
    `Target verification preview PNG: ${previewPath}`,
    // Claude may run Blender and nothing else, and a chained command counts as all its parts.
    'Save every script and file in the workspace directory, with your file tools rather than the shell.',
    `Run Blender as a single plain command: ${blenderPath} --background --python <script>. No cd, pipes, && or other programs.`,
  );

  if (request.photoPath) {
    lines.push(`Reference product photo: ${request.photoPath}`);
  }
  if (request.glbPath) {
    lines.push(`Input GLB model: ${request.glbPath}`);
  }
  if (request.dimensionsCm?.trim()) {
    lines.push(`Target real-world dimensions (cm): ${request.dimensionsCm.trim()}`);
  }
  if (request.prompt.trim()) {
    lines.push(`User instructions: ${request.prompt.trim()}`);
  }

  lines.push('', 'Mandatory quality and glTF rules:');
  if (request.mode === 'generate') {
    lines.push(
      '1. Build clean, hard-edged geometry with separate named parts (e.g. top, legs, frame, panels) centered on the floor at Z=0.',
      '2. Ensure every mesh has valid UV coordinates before export.',
      '3. Never export raw Blender Bump nodes as normal maps; bake to an image normal map or remove Bump nodes before glTF export.',
      '4. Export the final model to the exact Target output GLB path.',
      '5. Reopen the exported GLB in a fresh Blender scene (never render the live build scene) and render a 1024x1024 studio verification preview to Target verification preview PNG.',
      '6. Inspect the rendered preview against the reference photo and run at least one correction pass if proportions, orientation, or materials disagree.',
    );
  } else {
    lines.push(
      `1. You may start from the bundled cleanup script: ${cleanupScriptPath}`,
      '2. Merge duplicate vertices, remove loose/floating fragments, and apply light smoothing while keeping bounding-box dimensions within 1% of the input GLB.',
      '3. If a reference photo is provided, match overall colour with a damped gain (square root of measured gain) and apply realistic metallic/roughness PBR values where appropriate.',
      '4. Never export raw Bump nodes; ensure every mesh has valid UVs.',
      '5. Export the cleaned model to the exact Target output GLB path.',
      '6. Reopen the exported GLB in a fresh Blender scene and render a 1024x1024 verification preview to Target verification preview PNG.',
    );
  }

  return lines.join('\n');
}

export function candidateBinaryPaths(
  tool: 'claude' | 'codex' | 'blender',
  homeDir: string,
): string[] {
  if (tool === 'claude') {
    return [
      path.join(homeDir, '.local/bin/claude'),
      '/opt/homebrew/bin/claude',
      '/usr/local/bin/claude',
      'claude',
    ];
  }
  if (tool === 'codex') {
    return [
      '/opt/homebrew/bin/codex',
      '/usr/local/bin/codex',
      path.join(homeDir, '.local/bin/codex'),
      'codex',
    ];
  }
  return [
    '/opt/homebrew/bin/blender',
    '/Applications/Blender.app/Contents/MacOS/Blender',
    '/usr/local/bin/blender',
    '/usr/bin/blender',
    'blender',
  ];
}

export function validateStudioRequest(request: StudioJobRequest): string | null {
  if (request.mode === 'generate' && !request.photoPath && !request.prompt.trim()) {
    return 'Provide a product photo or a text description to generate a 3D model.';
  }
  if (request.mode === 'cleanup' && !request.glbPath) {
    return 'Select an input GLB file to clean up.';
  }
  if (request.mode === 'generate' && request.model === 'blender-only') {
    return 'Generate mode requires Claude Opus 5.6, Astra 6.3, or Dual mode.';
  }
  return null;
}
