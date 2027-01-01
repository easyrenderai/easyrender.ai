import { type ChildProcess, execFile, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { managedBlenderBinary } from '../shared/blender-release';
import { isSignedOutAnswer, SIGN_IN_COMMANDS, setupState } from '../shared/setup';
import {
  ASTRA_CODEX_MODEL,
  buildBlenderCleanupArgs,
  buildClaudeArgs,
  buildCleanupPrompt,
  buildCodexArgs,
  CLAUDE_OPUS_MODEL,
  candidateBinaryPaths,
  validateStudioRequest,
} from '../shared/studio-commands';
import type {
  StudioAgentId,
  StudioJobEvent,
  StudioJobRecord,
  StudioJobRequest,
  StudioModelId,
  StudioToolsStatus,
  ToolInfo,
} from '../shared/studio-types';
import { buildFromPhoto } from './photo-build';

const execFileAsync = promisify(execFile);
const MAX_LOGS_PER_JOB = 600;
const MAX_STORED_JOBS = 40;

async function isSignedIn(agent: StudioAgentId, bin: string): Promise<boolean> {
  const args = agent === 'claude' ? ['auth', 'status', '--json'] : ['login', 'status'];
  try {
    await execFileAsync(bin, args, { timeout: 8000, env: enrichedEnv() });
    return true;
  } catch (error) {
    // Both CLIs exit with 1 when signed out, and say so in what they print.
    const { stdout = '', stderr = '' } = error as { stdout?: string; stderr?: string };
    return !isSignedOutAnswer(agent, `${stdout}\n${stderr}`);
  }
}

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
        isSignedIn: tool === 'blender' || (await isSignedIn(tool, bin)),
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
    isSignedIn: false,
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

/** The agent behind each of the two builds. Blender's own clean-up uses none. */
function agentsFor(model: StudioModelId): StudioAgentId[] {
  switch (model) {
    case 'dual-opus-astra':
      return ['claude', 'codex'];
    case 'gpt-6.3-astra':
      return ['codex', 'codex'];
    case 'claude-opus-5-6':
      return ['claude', 'claude'];
    case 'blender-only':
      return [];
  }
}

function copyInto(dir: string, source: string | undefined, name: string): string | undefined {
  if (!source) return undefined;
  const target = path.join(dir, `${name}${path.extname(source).toLowerCase()}`);
  fs.copyFileSync(source, target);
  return target;
}

export class LocalStudioRunner {
  private jobs: StudioJobRecord[] = [];
  private activeProcesses = new Map<string, Set<ChildProcess>>();
  private cancelledJobs = new Set<string>();
  private readonly historyPath: string;
  protected jobsRoot: string;
  private readonly cleanupScriptPath: string;
  private readonly checkScriptPath: string;
  private readonly emit: (event: StudioJobEvent) => void;

  constructor(options: {
    userDataDir: string;
    cleanupScriptPath: string;
    checkScriptPath: string;
    emit: (event: StudioJobEvent) => void;
  }) {
    this.historyPath = path.join(options.userDataDir, 'local-studio-jobs.json');
    this.jobsRoot = path.join(os.homedir(), '.easyrender', 'local-studio', 'jobs');
    this.cleanupScriptPath = options.cleanupScriptPath;
    this.checkScriptPath = options.checkScriptPath;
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

  /** The finished model of a job. Refuses an id that is not one. */
  finishedJob(jobId: string): StudioJobRecord & { outputGlbPath: string } {
    const job = this.jobs.find((item) => item.id === jobId);
    if (job?.status !== 'completed' || !job.outputGlbPath || !fs.existsSync(job.outputGlbPath)) {
      throw new Error('This model is no longer on this computer.');
    }
    return { ...job, outputGlbPath: job.outputGlbPath };
  }

  markSaved(jobId: string, libraryId: string): void {
    const job = this.jobs.find((item) => item.id === jobId);
    if (!job) return;
    job.libraryId = libraryId;
    this.saveHistory();
    this.emit({ type: 'job-updated', job });
  }

  async startJob(original: StudioJobRequest): Promise<StudioJobRecord> {
    const validationError = validateStudioRequest(original);
    if (validationError) throw new Error(validationError);

    const tools = await this.detectTools();
    if (!tools.blender.isAvailable || !tools.blender.binaryPath) {
      throw new Error('Blender was not found on this computer. Install it to run local 3D jobs.');
    }
    for (const agent of agentsFor(original.model)) {
      const name = agent === 'claude' ? 'Claude Code' : 'Codex';
      const state = setupState(tools[agent]);
      if (state === 'missing') throw new Error(`${name} was not found on this computer.`);
      if (state === 'signed-out') {
        throw new Error(`${name} is signed out. Run "${SIGN_IN_COMMANDS[agent]}" in a terminal.`);
      }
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

    const picked = original.photoPath ?? original.glbPath ?? '';
    const job: StudioJobRecord = {
      id,
      // The same name the website gives an uploaded photo.
      name: path.basename(picked, path.extname(picked)).replace(/[-_]+/g, ' '),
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
    const processes = this.activeProcesses.get(jobId);
    if (!processes) return false;
    this.cancelledJobs.add(jobId);
    for (const child of processes) child.kill('SIGTERM');
    return true;
  }

  dispose(): void {
    for (const jobId of [...this.activeProcesses.keys()]) this.cancelJob(jobId);
    this.activeProcesses.clear();
  }

  private async executeJob(
    job: StudioJobRecord,
    request: StudioJobRequest,
    tools: StudioToolsStatus,
  ): Promise<void> {
    this.activeProcesses.set(job.id, new Set());
    const blenderBin = tools.blender.binaryPath ?? 'blender';
    const agents = agentsFor(request.model);
    const runAgent = (agent: StudioAgentId, prompt: string, dir: string, label?: string) =>
      agent === 'claude'
        ? this.runProcess(
            job,
            tools.claude.binaryPath ?? 'claude',
            buildClaudeArgs(prompt, blenderBin),
            dir,
            label,
          )
        : this.runProcess(
            job,
            tools.codex.binaryPath ?? 'codex',
            buildCodexArgs(prompt, dir),
            dir,
            label,
          );

    try {
      if (request.mode === 'generate') {
        const built = await buildFromPhoto({
          request,
          workspaceDir: job.workspaceDir,
          blenderPath: blenderBin,
          checkScriptPath: this.checkScriptPath,
          agents,
          runAgent,
          runBlender: (args, dir, label) => this.runProcess(job, blenderBin, args, dir, label),
          isCancelled: () => this.cancelledJobs.has(job.id),
          log: (line) => this.appendLog(job, line),
        });
        job.outputGlbPath = built.glbPath;
        job.previewImages = built.previews;
      } else {
        await this.cleanUp(job, request, blenderBin, (prompt) =>
          runAgent(agents[0] ?? 'claude', prompt, job.workspaceDir),
        );
      }
      job.status = 'completed';
      job.finishedAt = new Date().toISOString();
      this.appendLog(job, `[studio] Completed. Output GLB: ${job.outputGlbPath}`);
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

  private async cleanUp(
    job: StudioJobRecord,
    request: StudioJobRequest,
    blenderPath: string,
    runAgent: (prompt: string) => Promise<void>,
  ): Promise<void> {
    const outputGlbPath = path.join(job.workspaceDir, 'cleaned.glb');
    const previewPath = path.join(job.workspaceDir, 'preview.png');
    if (request.model === 'blender-only') {
      const args = buildBlenderCleanupArgs({
        scriptPath: this.cleanupScriptPath,
        inputGlbPath: request.glbPath ?? '',
        outputGlbPath,
        previewPath,
        photoPath: request.photoPath,
      });
      await this.runProcess(job, blenderPath, args, job.workspaceDir);
    } else {
      await runAgent(
        buildCleanupPrompt({
          request,
          outputGlbPath,
          previewPath,
          blenderPath,
          cleanupScriptPath: this.cleanupScriptPath,
        }),
      );
    }
    if (!fs.existsSync(outputGlbPath)) {
      throw new Error('No 3D model was produced. The log says why.');
    }
    job.outputGlbPath = outputGlbPath;
    job.previewImages = fs.existsSync(previewPath) ? [previewPath] : [];
  }

  private runProcess(
    job: StudioJobRecord,
    command: string,
    args: string[],
    cwd: string,
    label?: string,
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.cancelledJobs.has(job.id)) {
        reject(new Error('Cancelled'));
        return;
      }
      const child = spawn(command, args, {
        cwd,
        env: enrichedEnv(),
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      this.activeProcesses.get(job.id)?.add(child);

      const handleChunk = (chunk: Buffer) => {
        const text = chunk.toString('utf8');
        for (const rawLine of text.split(/\r?\n/)) {
          const line = rawLine.trimEnd();
          if (line.length > 0) this.appendLog(job, label ? `[${label}] ${line}` : line);
        }
      };

      child.stdout.on('data', handleChunk);
      child.stderr.on('data', handleChunk);
      child.on('error', (err) => reject(err));
      // Not `close`: that also waits for anything the agent left running with its output still open.
      child.on('exit', (code) => {
        this.activeProcesses.get(job.id)?.delete(child);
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
