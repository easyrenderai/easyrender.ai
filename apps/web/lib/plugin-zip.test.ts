import { strFromU8, unzipSync } from 'fflate';
import { describe, expect, it } from 'vitest';
import { isPluginZip } from './plugin-downloads';
import { buildPluginZip } from './plugin-zip';

describe('the store plugin downloads', () => {
  it('packs the WooCommerce plugin the way WordPress installs it', () => {
    const files = unzipSync(buildPluginZip('easyrender-3d.zip'));
    const names = Object.keys(files);
    expect(names.every((name) => name.startsWith('easyrender-3d/'))).toBe(true);
    expect(names).toContain('easyrender-3d/includes/class-easyrender-admin.php');
    expect(names).toContain('easyrender-3d/languages/easyrender-3d-es_ES.mo');
    expect(names.filter((name) => name.includes('/tests/'))).toEqual([]);
    expect(strFromU8(files['easyrender-3d/easyrender-3d.php'])).toContain('Plugin Name:');
  });

  it('packs the PrestaShop module the way the module manager installs it', () => {
    const files = unzipSync(buildPluginZip('easyrender3d.zip'));
    const names = Object.keys(files);
    expect(names.every((name) => name.startsWith('easyrender3d/'))).toBe(true);
    expect(names).toContain('easyrender3d/controllers/admin/AdminEasyrender3dAjaxController.php');
    expect(names).toContain('easyrender3d/translations/de.php');
    expect(names.filter((name) => name.includes('/tests/'))).toEqual([]);
    expect(strFromU8(files['easyrender3d/easyrender3d.php'])).toContain('extends Module');
  });

  it('gives the same file for the same source', () => {
    expect(buildPluginZip('easyrender3d.zip')).toEqual(buildPluginZip('easyrender3d.zip'));
  });

  it('knows only the two plugins', () => {
    expect(isPluginZip('easyrender-3d.zip')).toBe(true);
    expect(isPluginZip('../package.json')).toBe(false);
    expect(isPluginZip('toString')).toBe(false);
  });
});
