import { contextBridge, ipcRenderer } from 'electron';
import type {
  EasyrenderStudioBridge,
  StudioFileFilter,
  StudioJobEvent,
  StudioJobRequest,
} from './shared/studio-types';

const studioBridge: EasyrenderStudioBridge = {
  detectTools: () => ipcRenderer.invoke('studio:detectTools'),
  pickFile: (title: string, filters: StudioFileFilter[]) =>
    ipcRenderer.invoke('studio:pickFile', { title, filters }),
  startJob: (request: StudioJobRequest) => ipcRenderer.invoke('studio:startJob', request),
  cancelJob: (jobId: string) => ipcRenderer.invoke('studio:cancelJob', jobId),
  listJobs: () => ipcRenderer.invoke('studio:listJobs'),
  openPath: (targetPath: string) => ipcRenderer.invoke('studio:openPath', targetPath),
  openInBlender: (glbPath: string) => ipcRenderer.invoke('studio:openInBlender', glbPath),
  openWebApp: () => ipcRenderer.invoke('studio:openWebApp'),
  onJobEvent: (listener: (event: StudioJobEvent) => void) => {
    const handler = (_event: Electron.IpcRendererEvent, payload: StudioJobEvent) => {
      listener(payload);
    };
    ipcRenderer.on('studio:jobEvent', handler);
    return () => ipcRenderer.removeListener('studio:jobEvent', handler);
  },
};

contextBridge.exposeInMainWorld('easyrenderStudio', studioBridge);
