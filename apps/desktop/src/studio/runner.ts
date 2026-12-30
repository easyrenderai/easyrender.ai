import { type ChildProcess, execFile, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { managedBlenderBinary } from '../shared/blender-release';
import {
  ASTRA_CODEX_MODEL,
  buildAgentPrompt,
  buildBlenderCleanupArgs,
  buildClaudeArgs,
  buildCodexArgs,
  CLAUDE_OPUS_MODEL,
  candidateBinaryPaths,
  validateStudioRequest,
} from '../shared/studio-commands';
import type {
  StudioJobEvent,
  StudioJobRecord,
  StudioJobRequest,
  StudioToolsStatus,
  ToolInfo,
} from '../shared/studio-types';

const execFileAsync = promisify(execFile);
const MAX_LOGS_PER_JOB = 600;
const MAX_STORED_JOBS = 40;

async function probeBinary(
  tool: 'claude' | 'codex' | 'blender',
  label: string,
  modelLabel: string,
): Promise<ToolInfo> {
  const candidates = candidateBinaryPaths(tool, os.homedir());
  // A Blender the user already has comes first; easyrender's own copy is the fallback.
  const managed =
    tool === 'blender' ? managedBlenderBinary(os.homedir(), process.platform, process.arch) : null;
  if (managed) candidates.push(managed);
  for (const bin of candidates) {
    if (path.isAbsolute(bin) && !fs.existsSync(bin)) continue;
    try {
      const { stdout, stderr } = await execFileAsync(bin, ['--version'], {
        timeout: 4000,
        env: enrichedEnv(),
      });
      const firstLine = `${stdout}\n${stderr}`
        .split(/\r?\n/)
        .map((line) => line.trim())
        .find((line) => line.length > 0);
      return {
        id: tool,
        label,
        modelLabel,
        isAvailable: true,
        binaryPath: bin,
        version: firstLine ?? 'installed',
      };
    } catch {
      // Try next candidate path.
    }
  }
  return {
    id: tool,
    label,
    modelLabel,
    isAvailable: false,
    binaryPath: null,
    version: null,
  };
}

function enrichedEnv(): NodeJS.ProcessEnv {
  const extraPaths = [
    path.join(os.homedir(), '.local/bin'),
    '/opt/homebrew/bin',
    '/usr/local/bin',
    '/Applications/Blender.app/Contents/MacOS',
  ];
  const current = process.env.PATH ?? '';
  const merged = [...extraPaths, ...current.split(path.delimiter)].filter(Boolean);
  return {
    ...process.env,
    PATH: Array.from(new Set(merged)).join(path.delimiter),
  };
}

function copyInto(dir: string, source: string | undefined, name: string): string | undefined {
  if (!source) return undefined;
  const target = path.join(dir, `${name}${path.extname(source).toLowerCase()}`);
  fs.copyFileSync(source, target);
  return target;
}

export class LocalStudioRunner {
  private jobs: StudioJobRecord[] = [];
  private activeProcesses = new Map<string, ChildProcess>();
  private cancelledJobs = new Set<string>();
  private readonly historyPath: string;
  protected jobsRoot: string;
  private readonly cleanupScriptPath: string;
  private readonly emit: (event: StudioJobEvent) => void;

  constructor(options: {
    userDataDir: string;
    cleanupScriptPath: string;
    emit: (event: StudioJobEvent) => void;
  }) {
    this.historyPath = path.join(options.userDataDir, 'local-studio-jobs.json');
    this.jobsRoot = path.join(os.homedir(), '.easyrender', 'local-studio', 'jobs');
    this.cleanupScriptPath = options.cleanupScriptPath;
    this.emit = options.emit;
    this.jobs = this.loadHistory();
  }

  async detectTools(): Promise<StudioToolsStatus> {
    const [claude, codex, blender] = await Promise.all([
      probeBinary('claude', 'Claude CLI', `Claude Opus 5.6 (${CLAUDE_OPUS_MODEL})`),
      probeBinary('codex', 'Codex CLI', `Astra 6.3 (${ASTRA_CODEX_MODEL})`),
      probeBinary('blender', 'Blender', 'Local 3D Engine'),
    ]);
    return { claude, codex, blender };
  }

  listJobs(): StudioJobRecord[] {
    return this.jobs;
  }

  async startJob(original: StudioJobRequest): Promise<StudioJobRecord> {
    const validationError = validateStudioRequest(original);
    if (validationError) throw new Error(validationError);

    const tools = await this.detectTools();
    if (!tools.blender.isAvailable || !tools.blender.binaryPath) {
      throw new Error('Blender was not found on this computer. Install it to run local 3D jobs.');
    }
    if (
      (original.model === 'claude-opus-5-6' || original.model === 'dual-opus-astra') &&
      (!tools.claude.isAvailable || !tools.claude.binaryPath)
    ) {
      throw new Error('Claude CLI was not found. Install and sign in to Claude Code for Opus 5.6.');
    }
    if (
      (original.model === 'gpt-6.3-astra' || original.model === 'dual-opus-astra') &&
      (!tools.codex.isAvailable || !tools.codex.binaryPath)
    ) {
      throw new Error('Codex CLI was not found. Install and sign in to Codex for Astra 6.3.');
    }

    const id = `job-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;
    const workspaceDir = path.join(this.jobsRoot, id);
    fs.mkdirSync(workspaceDir, { recursive: true });
    // Claude may only read inside its job folder, so the job works on copies of what the user picked.
    const request: StudioJobRequest = {
      ...original,
      photoPath: copyInto(workspaceDir, original.photoPath, 'photo'),
      glbPath: copyInto(workspaceDir, original.glbPath, 'input'),
    };

    const job: StudioJobRecord = {
      id,
      mode: request.mode,
      model: request.model,
      status: 'running',
      photoPath: request.photoPath,
      glbPath: request.glbPath,
      prompt: request.prompt,
      dimensionsCm: request.dimensionsCm,
      workspaceDir,
      previewImages: [],
      createdAt: new Date().toISOString(),
      logs: [`[studio] Workspace: ${workspaceDir}`],
    };

    this.jobs = [job, ...this.jobs].slice(0, MAX_STORED_JOBS);
    this.saveHistory();
    this.emit({ type: 'job-updated', job });

    void this.executeJob(job, request, tools);
    return job;
  }

  cancelJob(jobId: string): boolean {
    const proc = this.activeProcesses.get(jobId);
    if (!proc) return false;
    this.cancelledJobs.add(jobId);
    proc.kill('SIGTERM');
    return true;
  }

  dispose(): void {
    for (const [jobId, proc] of this.activeProcesses.entries()) {
      this.cancelledJobs.add(jobId);
      proc.kill('SIGTERM');
    }
    this.activeProcesses.clear();
  }

  private async executeJob(
    job: StudioJobRecord,
    request: StudioJobRequest,
    tools: StudioToolsStatus,
  ): Promise<void> {
    const outputGlbPath = path.join(
      job.workspaceDir,
      request.mode === 'cleanup' ? 'cleaned.glb' : 'model.glb',
    );
    const previewPath = path.join(job.workspaceDir, 'preview.png');
    const blenderBin = tools.blender.binaryPath ?? 'blender';

    try {
      if (request.model === 'blender-only') {
        this.appendLog(job, '[studio] Running deterministic local Blender cleanup...');
        const args = buildBlenderCleanupArgs({
          scriptPath: this.cleanupScriptPath,
          inputGlbPath: request.glbPath ?? '',
          outputGlbPath,
          previewPath,
          photoPath: request.photoPath,
        });
        await this.runProcess(job, blenderBin, args, job.workspaceDir);
      } else if (request.model === 'dual-opus-astra') {
        this.appendLog(job, '[studio] Stage 1/2: Claude Opus 5.6 planning geometry & materials...');
        const planPrompt = buildAgentPrompt({
          request,
          workspaceDir: job.workspaceDir,
          outputGlbPath,
          previewPath,
          blenderPath: blenderBin,
          cleanupScriptPath: this.cleanupScriptPath,
          stage: 'plan',
        });
        await this.runProcess(
          job,
          tools.claude.binaryPath ?? 'claude',
          buildClaudeArgs(planPrompt, blenderBin),
          job.workspaceDir,
        );

        this.appendLog(
          job,
          '[studio] Stage 2/2: Astra 6.3 executing Blender build & verification...',
        );
        const buildPrompt = buildAgentPrompt({
          request,
          workspaceDir: job.workspaceDir,
          outputGlbPath,
          previewPath,
          blenderPath: blenderBin,
          cleanupScriptPath: this.cleanupScriptPath,
          stage: 'build',
        });
        await this.runProcess(
          job,
          tools.codex.binaryPath ?? 'codex',
          buildCodexArgs(buildPrompt, job.workspaceDir),
          job.workspaceDir,
        );
      } else if (request.model === 'claude-opus-5-6') {
        this.appendLog(job, '[studio] Starting Claude Opus 5.6 (local subscription)...');
        const prompt = buildAgentPrompt({
          request,
          workspaceDir: job.workspaceDir,
          outputGlbPath,
          previewPath,
          blenderPath: blenderBin,
          cleanupScriptPath: this.cleanupScriptPath,
          stage: 'single',
        });
        await this.runProcess(
          job,
          tools.claude.binaryPath ?? 'claude',
          buildClaudeArgs(prompt, blenderBin),
          job.workspaceDir,
        );
      } else {
        this.appendLog(job, '[studio] Starting Astra 6.3 via Codex CLI (local subscription)...');
        const prompt = buildAgentPrompt({
          request,
          workspaceDir: job.workspaceDir,
          outputGlbPath,
          previewPath,
          blenderPath: blenderBin,
          cleanupScriptPath: this.cleanupScriptPath,
          stage: 'single',
        });
        await this.runProcess(
          job,
          tools.codex.binaryPath ?? 'codex',
          buildCodexArgs(prompt, job.workspaceDir),
          job.workspaceDir,
        );
      }

      const producedGlb = this.findProducedGlb(job, outputGlbPath);
      // The agent's texture files sit next to the preview: show them only when it made no preview.
      const previews = fs.existsSync(previewPath) ? [previewPath] : this.findPreviewImages(job);
      job.previewImages = previews;
      if (!producedGlb) throw new Error('No 3D model was produced. The log says why.');
      job.outputGlbPath = producedGlb;
      job.status = 'completed';
      job.finishedAt = new Date().toISOString();
      this.appendLog(job, `[studio] Completed. Output GLB: ${producedGlb}`);
    } catch (error) {
      if (this.cancelledJobs.has(job.id)) {
        job.status = 'cancelled';
        job.error = 'Cancelled by user';
        this.appendLog(job, '[studio] Job cancelled.');
      } else {
        job.status = 'failed';
        job.error = error instanceof Error ? error.message : String(error);
        this.appendLog(job, `[studio] Error: ${job.error}`);
      }
      job.finishedAt = new Date().toISOString();
    } finally {
      this.activeProcesses.delete(job.id);
      this.cancelledJobs.delete(job.id);
      this.saveHistory();
      this.emit({ type: 'job-updated', job });
    }
  }

  private runProcess(
    job: StudioJobRecord,
    command: string,
    args: string[],
    cwd: string,
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const child = spawn(command, args, {
        cwd,
        env: enrichedEnv(),
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      this.activeProcesses.set(job.id, child);

      const handleChunk = (chunk: Buffer) => {
        const text = chunk.toString('utf8');
        for (const rawLine of text.split(/\r?\n/)) {
          const line = rawLine.trimEnd();
          if (line.length > 0) this.appendLog(job, line);
        }
      };

      child.stdout.on('data', handleChunk);
      child.stderr.on('data', handleChunk);
      child.on('error', (err) => reject(err));
      child.on('close', (code) => {
        if (this.cancelledJobs.has(job.id)) {
          reject(new Error('Cancelled'));
        } else if (code === 0) {
          resolve();
        } else {
          reject(new Error(`${path.basename(command)} exited with code ${code ?? 'unknown'}`));
        }
      });
    });
  }

  private findProducedGlb(job: StudioJobRecord, preferredPath: string): string | null {
    if (fs.existsSync(preferredPath)) return preferredPath;
    try {
      const entries = fs
        .readdirSync(job.workspaceDir)
        .filter((name) => name.toLowerCase().endsWith('.glb'))
        .map((name) => path.join(job.workspaceDir, name))
        .filter((file) => file !== job.glbPath);
      return entries[0] ?? null;
    } catch {
      return null;
    }
  }

  private findPreviewImages(job: StudioJobRecord): string[] {
    try {
      return fs
        .readdirSync(job.workspaceDir)
        .filter((name) => /\.(png|jpe?g|webp)$/i.test(name))
        .map((name) => path.join(job.workspaceDir, name))
        .filter((file) => file !== job.photoPath);
    } catch {
      return [];
    }
  }

  private appendLog(job: StudioJobRecord, line: string): void {
    job.logs.push(line);
    if (job.logs.length > MAX_LOGS_PER_JOB) {
      job.logs.splice(0, job.logs.length - MAX_LOGS_PER_JOB);
    }
    this.emit({ type: 'job-log', jobId: job.id, line });
  }

  private loadHistory(): StudioJobRecord[] {
    try {
      if (!fs.existsSync(this.historyPath)) return [];
      const parsed = JSON.parse(fs.readFileSync(this.historyPath, 'utf8'));
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item: StudioJobRecord) =>
        item.status === 'running'
          ? { ...item, status: 'failed', error: 'Interrupted on restart' }
          : item,
      );
    } catch {
      return [];
    }
  }

  private saveHistory(): void {
    try {
      fs.mkdirSync(path.dirname(this.historyPath), { recursive: true });
      fs.writeFileSync(this.historyPath, JSON.stringify(this.jobs, null, 2));
    } catch {
      // Ignore non-fatal history persistence failures.
    }
  }
}
