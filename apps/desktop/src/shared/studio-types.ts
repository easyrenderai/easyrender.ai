export type StudioModelId =
  | 'claude-opus-5-6'
  | 'gpt-6.3-astra'
  | 'dual-opus-astra'
  | 'blender-only';

export type StudioJobMode = 'generate' | 'cleanup';

export type StudioJobStatus = 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';

export interface ToolInfo {
  id: 'claude' | 'codex' | 'blender';
  label: string;
  modelLabel: string;
  isAvailable: boolean;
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
  logs: string[];
}

export type StudioJobEvent =
  | { type: 'job-updated'; job: StudioJobRecord }
  | { type: 'job-log'; jobId: string; line: string };

export interface StudioFileFilter {
  name: string;
  extensions: string[];
}

export interface EasyrenderStudioBridge {
  detectTools: () => Promise<StudioToolsStatus>;
  pickFile: (title: string, filters: StudioFileFilter[]) => Promise<string | null>;
  startJob: (request: StudioJobRequest) => Promise<StudioJobRecord>;
  cancelJob: (jobId: string) => Promise<boolean>;
  listJobs: () => Promise<StudioJobRecord[]>;
  openPath: (targetPath: string) => Promise<void>;
  openInBlender: (glbPath: string) => Promise<void>;
  openWebApp: () => Promise<void>;
  onJobEvent: (listener: (event: StudioJobEvent) => void) => () => void;
}
