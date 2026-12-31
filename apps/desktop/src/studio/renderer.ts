import { defaultModel } from '../shared/default-model';
import type {
  BlenderInstallState,
  EasyrenderStudioBridge,
  StudioJobMode,
  StudioJobRecord,
  StudioModelId,
  StudioToolsStatus,
} from '../shared/studio-types';

declare global {
  interface Window {
    easyrenderStudio: EasyrenderStudioBridge;
  }
}

const bridge = window.easyrenderStudio;

let mode: StudioJobMode = 'generate';
let jobs: StudioJobRecord[] = [];
let selectedJobId: string | null = null;

function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el as T;
}

const toolsBar = byId<HTMLDivElement>('tools-bar');
const jobCount = byId<HTMLSpanElement>('job-count');
const jobList = byId<HTMLDivElement>('job-list');
const modeGenerateBtn = byId<HTMLButtonElement>('mode-generate');
const modeCleanupBtn = byId<HTMLButtonElement>('mode-cleanup');
const modelSelect = byId<HTMLSelectElement>('model-select');
const glbField = byId<HTMLDivElement>('glb-field');
const glbPathInput = byId<HTMLInputElement>('glb-path');
const photoLabel = byId<HTMLLabelElement>('photo-label');
const photoPathInput = byId<HTMLInputElement>('photo-path');
const dimensionsInput = byId<HTMLInputElement>('dimensions-input');
const promptInput = byId<HTMLTextAreaElement>('prompt-input');
const formError = byId<HTMLDivElement>('form-error');
const runBtn = byId<HTMLButtonElement>('btn-run');
const cancelBtn = byId<HTMLButtonElement>('btn-cancel');
const activeJobTitle = byId<HTMLHeadingElement>('active-job-title');
const activeJobMeta = byId<HTMLParagraphElement>('active-job-meta');
const openFolderBtn = byId<HTMLButtonElement>('btn-open-folder');
const openBlenderBtn = byId<HTMLButtonElement>('btn-open-blender');
const previewStrip = byId<HTMLDivElement>('preview-strip');
const jobLogs = byId<HTMLPreElement>('job-logs');

const blenderCard = byId<HTMLDivElement>('blender-card');
const blenderTitle = byId<HTMLHeadingElement>('blender-title');
const blenderInstallBtn = byId<HTMLButtonElement>('btn-blender-install');
const blenderCancelBtn = byId<HTMLButtonElement>('btn-blender-cancel');
const blenderProgress = byId<HTMLProgressElement>('blender-progress');

let hasClaude = false;
let hasCodex = false;
let hasPickedModel = false;
let isBlenderReady = false;
let isStarting = false;
let blenderDownloadBytes: number | null = null;

const megabytes = (bytes: number) => `${Math.round(bytes / 1_000_000)} MB`;

const INSTALL_ERRORS = {
  unsupported: 'Blender has no version for this computer',
  disk: 'Not enough free disk space for Blender',
  download: 'The Blender download failed',
  checksum: 'The Blender download was damaged',
  unpack: 'Blender could not be installed',
} as const;

function renderRunButton(): void {
  runBtn.disabled = isStarting || !isBlenderReady;
}

function renderBlenderInstall(state: BlenderInstallState): void {
  blenderCard.classList.toggle('is-hidden', isBlenderReady);
  const isBusy = state.status === 'downloading' || state.status === 'unpacking';
  blenderInstallBtn.classList.toggle('is-hidden', isBusy);
  blenderCancelBtn.classList.toggle('is-hidden', !isBusy);
  blenderProgress.classList.toggle('is-hidden', !isBusy);
  blenderInstallBtn.textContent =
    blenderDownloadBytes === null
      ? 'Open blender.org'
      : `${state.status === 'failed' ? 'Try again' : 'Install Blender'} (${megabytes(blenderDownloadBytes)})`;

  if (state.status === 'downloading') {
    blenderTitle.textContent = `Downloading Blender, ${megabytes(state.receivedBytes)} of ${megabytes(state.totalBytes)}`;
    blenderProgress.value = state.receivedBytes / state.totalBytes;
  } else if (state.status === 'unpacking') {
    blenderTitle.textContent = 'Installing Blender';
    // No value: the bar shows work without inventing a percentage.
    blenderProgress.removeAttribute('value');
  } else if (state.status === 'failed') {
    blenderTitle.textContent = INSTALL_ERRORS[state.reason];
  } else {
    blenderTitle.textContent = 'Blender is missing';
  }
}

function showError(message: string | null): void {
  if (!message) {
    formError.classList.add('is-hidden');
    formError.textContent = '';
    return;
  }
  formError.textContent = message;
  formError.classList.remove('is-hidden');
}

function selectDefaultModel(): void {
  if (!hasPickedModel) modelSelect.value = defaultModel(mode, hasClaude, hasCodex);
}

function setMode(nextMode: StudioJobMode): void {
  mode = nextMode;
  const isGenerate = mode === 'generate';
  modeGenerateBtn.classList.toggle('is-active', isGenerate);
  modeGenerateBtn.setAttribute('aria-selected', String(isGenerate));
  modeCleanupBtn.classList.toggle('is-active', !isGenerate);
  modeCleanupBtn.setAttribute('aria-selected', String(!isGenerate));
  glbField.classList.toggle('is-hidden', isGenerate);
  photoLabel.textContent = isGenerate
    ? 'Product Photo (.png, .jpg, .webp)'
    : 'Reference Product Photo (optional, for colour/material match)';
  const unavailable = isGenerate ? 'blender-only' : 'dual-opus-astra';
  for (const option of modelSelect.options) option.hidden = option.value === unavailable;
  if (modelSelect.value === unavailable) hasPickedModel = false;
  selectDefaultModel();
  showError(null);
}

function renderTools(status: StudioToolsStatus): void {
  toolsBar.textContent = '';
  for (const tool of [status.claude, status.codex, status.blender]) {
    const pill = document.createElement('span');
    pill.className = `tool-pill ${tool.isAvailable ? 'is-ok' : ''}`;
    pill.title = tool.isAvailable
      ? `${tool.binaryPath ?? tool.label} (${tool.version ?? 'ready'})`
      : `${tool.label} not found in PATH`;
    const dot = document.createElement('span');
    dot.className = 'dot';
    const text = document.createElement('span');
    text.textContent =
      tool.id === 'claude' ? 'Opus 5.6' : tool.id === 'codex' ? 'Astra 6.3' : 'Blender';
    pill.append(dot, text);
    toolsBar.append(pill);
  }
}

function modelDisplayName(model: StudioModelId): string {
  switch (model) {
    case 'claude-opus-5-6':
      return 'Claude Opus 5.6';
    case 'gpt-6.3-astra':
      return 'Astra 6.3';
    case 'dual-opus-astra':
      return 'Opus 5.6 + Astra 6.3';
    case 'blender-only':
      return 'Blender Fast';
  }
}

function renderJobs(): void {
  jobCount.textContent = String(jobs.length);
  jobList.textContent = '';

  if (jobs.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'No local jobs yet.';
    jobList.append(empty);
  }

  for (const job of jobs) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = `job-item ${job.id === selectedJobId ? 'is-selected' : ''}`;
    item.addEventListener('click', () => {
      selectedJobId = job.id;
      renderJobs();
      renderActiveJob();
    });

    const top = document.createElement('div');
    top.className = 'job-item-top';
    const title = document.createElement('strong');
    title.textContent = job.mode === 'generate' ? 'Generate 3D' : 'Clean up GLB';
    const badge = document.createElement('span');
    badge.className = `status-badge is-${job.status}`;
    badge.textContent = job.status;
    top.append(title, badge);

    const sub = document.createElement('div');
    sub.className = 'job-item-prompt';
    sub.textContent = job.prompt || modelDisplayName(job.model);

    item.append(top, sub);
    jobList.append(item);
  }
}

function renderActiveJob(): void {
  const job = jobs.find((item) => item.id === selectedJobId) ?? jobs[0] ?? null;
  if (!job) {
    activeJobTitle.textContent = 'No job selected';
    activeJobMeta.textContent = '';
    openFolderBtn.classList.add('is-hidden');
    openBlenderBtn.classList.add('is-hidden');
    cancelBtn.classList.add('is-hidden');
    previewStrip.classList.add('is-hidden');
    jobLogs.textContent = 'Select a product photo or GLB and start a local job.';
    return;
  }

  selectedJobId = job.id;
  activeJobTitle.textContent = `${job.mode === 'generate' ? 'Generate 3D' : 'Clean up 3D'} · ${modelDisplayName(job.model)}`;
  activeJobMeta.textContent = `${job.status} · ${job.id}`;
  openFolderBtn.classList.remove('is-hidden');
  openBlenderBtn.classList.toggle('is-hidden', !job.outputGlbPath);
  cancelBtn.classList.toggle('is-hidden', job.status !== 'running');

  previewStrip.textContent = '';
  if (job.previewImages.length > 0) {
    previewStrip.classList.remove('is-hidden');
    for (const imgPath of job.previewImages) {
      const img = document.createElement('img');
      img.src = `file://${encodeURI(imgPath)}`;
      img.alt = 'Reopened GLB verification preview';
      previewStrip.append(img);
    }
  } else {
    previewStrip.classList.add('is-hidden');
  }

  jobLogs.textContent = job.logs.join('\n') || 'Waiting for output...';
  jobLogs.scrollTop = jobLogs.scrollHeight;
}

async function refreshTools(): Promise<void> {
  const [status, install] = await Promise.all([bridge.detectTools(), bridge.getBlenderInstall()]);
  isBlenderReady = status.blender.isAvailable;
  hasClaude = status.claude.isAvailable;
  hasCodex = status.codex.isAvailable;
  selectDefaultModel();
  blenderDownloadBytes = install.downloadBytes;
  renderTools(status);
  renderBlenderInstall(install.state);
  renderRunButton();
}

async function init(): Promise<void> {
  setMode('generate');
  modeGenerateBtn.addEventListener('click', () => setMode('generate'));
  modeCleanupBtn.addEventListener('click', () => setMode('cleanup'));

  modelSelect.addEventListener('change', () => {
    hasPickedModel = true;
  });

  byId<HTMLButtonElement>('btn-refresh-tools').addEventListener('click', () => {
    void refreshTools();
  });

  byId<HTMLButtonElement>('btn-open-web').addEventListener('click', () => {
    void bridge.openWebApp();
  });

  byId<HTMLButtonElement>('btn-pick-photo').addEventListener('click', async () => {
    const picked = await bridge.pickFile('Select Product Photo', [
      { name: 'Images', extensions: ['png', 'jpg', 'jpeg', 'webp'] },
    ]);
    if (picked) photoPathInput.value = picked;
  });

  byId<HTMLButtonElement>('btn-pick-glb').addEventListener('click', async () => {
    const picked = await bridge.pickFile('Select 3D Model (.glb)', [
      { name: 'glTF Binary', extensions: ['glb'] },
    ]);
    if (picked) glbPathInput.value = picked;
  });

  runBtn.addEventListener('click', async () => {
    showError(null);
    isStarting = true;
    renderRunButton();
    try {
      const created = await bridge.startJob({
        mode,
        model: modelSelect.value as StudioModelId,
        photoPath: photoPathInput.value.trim() || undefined,
        glbPath: mode === 'cleanup' ? glbPathInput.value.trim() || undefined : undefined,
        dimensionsCm: dimensionsInput.value.trim() || undefined,
        prompt: promptInput.value.trim(),
      });
      jobs = [created, ...jobs.filter((item) => item.id !== created.id)];
      selectedJobId = created.id;
      renderJobs();
      renderActiveJob();
    } catch (error) {
      showError(error instanceof Error ? error.message : String(error));
    } finally {
      isStarting = false;
      renderRunButton();
    }
  });

  cancelBtn.addEventListener('click', async () => {
    if (!selectedJobId) return;
    await bridge.cancelJob(selectedJobId);
  });

  openFolderBtn.addEventListener('click', () => {
    const job = jobs.find((item) => item.id === selectedJobId);
    if (job) void bridge.openPath(job.workspaceDir);
  });

  openBlenderBtn.addEventListener('click', () => {
    const job = jobs.find((item) => item.id === selectedJobId);
    if (job?.outputGlbPath) void bridge.openInBlender(job.outputGlbPath);
  });

  blenderInstallBtn.addEventListener('click', () => {
    if (blenderDownloadBytes === null) void bridge.openBlenderPage();
    else void bridge.installBlender();
  });
  blenderCancelBtn.addEventListener('click', () => void bridge.cancelBlenderInstall());
  bridge.onBlenderInstall((state) => {
    if (state.status === 'installed') void refreshTools();
    else renderBlenderInstall(state);
  });

  bridge.onJobEvent((event) => {
    if (event.type === 'job-updated') {
      const idx = jobs.findIndex((item) => item.id === event.job.id);
      if (idx === -1) jobs = [event.job, ...jobs];
      else jobs[idx] = event.job;
      renderJobs();
      if (selectedJobId === event.job.id) renderActiveJob();
    } else if (event.type === 'job-log') {
      const target = jobs.find((item) => item.id === event.jobId);
      if (target) {
        target.logs.push(event.line);
        if (selectedJobId === event.jobId) renderActiveJob();
      }
    }
  });

  await refreshTools();
  jobs = await bridge.listJobs();
  if (jobs[0]) selectedJobId = jobs[0].id;
  renderJobs();
  renderActiveJob();
}

void init();
