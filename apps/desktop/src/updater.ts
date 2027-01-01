import fs from 'node:fs';
import path from 'node:path';
import { app } from 'electron';
import { autoUpdater } from 'electron-updater';

const CHECK_EVERY_MS = 6 * 60 * 60 * 1000;

/**
 * Downloads a newer version in the background, says so once, and installs it when the app quits, so a
 * running build is never cut off. The signature has to match, or macOS refuses the update.
 */
export function keepUpToDate(): void {
  // Only a released build carries a feed address; a local one has nothing to update from.
  if (!app.isPackaged || !fs.existsSync(path.join(process.resourcesPath, 'app-update.yml'))) return;
  autoUpdater.logger = null;
  // Offline, or the feed is being replaced: the next check tries again.
  autoUpdater.on('error', () => undefined);
  const check = () => void autoUpdater.checkForUpdatesAndNotify().catch(() => undefined);
  check();
  setInterval(check, CHECK_EVERY_MS);
}
