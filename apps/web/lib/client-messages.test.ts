import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import itMessages from '@/messages/it.json';
import pt from '@/messages/pt.json';
import { CLIENT_NAMESPACES, pickClientMessages } from './client-messages';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SOURCE_DIRS = ['app', 'components', 'lib', 'i18n'];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith('.test.ts') ? [path] : [];
  });
}

// Every `useTranslations(...)` in the app: these are the calls that can run in the browser.
const calls = SOURCE_DIRS.flatMap((dir) => sourceFiles(join(ROOT, dir))).flatMap((file) =>
  [...readFileSync(file, 'utf8').matchAll(/useTranslations\(([^)]*)\)/g)].map((match) => ({
    file: file.slice(ROOT.length),
    arg: match[1].trim(),
  })),
);

const lookup = (messages: unknown, path: string) =>
  path
    .split('.')
    .reduce<unknown>((node, key) => (node as Record<string, unknown>)?.[key], messages);

describe('client messages', () => {
  it('finds the useTranslations calls it guards', () => {
    expect(calls.length).toBeGreaterThan(20);
  });

  it('names every namespace a useTranslations call reads', () => {
    for (const { file, arg } of calls) {
      // A call without a literal namespace could read anything, so it is not allowed.
      expect(arg, `${file}: useTranslations needs a literal namespace`).toMatch(/^'[\w.]+'$/);
      const namespace = arg.slice(1, -1);
      const covered = CLIENT_NAMESPACES.some(
        (path) => namespace === path || namespace.startsWith(`${path}.`),
      );
      expect(covered, `${file}: add '${namespace}' to CLIENT_NAMESPACES`).toBe(true);
    }
  });

  it('sends the client namespaces in every language, with the same copy', () => {
    for (const messages of [en, es, de, fr, itMessages, pt]) {
      const picked = pickClientMessages(messages);
      for (const path of CLIENT_NAMESPACES) {
        expect(lookup(picked, path), path).toEqual(lookup(messages, path));
      }
    }
  });

  it('leaves server-only copy out of the browser payload', () => {
    const picked = pickClientMessages(en);
    for (const namespace of [
      'Landing',
      'Home',
      'Metadata',
      'Connectors',
      'Credits',
      'Blog',
      'AgentDemo',
    ]) {
      expect(picked).not.toHaveProperty(namespace);
    }
    expect(lookup(picked, 'Studio.cta')).toBeUndefined();
    expect(JSON.stringify(picked)).not.toContain('embed models with a snippet');
    expect(JSON.stringify(picked).length).toBeLessThan(JSON.stringify(en).length * 0.8);
  });

  it('scopes marketing, app and admin payloads to keep edge-cached marketing HTML lean', () => {
    const all = pickClientMessages(en, 'all');
    const marketing = pickClientMessages(en, 'marketing');
    const app = pickClientMessages(en, 'app');
    const admin = pickClientMessages(en, 'admin');

    for (const namespace of ['AdminCustomers', 'AdminGift', 'AdminInventory', 'Library', 'Agent']) {
      expect(marketing).not.toHaveProperty(namespace);
    }
    expect(lookup(marketing, 'Render.modelLoading')).toEqual(lookup(en, 'Render.modelLoading'));
    expect(lookup(marketing, 'Render.modelLoadError')).toEqual(lookup(en, 'Render.modelLoadError'));
    expect(lookup(marketing, 'Render.modelNoWebgl')).toBe(en.Render.modelNoWebgl);
    expect(lookup(marketing, 'Render.modelNoWebglHint')).toBe(en.Render.modelNoWebglHint);
    expect(lookup(marketing, 'Render.nextSteps')).toEqual(lookup(en, 'Render.nextSteps'));
    expect(lookup(marketing, 'Render.tiles')).toBeUndefined();
    expect(JSON.stringify(marketing).length).toBeLessThan(JSON.stringify(all).length * 0.55);

    expect(app).not.toHaveProperty('AdminCustomers');
    expect(app).not.toHaveProperty('AdminGift');
    expect(app).not.toHaveProperty('AdminInventory');
    // The stage beside the sign-in form reads Studio.lens in the browser.
    const auth = pickClientMessages(en, 'auth');
    expect(lookup(auth, 'Studio.lens')).toEqual(lookup(en, 'Studio.lens'));
    expect(lookup(auth, 'Studio.hero')).toBeUndefined();
    expect(lookup(app, 'Studio.lens')).toBeUndefined();
    // The hub draws the studio wheel in the browser.
    const account = pickClientMessages(en, 'account');
    expect(lookup(account, 'Studio.wheel')).toEqual(lookup(en, 'Studio.wheel'));
    expect(account).not.toHaveProperty('AdminCustomers');
    expect(Object.keys(pickClientMessages(en, 'embedded'))).toEqual(['ShopifyApp']);
    expect(admin).toHaveProperty('AdminCustomers');
    expect(admin).not.toHaveProperty('Studio');
    // The admin render dialog opens the 3D viewer, whose download button reads Render.downloadFormat.
    expect(lookup(admin, 'Render.downloadFormat')).toEqual(lookup(en, 'Render.downloadFormat'));
  });
});
