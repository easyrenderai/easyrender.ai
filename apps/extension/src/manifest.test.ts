import { describe, expect, it } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';

const read = (path: string) =>
  JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const manifest = read('manifest.json');
const LANGUAGES = ['de', 'en', 'es', 'fr', 'it', 'pt'];

describe('the manifest', () => {
  it('asks for the right-click menu and nothing else', () => {
    // No host permissions, no tabs, no storage: the extension reads no page and keeps nothing.
    expect(manifest.permissions).toEqual(['contextMenus']);
    expect(manifest.host_permissions).toBeUndefined();
    expect(manifest.content_scripts).toBeUndefined();
    expect(manifest.manifest_version).toBe(3);
  });

  it('is written in the six languages of the site, with the same texts in each', () => {
    expect(readdirSync(new URL('../_locales', import.meta.url)).sort()).toEqual(LANGUAGES);
    const english = Object.keys(read('_locales/en/messages.json')).sort();
    const used = [...JSON.stringify(manifest).matchAll(/__MSG_(\w+)__/g)].map((match) => match[1]);
    expect(english).toEqual(expect.arrayContaining([...used, 'menuTitle']));
    for (const language of LANGUAGES) {
      const messages = read(`_locales/${language}/messages.json`);
      expect(Object.keys(messages).sort()).toEqual(english);
      // The Chrome Web Store cuts the summary at 132 characters and the name at 75.
      expect(messages.extDescription.message.length).toBeLessThanOrEqual(132);
      expect(messages.extName.message.length).toBeLessThanOrEqual(75);
    }
  });
});
