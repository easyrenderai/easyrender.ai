import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  app,
  BrowserWindow,
  dialog,
  type Event as ElectronEvent,
  ipcMain,
  Menu,
  type MenuItemConstructorOptions,
  nativeTheme,
  safeStorage,
  shell,
} from 'electron';
import {
  APP_PROTOCOL,
  decideNavigation,
  findDeepLinkInArgv,
  resolveAppUrl,
  resolveDeepLink,
  resolvePhotoLink,
} from './shared/app-url';
import {
  BLENDER_DOWNLOAD_PAGE,
  blenderBuildFor,
  managedBlenderRoot,
} from './shared/blender-release';
import { offlineDataUrl } from './shared/offline-page';
import type {
  LinkedPhoto,
  SaveResult,
  SaveStage,
  StudioAgentId,
  StudioFileFilter,
  StudioJobEvent,
  StudioJobRequest,
  StudioPhoto,
} from './shared/studio-types';
import { SignInCancelled, StudioAccount } from './studio/account';
import { BlenderInstaller } from './studio/blender-installer';
import { SignedOut, saveToLibrary } from './studio/library';
import { fetchLinkedPhoto } from './studio/linked-photo';
import { LocalStudioRunner } from './studio/runner';
import { keepUpToDate } from './updater';

const appUrl = resolveAppUrl(process.env.EASYRENDER_DESKTOP_APP_URL);
const appOrigin = appUrl.origin;
const isMac = process.platform === 'darwin';

// The window background matches the page so the first paint has no white flash in dark mode.
const BACKGROUND_LIGHT = '#ffffff';
const BACKGROUND_DARK = '#09090b';
const AGENT_PAGES: Record<StudioAgentId, string> = {
  claude: 'https://code.claude.com/docs/en/setup',
  codex: 'https://developers.openai.com/codex/cli',
};
// An aborted load (ERR_ABORTED) is a navigation replaced by another one, not a failure.
const ERR_ABORTED = -3;
// Show the themed window even if a slow network delays the first ready-to-show event.
const SHOW_FALLBACK_MS = 2000;

let mainWindow: BrowserWindow | null = null;
let studioWindow: BrowserWindow | null = null;
let studioRunner: LocalStudioRunner | null = null;
let studioAccount: StudioAccount | null = null;
const blenderBuild = blenderBuildFor(process.platform, process.arch);
const blenderInstaller = new BlenderInstaller({
  root: managedBlenderRoot(os.homedir()),
  build: blenderBuild,
  emit: (state) => {
    if (studioWindow && !studioWindow.isDestroyed())
      studioWindow.webContents.send('studio:blenderInstall', state);
  },
});
// macOS delivers cold-start open-url events before whenReady() resolves.
let pendingDeepLink: string | null = null;

function openExternal(url: string): void {
  // Never pass data:, file:, or javascript: URLs to the system shell.
  if (decideNavigation(url, appOrigin) === 'deny') return;
  void shell.openExternal(url);
}

function guardNavigation(event: ElectronEvent, url: string): void {
  const decision = decideNavigation(url, appOrigin);
  if (decision === 'allow') return;
  event.preventDefault();
  if (decision === 'external') openExternal(url);
}

function createWindow(initialUrl: string = appUrl.toString()): BrowserWindow {
  const window = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 960,
    minHeight: 600,
    show: false,
    title: 'easyrender',
    backgroundColor: nativeTheme.shouldUseDarkColors ? BACKGROUND_DARK : BACKGROUND_LIGHT,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  const reveal = () => {
    if (!window.isDestroyed() && !window.isVisible()) window.show();
  };
  const showFallback = setTimeout(reveal, SHOW_FALLBACK_MS);
  window.once('ready-to-show', () => {
    clearTimeout(showFallback);
    reveal();
  });
  window.webContents.on('will-navigate', guardNavigation);
  window.webContents.on('will-redirect', guardNavigation);
  window.webContents.setWindowOpenHandler(({ url }) => {
    if (decideNavigation(url, appOrigin) === 'external') openExternal(url);
    // A same-origin window.open (a share or print view) navigates the one window instead.
    else if (decideNavigation(url, appOrigin) === 'allow') void window.loadURL(url);
    return { action: 'deny' };
  });
  window.webContents.on(
    'did-fail-load',
    (_event, errorCode, _description, failedUrl, isMainFrame) => {
      if (!isMainFrame || errorCode === ERR_ABORTED || failedUrl.startsWith('data:')) return;
      void window.loadURL(offlineDataUrl(failedUrl));
    },
  );
  // Heavy WebGL scenes can OOM-crash the renderer; reload cleanly once instead of stranding a blank window.
  let lastCrashAt = 0;
  window.webContents.on('render-process-gone', (_event, details) => {
    if (details.reason === 'clean-exit' || window.isDestroyed()) return;
    const now = Date.now();
    if (now - lastCrashAt < 10_000) {
      void window.loadURL(offlineDataUrl(appUrl.toString()));
      return;
    }
    lastCrashAt = now;
    window.webContents.reload();
  });
  window.on('closed', () => {
    clearTimeout(showFallback);
    if (mainWindow === window) mainWindow = null;
  });

  void window.loadURL(initialUrl);
  return window;
}

function showWindow(): BrowserWindow {
  if (!mainWindow) mainWindow = createWindow();
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
  return mainWindow;
}

function getStudioRunner(): LocalStudioRunner {
  if (!studioRunner) {
    // Blender and the CLIs are other programs: they cannot read a file inside app.asar.
    const script = (name: string) =>
      path.join(__dirname, name).replace(`app.asar${path.sep}`, `app.asar.unpacked${path.sep}`);
    studioRunner = new LocalStudioRunner({
      userDataDir: app.getPath('userData'),
      cleanupScriptPath: script('blender-cleanup.py'),
      checkScriptPath: script('model-check.py'),
      emit: (event: StudioJobEvent) => {
        if (studioWindow && !studioWindow.isDestroyed()) {
          studioWindow.webContents.send('studio:jobEvent', event);
        }
      },
    });
  }
  return studioRunner;
}

function getAccount(): StudioAccount {
  studioAccount ??= new StudioAccount({
    origin: appOrigin,
    tokenPath: path.join(app.getPath('userData'), 'account'),
    secrets: safeStorage,
    openBrowser: (url) => void shell.openExternal(url),
  });
  return studioAccount;
}

async function signIn(): Promise<string> {
  try {
    return await getAccount().signIn();
  } finally {
    // The browser is in front now. The person is done there, or gave up.
    showStudioWindow();
  }
}

async function saveJob(jobId: string, photo: StudioPhoto): Promise<SaveResult> {
  const report = (stage: SaveStage) => {
    if (studioWindow && !studioWindow.isDestroyed())
      studioWindow.webContents.send('studio:saveStage', stage);
  };
  const askToSignIn = () => {
    report('signing-in');
    return signIn();
  };
  const runner = getStudioRunner();
  try {
    const job = runner.finishedJob(jobId);
    const save = (token: string) => {
      report('saving');
      return saveToLibrary({
        origin: appOrigin,
        token,
        key: job.id,
        name: job.name ?? null,
        glbPath: job.outputGlbPath,
        photo,
      });
    };
    let libraryId: string;
    try {
      libraryId = await save((await getAccount().getToken()) ?? (await askToSignIn()));
    } catch (error) {
      if (!(error instanceof SignedOut)) throw error;
      getAccount().signOut();
      libraryId = await save(await askToSignIn());
    }
    runner.markSaved(jobId, libraryId);
    return { status: 'saved' };
  } catch (error) {
    if (error instanceof SignInCancelled) return { status: 'cancelled' };
    return { status: 'failed', message: error instanceof Error ? error.message : String(error) };
  }
}

function showStudioWindow(): BrowserWindow {
  if (studioWindow && !studioWindow.isDestroyed()) {
    if (studioWindow.isMinimized()) studioWindow.restore();
    studioWindow.show();
    studioWindow.focus();
    return studioWindow;
  }

  const window = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 960,
    minHeight: 640,
    show: false,
    title: 'Easy Render',
    backgroundColor: BACKGROUND_DARK,
    webPreferences: {
      preload: path.join(__dirname, 'preload-studio.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  window.once('ready-to-show', () => {
    if (!window.isDestroyed()) window.show();
  });
  window.webContents.on('will-navigate', (event) => event.preventDefault());
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.on('closed', () => {
    if (studioWindow === window) studioWindow = null;
  });

  studioWindow = window;
  void window.loadFile(path.join(__dirname, 'studio.html'));
  return window;
}

function registerStudioIpc(): void {
  const runner = getStudioRunner();
  ipcMain.handle('studio:detectTools', () => runner.detectTools());
  ipcMain.handle('studio:listSamplePhotos', () => {
    const samples = path.join(__dirname, 'samples');
    return fs
      .readdirSync(samples)
      .filter((name) => name.endsWith('.jpg'))
      .map((name) => path.join(samples, name));
  });
  ipcMain.handle(
    'studio:pickFile',
    async (_event, payload: { title: string; filters: StudioFileFilter[] }) => {
      const parent = studioWindow ?? mainWindow;
      const result = parent
        ? await dialog.showOpenDialog(parent, {
            title: payload.title,
            properties: ['openFile'],
            filters: payload.filters,
          })
        : await dialog.showOpenDialog({
            title: payload.title,
            properties: ['openFile'],
            filters: payload.filters,
          });
      return result.canceled ? null : (result.filePaths[0] ?? null);
    },
  );
  ipcMain.handle('studio:startJob', (_event, request: StudioJobRequest) =>
    runner.startJob(request),
  );
  ipcMain.handle('studio:cancelJob', (_event, jobId: string) => runner.cancelJob(jobId));
  ipcMain.handle('studio:listJobs', () => runner.listJobs());
  ipcMain.handle('studio:openPath', async (_event, targetPath: string) => {
    await shell.openPath(targetPath);
  });
  ipcMain.handle('studio:openInBlender', async (_event, glbPath: string) => {
    const tools = await runner.detectTools();
    const blenderBin = tools.blender.binaryPath;
    if (!blenderBin) {
      await shell.showItemInFolder(glbPath);
      return;
    }
    const importExpr = `import bpy; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=${JSON.stringify(glbPath)})`;
    const child = spawn(blenderBin, ['--python-expr', importExpr], {
      detached: true,
      stdio: 'ignore',
    });
    child.unref();
  });
  ipcMain.handle('studio:getBlenderInstall', () => ({
    downloadBytes: blenderBuild?.bytes ?? null,
    state: blenderInstaller.getState(),
  }));
  ipcMain.handle('studio:installBlender', () => blenderInstaller.install());
  ipcMain.handle('studio:cancelBlenderInstall', () => blenderInstaller.cancel());
  ipcMain.handle('studio:openBlenderPage', () => shell.openExternal(BLENDER_DOWNLOAD_PAGE));
  ipcMain.handle('studio:openAgentPage', (_event, agent: StudioAgentId) =>
    shell.openExternal(agent === 'codex' ? AGENT_PAGES.codex : AGENT_PAGES.claude),
  );
  // The browser, not the app's own window: that is where the person signs in to save.
  ipcMain.handle('studio:openLibrary', () => shell.openExternal(`${appOrigin}/library`));
  ipcMain.handle('studio:openSavedJob', (_event, jobId: string) => {
    const { libraryId } = runner.finishedJob(jobId);
    if (libraryId) return shell.openExternal(`${appOrigin}/r/${encodeURIComponent(libraryId)}`);
  });
  ipcMain.handle('studio:readJobPhoto', async (_event, jobId: string): Promise<StudioPhoto> => {
    const job = runner.finishedJob(jobId);
    const file = job.photoPath ?? job.previewImages[0];
    if (!file) throw new Error('This model has no photo.');
    const extension = path.extname(file).slice(1).toLowerCase();
    return {
      bytes: await fs.promises.readFile(file),
      type: `image/${extension === 'jpg' ? 'jpeg' : extension}`,
    };
  });
  ipcMain.handle('studio:saveJob', (_event, jobId: string, photo: StudioPhoto) =>
    saveJob(jobId, photo),
  );
  ipcMain.handle('studio:cancelSignIn', () => getAccount().cancelSignIn());
}

/** What a second launch or a click on the dock icon brings back. */
function showLastWindow(): void {
  if (mainWindow && !studioWindow) showWindow();
  else showStudioWindow();
}

/** Shows the photo of a preview from the website in the studio, ready to build. */
async function openLinkedPhoto(url: string): Promise<void> {
  const window = showStudioWindow();
  const loaded = window.webContents.isLoading()
    ? new Promise<void>((resolve) => window.webContents.once('did-finish-load', () => resolve()))
    : Promise.resolve();
  const photo = await fetchLinkedPhoto(url, app.getPath('temp')).then(
    (file): LinkedPhoto => ({ file }),
    (error: unknown): LinkedPhoto => ({
      message: error instanceof Error ? error.message : String(error),
    }),
  );
  await loaded;
  if (!window.isDestroyed()) window.webContents.send('studio:linkedPhoto', photo);
}

function openDeepLink(link: string): void {
  const photoUrl = resolvePhotoLink(link, appOrigin);
  if (photoUrl) {
    void openLinkedPhoto(photoUrl);
    return;
  }
  const target = resolveDeepLink(link, appOrigin);
  if (!target) return;
  void showWindow().loadURL(target);
}

function go(pathname: string): void {
  void showWindow().loadURL(new URL(pathname, appOrigin).toString());
}

function buildMenu(): void {
  const goItems: MenuItemConstructorOptions[] = [
    { label: 'Studio', accelerator: 'CmdOrCtrl+5', click: () => showStudioWindow() },
    { type: 'separator' },
    { label: 'Dashboard', accelerator: 'CmdOrCtrl+1', click: () => go('/dashboard') },
    { label: 'Library', accelerator: 'CmdOrCtrl+2', click: () => go('/library') },
    { label: 'Connectors', accelerator: 'CmdOrCtrl+3', click: () => go('/connectors') },
    { label: 'Credits', accelerator: 'CmdOrCtrl+4', click: () => go('/credits') },
  ];
  const template: MenuItemConstructorOptions[] = [
    ...(isMac ? [{ role: 'appMenu' } as MenuItemConstructorOptions] : []),
    {
      label: 'File',
      submenu: [
        { label: 'Sign out of Easy Render', click: () => getAccount().signOut() },
        { type: 'separator' },
        isMac ? { role: 'close' } : { role: 'quit' },
      ],
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    { label: 'Go', submenu: goItems },
    { role: 'windowMenu' },
    {
      role: 'help',
      submenu: [
        {
          label: 'Open in browser',
          click: () => {
            const current = mainWindow?.webContents.getURL();
            openExternal(
              current && decideNavigation(current, appOrigin) !== 'deny'
                ? current
                : appUrl.toString(),
            );
          },
        },
        { label: 'easyrender.ai', click: () => openExternal(`${appOrigin}/`) },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  // A second launch (or a Windows/Linux deep link) focuses the running window instead.
  app.on('second-instance', (_event, argv) => {
    const link = findDeepLinkInArgv(argv);
    if (link) openDeepLink(link);
    else showLastWindow();
  });
  app.on('open-url', (event, url) => {
    event.preventDefault();
    if (app.isReady()) openDeepLink(url);
    else pendingDeepLink = url;
  });

  app
    .whenReady()
    .then(() => {
      app.setAsDefaultProtocolClient(APP_PROTOCOL);
      registerStudioIpc();
      buildMenu();
      keepUpToDate();
      const launchLink = pendingDeepLink ?? findDeepLinkInArgv(process.argv);
      pendingDeepLink = null;
      const linkedUrl = launchLink ? resolveDeepLink(launchLink, appOrigin) : null;
      const linkedPhoto = launchLink ? resolvePhotoLink(launchLink, appOrigin) : null;
      if (linkedUrl) mainWindow = createWindow(linkedUrl);
      else if (linkedPhoto) void openLinkedPhoto(linkedPhoto);
      else if (process.env.EASYRENDER_DESKTOP_MODE === 'web') mainWindow = createWindow();
      else showStudioWindow();
      app.on('activate', showLastWindow);
    })
    .catch(() => app.quit());

  app.on('before-quit', () => {
    studioRunner?.dispose();
    blenderInstaller.cancel();
    studioAccount?.cancelSignIn();
  });

  app.on('window-all-closed', () => {
    if (!isMac) app.quit();
  });
}
