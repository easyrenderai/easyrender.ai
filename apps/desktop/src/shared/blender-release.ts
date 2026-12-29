// The Blender build Local 3D Studio installs when the computer has none. Pure data and paths, no
// Electron imports, so it is unit tested with `bun test`.
//
// To move to a newer Blender: change the version and copy the checksums and sizes from
// https://download.blender.org/release/Blender<major.minor>/blender-<version>.sha256
import path from 'node:path';

export const BLENDER_VERSION = '5.3.1';
export const BLENDER_DOWNLOAD_PAGE = 'https://www.blender.org/download/';

export interface BlenderBuild {
  url: string;
  sha256: string;
  bytes: number;
  archive: 'dmg' | 'zip' | 'tar.xz';
  /** The executable, relative to the folder the archive is unpacked into. */
  executable: string[];
}

const BUILDS: Record<string, Omit<BlenderBuild, 'url'> & { name: string }> = {
  'darwin-arm64': {
    name: 'macos-arm64',
    archive: 'dmg',
    bytes: 359_925_342,
    sha256: '06033f8b57a87dc29cd93ad0046cb9b8aabfdcc7f03414bf31d652670da7288f',
    executable: ['Blender.app', 'Contents', 'MacOS', 'Blender'],
  },
  'win32-x64': {
    name: 'windows-x64',
    archive: 'zip',
    bytes: 425_321_584,
    sha256: '7545c1e6e505297e8ba63d2cd6939daeba6c90c91946a8f6b7ef741e334b8005',
    executable: [`blender-${BLENDER_VERSION}-windows-x64`, 'blender.exe'],
  },
  'win32-arm64': {
    name: 'windows-arm64',
    archive: 'zip',
    bytes: 302_497_994,
    sha256: '0519b2b280885396e6a509defa1262b43216243bc89a10c0b6c0c6959a61fbc2',
    executable: [`blender-${BLENDER_VERSION}-windows-arm64`, 'blender.exe'],
  },
  'linux-x64': {
    name: 'linux-x64',
    archive: 'tar.xz',
    bytes: 405_880_728,
    sha256: '32949925325bb85ee4273ea4c05841aa7abad81c5549c1543409f6824bc182fe',
    executable: [`blender-${BLENDER_VERSION}-linux-x64`, 'blender'],
  },
};

/** The official build for this computer, or null when Blender publishes none (Intel Macs). */
export function blenderBuildFor(platform: string, arch: string): BlenderBuild | null {
  const build = BUILDS[`${platform}-${arch}`];
  if (!build) return null;
  const { name, ...rest } = build;
  const series = BLENDER_VERSION.split('.').slice(0, 2).join('.');
  return {
    ...rest,
    url: `https://download.blender.org/release/Blender${series}/blender-${BLENDER_VERSION}-${name}.${build.archive}`,
  };
}

/** easyrender's own copies live here, one folder per version, apart from any Blender the user has. */
export function managedBlenderRoot(homeDir: string): string {
  return path.join(homeDir, '.easyrender', 'blender');
}

export function managedBlenderBinary(
  homeDir: string,
  platform: string,
  arch: string,
): string | null {
  const build = blenderBuildFor(platform, arch);
  return build
    ? path.join(managedBlenderRoot(homeDir), BLENDER_VERSION, ...build.executable)
    : null;
}
