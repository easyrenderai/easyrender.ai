import { defaultModel } from '../shared/default-model';
import { canBuild, isSetupDone, SIGN_IN_COMMANDS, setupState } from '../shared/setup';
import type {
  BlenderInstallState,
  EasyrenderStudioBridge,
  SaveStage,
  StudioAgentId,
  StudioJobMode,
  StudioJobRecord,
  StudioModelId,
  StudioPhoto,
  StudioToolsStatus,
  ToolInfo,
} from '../shared/studio-types';

declare global {
  interface Window {
    easyrenderStudio: EasyrenderStudioBridge;
  }
}

const bridge = window.easyrenderStudio;

/** What fills the window: the drop area, the form for the chosen file, or one job. */
type View = 'start' | 'compose' | 'job';

let view: View = 'start';
let mode: StudioJobMode = 'generate';
let jobs: StudioJobRecord[] = [];
let selectedJobId: string | null = null;
let photoPath: string | null = null;
let tools: StudioToolsStatus | null = null;
let blenderInstall: BlenderInstallState = { status: 'idle' };
let blenderDownloadBytes: number | null = null;
let hasPickedModel = false;
let isStarting = false;
/** The job being saved to the Library. One at a time. */
let saving: { jobId: string; stage: SaveStage } | null = null;

function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el as T;
}

const workspace = byId<HTMLElement>('workspace');
const sidebar = byId<HTMLElement>('sidebar');
const jobList = byId<HTMLDivElement>('job-list');
const views: Record<View, HTMLElement> = {
  start: byId('view-start'),
  compose: byId('view-compose'),
  job: byId('view-job'),
};
const startError = byId<HTMLParagraphElement>('start-error');
const sampleList = byId<HTMLDivElement>('sample-list');
const composeTitle = byId<HTMLHeadingElement>('compose-title');
const modelSelect = byId<HTMLSelectElement>('model-select');
const glbField = byId<HTMLDivElement>('glb-field');
const glbPathInput = byId<HTMLInputElement>('glb-path');
const photoLabel = byId<HTMLSpanElement>('photo-label');
const photoPreview = byId<HTMLImageElement>('photo-preview');
const pickPhotoBtn = byId<HTMLButtonElement>('btn-pick-photo');
const dimensionsInput = byId<HTMLInputElement>('dimensions-input');
const promptInput = byId<HTMLTextAreaElement>('prompt-input');
const formError = byId<HTMLDivElement>('form-error');
const runBtn = byId<HTMLButtonElement>('btn-run');
const cancelBtn = byId<HTMLButtonElement>('btn-cancel');
const activeJobTitle = byId<HTMLHeadingElement>('active-job-title');
const activeJobMeta = byId<HTMLParagraphElement>('active-job-meta');
const openFolderBtn = byId<HTMLButtonElement>('btn-open-folder');
const openBlenderBtn = byId<HTMLButtonElement>('btn-open-blender');
const saveBtn = byId<HTMLButtonElement>('btn-save');
const jobError = byId<HTMLParagraphElement>('job-error');
const previewStrip = byId<HTMLDivElement>('preview-strip');
const jobLogs = byId<HTMLPreElement>('job-logs');
const setupBar = byId<HTMLDivElement>('setup-bar');
const blenderProgress = byId<HTMLProgressElement>('blender-progress');

const MAX_PHOTO_BYTES = 4_000_000;
const MAX_PHOTO_SIDE = 2048;
const PHOTO_TYPES = ['png', 'jpg', 'jpeg', 'webp'];

const megabytes = (bytes: number) => `${Math.round(bytes / 1_000_000)} MB`;
const extension = (file: string) => file.split('.').pop()?.toLowerCase() ?? '';
const fileUrl = (file: string) =>
  `file://${encodeURI(file).replaceAll('#', '%23').replaceAll('?', '%3F')}`;

const INSTALL_ERRORS = {
  unsupported: 'No version for this computer',
  disk: 'Not enough free disk space',
  download: 'The download failed',
  checksum: 'The download was damaged',
  unpack: 'Could not be installed',
} as const;

function showView(next: View): void {
  view = next;
  for (const [name, el] of Object.entries(views)) el.classList.toggle('is-hidden', name !== next);
  showError(null);
  renderJobs();
}

function showError(message: string | null): void {
  for (const [el, isShown] of [
    [startError, view === 'start'],
    [formError, view === 'compose'],
    [jobError, view === 'job'],
  ] as const) {
    el.textContent = isShown ? message : null;
    el.classList.toggle('is-hidden', !isShown || !message);
  }
}

function isModelUsable(model: StudioModelId): boolean {
  if (model === (mode === 'generate' ? 'blender-only' : 'dual-opus-astra')) return false;
  if (!tools) return true;
  const hasClaude = setupState(tools.claude) === 'ready';
  const hasCodex = setupState(tools.codex) === 'ready';
  switch (model) {
    case 'dual-opus-astra':
      return hasClaude && hasCodex;
    case 'claude-opus-5-6':
      return hasClaude;
    case 'gpt-6.3-astra':
      return hasCodex;
    case 'blender-only':
      return true;
  }
}

/** Offers only engines that can run, and keeps the user's own pick while it is one of them. */
function renderModels(): void {
  const hidden = mode === 'generate' ? 'blender-only' : 'dual-opus-astra';
  for (const option of modelSelect.options) {
    option.hidden = option.value === hidden;
    option.disabled = !isModelUsable(option.value as StudioModelId);
  }
  if (!isModelUsable(modelSelect.value as StudioModelId)) hasPickedModel = false;
  if (!hasPickedModel) {
    modelSelect.value = defaultModel(
      mode,
      !!tools && setupState(tools.claude) === 'ready',
      !!tools && setupState(tools.codex) === 'ready',
    );
  }
  renderRunButton();
}

function renderRunButton(): void {
  const hasBlender = !!tools && setupState(tools.blender) === 'ready';
  runBtn.disabled =
    isStarting ||
    !tools ||
    !hasBlender ||
    !isModelUsable(modelSelect.value as StudioModelId) ||
    (mode === 'generate' && !canBuild(tools));
}

function compose(nextMode: StudioJobMode): void {
  mode = nextMode;
  const isGenerate = mode === 'generate';
  composeTitle.textContent = isGenerate ? 'New 3D model' : 'Clean up a model';
  runBtn.textContent = isGenerate ? 'Build 3D model' : 'Clean up';
  glbField.classList.toggle('is-hidden', isGenerate);
  photoLabel.textContent = isGenerate ? 'Photo' : 'Photo (optional)';
  renderPhoto();
  showView('compose');
  renderModels();
}

function renderPhoto(): void {
  photoPreview.classList.toggle('is-hidden', !photoPath);
  if (photoPath) photoPreview.src = fileUrl(photoPath);
  pickPhotoBtn.textContent = photoPath ? 'Change photo' : 'Choose photo';
}

function startOver(): void {
  photoPath = null;
  glbPathInput.value = '';
  dimensionsInput.value = '';
  promptInput.value = '';
  selectedJobId = null;
}

function usePhoto(file: string): void {
  if (!PHOTO_TYPES.includes(extension(file))) {
    showError('Use a PNG, JPG or WebP photo.');
    return;
  }
  photoPath = file;
  // A photo dropped on the clean-up form is its reference; anywhere else it starts a new model.
  compose(view === 'compose' ? mode : 'generate');
}

async function choosePhoto(): Promise<void> {
  const picked = await bridge.pickFile('Choose a product photo', [
    { name: 'Images', extensions: PHOTO_TYPES },
  ]);
  if (picked) usePhoto(picked);
}

function renderTile(tool: ToolInfo, text: string, action: string | null): void {
  const tile = setupBar.querySelector(`[data-tool="${tool.id}"]`);
  tile?.classList.toggle('is-ready', setupState(tool) === 'ready');
  byId(`setup-${tool.id}-state`).textContent = text;
  const button = byId<HTMLButtonElement>(`setup-${tool.id}-action`);
  button.classList.toggle('is-hidden', !action);
  button.textContent = action;
}

function renderAgentTile(agent: StudioAgentId, status: StudioToolsStatus): void {
  const other = agent === 'claude' ? status.codex : status.claude;
  const state = setupState(status[agent]);
  if (state === 'ready') renderTile(status[agent], 'Ready', null);
  else if (state === 'signed-out')
    renderTile(status[agent], `Signed out. Run ${SIGN_IN_COMMANDS[agent]}`, 'Copy');
  // One agent is enough to build.
  else renderTile(status[agent], setupState(other) === 'ready' ? 'Optional' : 'Missing', 'Get');
}

function renderBlenderTile(blender: ToolInfo): void {
  const state = blenderInstall;
  const isBusy = state.status === 'downloading' || state.status === 'unpacking';
  blenderProgress.classList.toggle('is-hidden', !isBusy);
  if (setupState(blender) === 'ready') {
    renderTile(blender, 'Ready', null);
  } else if (state.status === 'downloading') {
    blenderProgress.value = state.receivedBytes / state.totalBytes;
    const received = megabytes(state.receivedBytes);
    renderTile(blender, `Downloading, ${received} of ${megabytes(state.totalBytes)}`, 'Cancel');
  } else if (state.status === 'unpacking') {
    // No value: the bar shows work without inventing a percentage.
    blenderProgress.removeAttribute('value');
    renderTile(blender, 'Installing', 'Cancel');
  } else {
    const text = state.status === 'failed' ? INSTALL_ERRORS[state.reason] : 'Missing';
    const install =
      blenderDownloadBytes === null
        ? 'Open blender.org'
        : `${state.status === 'failed' ? 'Try again' : 'Install'} (${megabytes(blenderDownloadBytes)})`;
    renderTile(blender, text, install);
  }
}

function renderSetup(): void {
  if (!tools) return;
  setupBar.classList.toggle('is-hidden', isSetupDone(tools));
  renderAgentTile('claude', tools);
  renderAgentTile('codex', tools);
  renderBlenderTile(tools.blender);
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
  sidebar.classList.toggle('is-hidden', jobs.length === 0);
  jobList.textContent = '';

  for (const job of jobs) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = `job-item ${view === 'job' && job.id === selectedJobId ? 'is-selected' : ''}`;
    item.addEventListener('click', () => {
      openJob(job);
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
    sub.textContent = job.name || job.prompt || modelDisplayName(job.model);

    item.append(top, sub);
    jobList.append(item);
  }
}

function openJob(job: StudioJobRecord): void {
  selectedJobId = job.id;
  showView('job');
  renderActiveJob();
}

function renderActiveJob(): void {
  const job = jobs.find((item) => item.id === selectedJobId);
  if (!job) return;

  activeJobTitle.textContent = `${job.mode === 'generate' ? 'Generate 3D' : 'Clean up 3D'} · ${modelDisplayName(job.model)}`;
  activeJobMeta.textContent = `${job.status} · ${job.id}`;
  openBlenderBtn.classList.toggle('is-hidden', !job.outputGlbPath);
  cancelBtn.classList.toggle('is-hidden', job.status !== 'running');
  renderSaveButton(job);

  previewStrip.textContent = '';
  if (job.previewImages.length > 0) {
    previewStrip.classList.remove('is-hidden');
    for (const imgPath of job.previewImages) {
      const img = document.createElement('img');
      img.src = fileUrl(imgPath);
      img.alt = 'Preview of the finished model';
      previewStrip.append(img);
    }
  } else {
    previewStrip.classList.add('is-hidden');
  }

  jobLogs.textContent = job.logs.join('\n') || 'Waiting for output...';
  jobLogs.scrollTop = jobLogs.scrollHeight;
}

function renderSaveButton(job: StudioJobRecord): void {
  const hasPicture = Boolean(job.photoPath) || job.previewImages.length > 0;
  saveBtn.classList.toggle(
    'is-hidden',
    job.status !== 'completed' || !job.outputGlbPath || !hasPicture,
  );
  const stage = saving?.jobId === job.id ? saving.stage : null;
  saveBtn.disabled = saving !== null && stage !== 'signing-in';
  if (stage === 'signing-in') saveBtn.textContent = 'Cancel sign-in';
  else if (stage === 'saving') saveBtn.textContent = 'Saving…';
  else saveBtn.textContent = job.libraryId ? 'Open in Library' : 'Save to Library';
}

/** The website takes photos up to 4 MB, so a larger one goes as a smaller JPEG. */
async function fitPhoto(photo: StudioPhoto): Promise<StudioPhoto> {
  if (photo.bytes.byteLength <= MAX_PHOTO_BYTES) return photo;
  const image = await createImageBitmap(
    new Blob([new Uint8Array(photo.bytes)], { type: photo.type }),
  );
  const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(image.width, image.height));
  const canvas = new OffscreenCanvas(
    Math.round(image.width * scale),
    Math.round(image.height * scale),
  );
  const context = canvas.getContext('2d');
  if (!context) throw new Error('The photo could not be read.');
  // JPEG has no transparency, and would turn it black.
  context.fillStyle = 'white';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.9 });
  return { bytes: new Uint8Array(await blob.arrayBuffer()), type: 'image/jpeg' };
}

async function saveSelectedJob(): Promise<void> {
  const job = jobs.find((item) => item.id === selectedJobId);
  if (!job) return;
  if (saving) {
    if (saving.stage === 'signing-in') void bridge.cancelSignIn();
    return;
  }
  showError(null);
  if (job.libraryId) {
    await bridge.openSavedJob(job.id);
    return;
  }
  saving = { jobId: job.id, stage: 'saving' };
  renderSaveButton(job);
  let message: string | null = null;
  try {
    const result = await bridge.saveJob(job.id, await fitPhoto(await bridge.readJobPhoto(job.id)));
    if (result.status === 'failed') message = result.message;
  } catch (error) {
    message = errorText(error);
  }
  saving = null;
  if (selectedJobId === job.id && view === 'job') showError(message);
  renderActiveJob();
}

/** Electron puts the name of the call in front of the message. */
function errorText(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return message.replace(/^Error invoking remote method '[^']+': (Error: )?/, '');
}

async function refreshTools(): Promise<void> {
  const [status, install] = await Promise.all([bridge.detectTools(), bridge.getBlenderInstall()]);
  tools = status;
  blenderInstall = install.state;
  blenderDownloadBytes = install.downloadBytes;
  renderModels();
  renderSetup();
}

async function renderSamples(): Promise<void> {
  for (const file of await bridge.listSamplePhotos()) {
    const name =
      file
        .split(/[\\/]/)
        .pop()
        ?.replace(/\.\w+$/, '')
        .replaceAll('-', ' ') ?? '';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sample';
    button.setAttribute('aria-label', `Try the ${name}`);
    const img = document.createElement('img');
    img.src = fileUrl(file);
    img.alt = '';
    button.append(img);
    button.addEventListener('click', () => usePhoto(file));
    sampleList.append(button);
  }
}

function listenToAgentTile(agent: StudioAgentId): void {
  const button = byId<HTMLButtonElement>(`setup-${agent}-action`);
  button.addEventListener('click', async () => {
    if (!tools) return;
    if (setupState(tools[agent]) === 'missing') {
      void bridge.openAgentPage(agent);
      return;
    }
    await navigator.clipboard.writeText(SIGN_IN_COMMANDS[agent]);
    button.textContent = 'Copied';
  });
}

function listenToDrops(): void {
  document.addEventListener('dragover', (event) => {
    event.preventDefault();
    workspace.classList.add('is-dropping');
  });
  document.addEventListener('dragleave', (event) => {
    if (!event.relatedTarget) workspace.classList.remove('is-dropping');
  });
  document.addEventListener('drop', (event) => {
    event.preventDefault();
    workspace.classList.remove('is-dropping');
    const file = event.dataTransfer?.files[0];
    const dropped = file ? bridge.pathForFile(file) : '';
    if (!dropped) return;
    if (extension(dropped) === 'glb') {
      glbPathInput.value = dropped;
      compose('cleanup');
    } else usePhoto(dropped);
  });
}

async function startJob(): Promise<void> {
  showError(null);
  isStarting = true;
  renderRunButton();
  try {
    const created = await bridge.startJob({
      mode,
      model: modelSelect.value as StudioModelId,
      photoPath: photoPath ?? undefined,
      glbPath: mode === 'cleanup' ? glbPathInput.value.trim() || undefined : undefined,
      dimensionsCm: dimensionsInput.value.trim() || undefined,
      prompt: promptInput.value.trim(),
    });
    jobs = [created, ...jobs.filter((item) => item.id !== created.id)];
    startOver();
    openJob(created);
  } catch (error) {
    showError(errorText(error));
    void refreshTools();
  } finally {
    isStarting = false;
    renderRunButton();
  }
}

async function init(): Promise<void> {
  modelSelect.addEventListener('change', () => {
    hasPickedModel = true;
  });
  byId('btn-library').addEventListener('click', () => void bridge.openLibrary());
  byId('btn-new').addEventListener('click', () => {
    startOver();
    showView('start');
  });
  byId('btn-cleanup').addEventListener('click', () => {
    startOver();
    compose('cleanup');
  });
  byId('btn-start-photo').addEventListener('click', () => void choosePhoto());
  pickPhotoBtn.addEventListener('click', () => void choosePhoto());
  byId('btn-pick-glb').addEventListener('click', async () => {
    const picked = await bridge.pickFile('Choose a 3D model', [
      { name: 'glTF Binary', extensions: ['glb'] },
    ]);
    if (picked) glbPathInput.value = picked;
  });
  runBtn.addEventListener('click', () => void startJob());
  listenToDrops();

  cancelBtn.addEventListener('click', () => {
    if (selectedJobId) void bridge.cancelJob(selectedJobId);
  });
  openFolderBtn.addEventListener('click', () => {
    const job = jobs.find((item) => item.id === selectedJobId);
    if (job) void bridge.openPath(job.workspaceDir);
  });
  openBlenderBtn.addEventListener('click', () => {
    const job = jobs.find((item) => item.id === selectedJobId);
    if (job?.outputGlbPath) void bridge.openInBlender(job.outputGlbPath);
  });

  bridge.onLinkedPhoto((photo) => {
    startOver();
    showView('start');
    if ('file' in photo) usePhoto(photo.file);
    else showError(photo.message);
  });

  saveBtn.addEventListener('click', () => void saveSelectedJob());
  bridge.onSaveStage((stage) => {
    if (saving) saving.stage = stage;
    renderActiveJob();
  });

  listenToAgentTile('claude');
  listenToAgentTile('codex');
  byId('setup-blender-action').addEventListener('click', () => {
    if (blenderInstall.status === 'downloading' || blenderInstall.status === 'unpacking')
      void bridge.cancelBlenderInstall();
    else if (blenderDownloadBytes === null) void bridge.openBlenderPage();
    else void bridge.installBlender();
  });
  bridge.onBlenderInstall((state) => {
    blenderInstall = state;
    if (state.status === 'installed') void refreshTools();
    else renderSetup();
  });
  // Someone who just installed or signed in to something comes back from another window.
  window.addEventListener('focus', () => {
    if (tools && !isSetupDone(tools)) void refreshTools();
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

  await Promise.all([
    refreshTools(),
    renderSamples(),
    bridge.listJobs().then((stored) => {
      jobs = stored;
      renderJobs();
    }),
  ]);
}

void init();
