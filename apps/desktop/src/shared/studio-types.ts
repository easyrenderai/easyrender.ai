export type StudioModelId =
  | 'claude-opus-5-6'
  | 'gpt-6.3-astra'
  | 'dual-opus-astra'
  | 'blender-only';

export type StudioAgentId = 'claude' | 'codex';

export type StudioJobMode = 'generate' | 'cleanup';

export type StudioJobStatus = 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';

export interface ToolInfo {
  id: 'claude' | 'codex' | 'blender';
  label: string;
  modelLabel: string;
  isAvailable: boolean;
  /** False only when the CLI says it is signed out. Always true for Blender. */
  isSignedIn: boolean;
  binaryPath: string | null;
  version: string | null;
}

export interface StudioToolsStatus {
  claude: ToolInfo;
  codex: ToolInfo;
  blender: ToolInfo;
}

export interface StudioJobRequest {
  mode: StudioJobMode;
  model: StudioModelId;
  photoPath?: string;
  glbPath?: string;
  prompt: string;
  dimensionsCm?: string;
}

export interface StudioJobRecord {
  id: string;
  /** What the user called the file they picked. */
  name?: string;
  mode: StudioJobMode;
  model: StudioModelId;
  status: StudioJobStatus;
  photoPath?: string;
  glbPath?: string;
  prompt: string;
  dimensionsCm?: string;
  workspaceDir: string;
  outputGlbPath?: string;
  previewImages: string[];
  createdAt: string;
  finishedAt?: string;
  error?: string;
  /** The model's id in the user's Library, once they saved it there. */
  libraryId?: string;
  logs: string[];
}

export type StudioJobEvent =
  | { type: 'job-updated'; job: StudioJobRecord }
  | { type: 'job-log'; jobId: string; line: string };

/** What saving is waiting for: the person in the browser, or the upload. */
export type SaveStage = 'signing-in' | 'saving';

export type SaveResult =
  | { status: 'saved' }
  | { status: 'cancelled' }
  | { status: 'failed'; message: string };

export interface StudioPhoto {
  bytes: Uint8Array;
  type: string;
}

export type BlenderInstallState =
  | { status: 'idle' }
  | { status: 'downloading'; receivedBytes: number; totalBytes: number }
  | { status: 'unpacking' }
  | { status: 'installed' }
  | { status: 'failed'; reason: 'unsupported' | 'disk' | 'download' | 'checksum' | 'unpack' };

export interface BlenderInstallInfo {
  /** Null when Blender publishes no build for this computer. */
  downloadBytes: number | null;
  state: BlenderInstallState;
}

/** The photo of a preview opened from the website, or why it could not be. */
export type LinkedPhoto = { file: string } | { message: string };

export interface StudioFileFilter {
  name: string;
  extensions: string[];
}

export interface EasyrenderStudioBridge {
  detectTools: () => Promise<StudioToolsStatus>;
  /** The bundled product photos, for someone who has none at hand. */
  listSamplePhotos: () => Promise<string[]>;
  /** Where a dropped file lives on disk. */
  pathForFile: (file: File) => string;
  pickFile: (title: string, filters: StudioFileFilter[]) => Promise<string | null>;
  onLinkedPhoto: (listener: (photo: LinkedPhoto) => void) => () => void;
  startJob: (request: StudioJobRequest) => Promise<StudioJobRecord>;
  cancelJob: (jobId: string) => Promise<boolean>;
  listJobs: () => Promise<StudioJobRecord[]>;
  openPath: (targetPath: string) => Promise<void>;
  openInBlender: (glbPath: string) => Promise<void>;
  openLibrary: () => Promise<void>;
  /** The picture shown with a model in the Library: its photo, else a preview of the model. */
  readJobPhoto: (jobId: string) => Promise<StudioPhoto>;
  /** Signs in through the browser first when needed. */
  saveJob: (jobId: string, photo: StudioPhoto) => Promise<SaveResult>;
  cancelSignIn: () => Promise<void>;
  openSavedJob: (jobId: string) => Promise<void>;
  onSaveStage: (listener: (stage: SaveStage) => void) => () => void;
  getBlenderInstall: () => Promise<BlenderInstallInfo>;
  installBlender: () => Promise<BlenderInstallState>;
  cancelBlenderInstall: () => Promise<void>;
  openBlenderPage: () => Promise<void>;
  openAgentPage: (agent: StudioAgentId) => Promise<void>;
  onBlenderInstall: (listener: (state: BlenderInstallState) => void) => () => void;
  onJobEvent: (listener: (event: StudioJobEvent) => void) => () => void;
}
