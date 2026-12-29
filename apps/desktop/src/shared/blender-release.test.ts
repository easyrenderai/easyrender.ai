import { describe, expect, it } from 'bun:test';
import { blenderBuildFor, managedBlenderBinary } from './blender-release';

describe('blender-release', () => {
  it('points each supported computer at an official build with a checksum', () => {
    for (const [platform, arch] of [
      ['darwin', 'arm64'],
      ['win32', 'x64'],
      ['win32', 'arm64'],
      ['linux', 'x64'],
    ] as const) {
      const build = blenderBuildFor(platform, arch);
      expect(build?.url).toStartWith('https://download.blender.org/release/Blender');
      expect(build?.url).toEndWith(`.${build?.archive}`);
      expect(build?.sha256).toMatch(/^[0-9a-f]{64}$/);
    }
  });

  it('has no build for an Intel Mac, which Blender no longer supports', () => {
    expect(blenderBuildFor('darwin', 'x64')).toBeNull();
    expect(managedBlenderBinary('/Users/test', 'darwin', 'x64')).toBeNull();
  });
});
