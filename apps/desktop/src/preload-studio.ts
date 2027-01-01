import { contextBridge, ipcRenderer, webUtils } from 'electron';
import type {
  BlenderInstallState,
  EasyrenderStudioBridge,
  StudioAgentId,
  StudioFileFilter,
  StudioJobEvent,
  StudioJobRequest,
} from './shared/studio-types';

const studioBridge: EasyrenderStudioBridge = {
  detectTools: () => ipcRenderer.invoke('studio:detectTools'),
  listSamplePhotos: () => ipcRenderer.invoke('studio:listSamplePhotos'),
  pathForFile: (file: File) => webUtils.getPathForFile(file),
  pickFile: (title: string, filters: StudioFileFilter[]) =>
    ipcRenderer.invoke('studio:pickFile', { title, filters }),
  startJob: (request: StudioJobRequest) => ipcRenderer.invoke('studio:startJob', request),
  cancelJob: (jobId: string) => ipcRenderer.invoke('studio:cancelJob', jobId),
  listJobs: () => ipcRenderer.invoke('studio:listJobs'),
  openPath: (targetPath: string) => ipcRenderer.invoke('studio:openPath', targetPath),
  openInBlender: (glbPath: string) => ipcRenderer.invoke('studio:openInBlender', glbPath),
  openWebApp: () => ipcRenderer.invoke('studio:openWebApp'),
  getBlenderInstall: () => ipcRenderer.invoke('studio:getBlenderInstall'),
  installBlender: () => ipcRenderer.invoke('studio:installBlender'),
  cancelBlenderInstall: () => ipcRenderer.invoke('studio:cancelBlenderInstall'),
  openBlenderPage: () => ipcRenderer.invoke('studio:openBlenderPage'),
  openAgentPage: (agent: StudioAgentId) => ipcRenderer.invoke('studio:openAgentPage', agent),
  onBlenderInstall: (listener: (state: BlenderInstallState) => void) => {
    const handler = (_event: Electron.IpcRendererEvent, state: BlenderInstallState) => {
      listener(state);
    };
    ipcRenderer.on('studio:blenderInstall', handler);
    return () => ipcRenderer.removeListener('studio:blenderInstall', handler);
  },
  onJobEvent: (listener: (event: StudioJobEvent) => void) => {
    const handler = (_event: Electron.IpcRendererEvent, payload: StudioJobEvent) => {
      listener(payload);
    };
    ipcRenderer.on('studio:jobEvent', handler);
    return () => ipcRenderer.removeListener('studio:jobEvent', handler);
  },
};

contextBridge.exposeInMainWorld('easyrenderStudio', studioBridge);
