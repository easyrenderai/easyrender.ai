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
  return [
    'exec',
    '-m',
    ASTRA_CODEX_MODEL,
    '-C',
    workspaceDir,
    // A job folder is not a Git repository, and Codex refuses to start outside one without this.
    '--skip-git-repo-check',
    '--ignore-user-config',
    '-s',
    'workspace-write',
    prompt,
  ];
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

export function buildModelCheckArgs(options: {
  scriptPath: string;
  glbPath: string;
  outDir: string;
  photoPath?: string;
}): string[] {
  return [
    '--background',
    '--factory-startup',
    '--python-exit-code',
    '1',
    '--python',
    options.scriptPath,
    '--',
    '--glb',
    options.glbPath,
    '--out',
    options.outDir,
    ...(options.photoPath ? ['--photo', options.photoPath] : []),
  ];
}

// Claude may run Blender and nothing else, and a chained command counts as all its parts.
const blenderRule = (blenderPath: string) =>
  `Run Blender as a single plain command: ${blenderPath} --background --python <script>. No cd, pipes, && or other programs. Write files with your file tools.`;

function wishes(request: StudioJobRequest): string[] {
  return [
    ...(request.dimensionsCm?.trim() ? [`Real size in cm: ${request.dimensionsCm.trim()}`] : []),
    ...(request.prompt.trim() ? [`What the user asked for: ${request.prompt.trim()}`] : []),
  ];
}

/** Short on purpose: in the December 2026 benchmark a list of build rules scored worse than none. */
export function buildModelPrompt(options: {
  request: StudioJobRequest;
  outputGlbPath: string;
  blenderPath: string;
}): string {
  const { request, outputGlbPath, blenderPath } = options;
  return [
    request.photoPath
      ? `Turn the product in this photo into a 3D model: ${request.photoPath}`
      : 'Make a 3D model of the product described below.',
    ...wishes(request),
    `Blender is installed at ${blenderPath}. Save the model as ${outputGlbPath}`,
    blenderRule(blenderPath),
  ].join('\n');
}

export function buildCorrectionPrompt(options: {
  request: StudioJobRequest;
  faults: string[];
  outputGlbPath: string;
  blenderPath: string;
}): string {
  return [
    `The 3D model ${options.outputGlbPath} was built from the photo in this folder, by the scripts here.`,
    'check/match.png shows it from the angle of the photo, check/views.png from eight sides.',
    'A reviewer found these faults:',
    ...options.faults.map((fault) => `- ${fault}`),
    'Correct them, change nothing that already matches the photo, and save over the same file.',
    ...wishes(options.request),
    blenderRule(options.blenderPath),
  ].join('\n');
}

export function buildReviewPrompt(options: {
  request: StudioJobRequest;
  dir: string;
  reviewPath: string;
  hasTwo: boolean;
}): string {
  const { request, dir, reviewPath, hasTwo } = options;
  const views = (letter: string) =>
    `Model ${letter}: ${path.join(dir, `${letter}-match.png`)} (from ${request.photoPath ? 'about the angle of the photo' : 'the front corner'}) and ${path.join(dir, `${letter}-views.png`)} (eight sides, 45 degrees apart).`;
  return [
    `You check 3D models of a product before a shop publishes them. Look at every picture${hasTwo ? ' and decide which model is closer to the product' : ''}.`,
    ...(request.photoPath ? [`Product photo: ${request.photoPath}`] : []),
    ...wishes(request),
    views('A'),
    ...(hasTwo ? [views('B')] : []),
    'Judge form, proportions, parts, colour and surface from every side. Ignore the lighting, the scale and which way a model faces.',
    `For ${hasTwo ? 'each' : 'the'} model list at most four faults a buyer would notice, worst first. Name the part, what is wrong and what the photo shows instead. Leave the list empty when nothing stands out.`,
    `Write only this JSON to ${reviewPath}: {"better": ${hasTwo ? '"A" or "B"' : '"A"'}, "faults": {"A": ["..."], "B": ["..."]}}`,
  ].join('\n');
}

export interface StudioReview {
  better: 'A' | 'B' | null;
  faults: { A: string[]; B: string[] };
}

/** An agent wrote this file, so nothing about its shape is taken for granted. */
export function parseReview(text: string): StudioReview {
  const start = text.indexOf('{');
  const data = JSON.parse(text.slice(start, text.lastIndexOf('}') + 1));
  const list = (value: unknown): string[] =>
    Array.isArray(value)
      ? value.filter((item): item is string => typeof item === 'string' && item !== '').slice(0, 4)
      : [];
  return {
    better: data.better === 'A' || data.better === 'B' ? data.better : null,
    faults: { A: list(data.faults?.A), B: list(data.faults?.B) },
  };
}

export function buildCleanupPrompt(options: {
  request: StudioJobRequest;
  outputGlbPath: string;
  previewPath: string;
  blenderPath: string;
  cleanupScriptPath: string;
}): string {
  const { request, outputGlbPath, previewPath, blenderPath, cleanupScriptPath } = options;
  return [
    `Clean up this 3D model in Blender: ${request.glbPath}`,
    ...(request.photoPath ? [`Reference product photo: ${request.photoPath}`] : []),
    ...wishes(request),
    blenderRule(blenderPath),
    '',
    'Rules:',
    `1. You may start from the bundled cleanup script: ${cleanupScriptPath}`,
    '2. Merge duplicate vertices, remove loose/floating fragments, and apply light smoothing while keeping bounding-box dimensions within 1% of the input GLB.',
    '3. If a reference photo is provided, match overall colour with a damped gain (square root of measured gain) and apply realistic metallic/roughness PBR values where appropriate.',
    '4. Never export raw Bump nodes; ensure every mesh has valid UVs.',
    `5. Export the cleaned model to ${outputGlbPath}`,
    `6. Reopen the exported GLB in a fresh Blender scene and render a 1024x1024 verification preview to ${previewPath}`,
  ].join('\n');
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
    return 'Generate mode requires Claude Opus 5.6 or Astra 6.3.';
  }
  if (request.mode === 'cleanup' && request.model === 'dual-opus-astra') {
    return 'Clean up runs on one engine. Pick Claude Opus 5.6, Astra 6.3 or Blender.';
  }
  return null;
}
