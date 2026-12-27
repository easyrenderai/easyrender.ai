import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createTranslator } from 'next-intl';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import en from '@/messages/en.json';

// Production as it is after the move to an empty database: no render exists. Whatever the site
// offers as an example still has to open.
const core = vi.hoisted(() => {
  class AppError extends Error {
    constructor(
      message: string,
      readonly status: number,
    ) {
      super(message);
    }
  }
  return {
    AppError,
    getRender: vi.fn(async () => {
      throw new AppError('Render not found', 404);
    }),
    isListed: () => false,
    listPublicRendersByIds: async () => [],
  };
});
vi.mock('server-only', () => ({}));
vi.mock('@easyrender/core', () => core);
vi.mock('@/lib/actor', () => ({
  currentUser: async () => null,
  resolveViewerActor: async () => ({}),
}));
vi.mock('@/lib/analytics/browser', () => ({
  captureBrowser: vi.fn(),
  attribution: () => ({}),
  attributionHeaders: () => ({}),
  observeRender: vi.fn(),
}));
vi.mock('@/lib/activation-errors', () => ({ useActivationError: () => () => '' }));
vi.mock('@/components/ar-view', () => ({
  ArView: (props: { src: string; name: string; qrUrl: string }) =>
    createElement('ar-view', { src: props.src, name: props.name, qr: props.qrUrl.slice(0, 22) }),
}));
vi.mock('@/components/model-view', () => ({
  ModelView: ({ src }: { src: string }) => createElement('model-view', { src }),
}));
vi.mock('@/components/render-screen', () => ({ RenderScreen: () => null }));
vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('404');
  },
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => '/try',
}));
vi.mock('next-intl', async (load) => {
  const actual = await load<typeof import('next-intl')>();
  return {
    ...actual,
    useLocale: () => 'en',
    useTranslations: (namespace?: never) =>
      actual.createTranslator({ locale: 'en', messages: en, namespace }),
  };
});
vi.mock('next-intl/server', () => ({
  getFormatter: async () => ({ dateTime: () => '' }),
  getLocale: async () => 'en',
  getTranslations: async (options?: string | { namespace: string }) =>
    createTranslator({
      locale: 'en',
      messages: en,
      namespace: (typeof options === 'string' ? options : options?.namespace) as never,
    }),
}));

import ArPage from '@/app/(marketing)/(account)/ar/[id]/page';
import RenderPage from '@/app/(render)/r/[id]/page';
import { PromptBar } from '@/components/prompt-bar';
import { QualityEvidence } from '@/components/quality-evidence';
import { getGallery } from '@/lib/gallery';
import { landingIntent } from '@/lib/landing-intent';

const markup = (node: unknown) => renderToStaticMarkup(node as ReactElement);
const examplesIn = (html: string) =>
  [...html.matchAll(/href="\/r\/([^"?#]+)"/g)].flatMap(([, id]) => (id ? [id] : []));
const props = (id: string) =>
  ({ params: Promise.resolve({ id }), searchParams: Promise.resolve({}) }) as never;

const offered: Record<string, () => Promise<string[]>> = {
  '/try': async () => examplesIn(markup(createElement(PromptBar, {}))),
  '/explore': async () => (await getGallery()).map((item) => item.href.replace('/r/', '')),
  '/models and /evals': async () =>
    examplesIn(
      markup(
        createElement(QualityEvidence, {
          locale: 'en',
          copy: { title: '', body: '', upload: '', sample: '', evals: '' },
        }),
      ),
    ),
  'the format guides': async () => [landingIntent('glb-file', 'en').href.replace('/r/', '')],
};

beforeEach(() => {
  core.getRender.mockClear();
});

describe('with no render in the database', () => {
  it.each(Object.entries(offered))('every example %s offers opens', async (_page, list) => {
    const ids = await list();
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) {
      const html = markup(await RenderPage(props(id)));
      const model = html.match(/<model-view src="([^"?]+)/)?.[1];
      expect(model, id).toBeDefined();
      expect(existsSync(join(process.cwd(), 'public', model ?? '')), id).toBe(true);
    }
    expect(core.getRender).not.toHaveBeenCalled();
  });

  it('opens an example in AR, with a QR code that needs no render', async () => {
    const html = markup(await ArPage(props('demo-coffee-table')));
    expect(html).toContain('Round coffee table in your room');
    expect(html).toContain('src="/showcase/coffee-table.glb');
    expect(html).toContain('qr="data:image/png;base64,');
  });

  it('still answers 404 for a render that is not there', async () => {
    await expect(ArPage(props('cmx82ye7m0000abc'))).rejects.toThrow('404');
  });
});

it('offers only the pieces picked as examples', async () => {
  expect(await offered['/try']?.()).toEqual(['demo-swivel-chair', 'demo-clay-vase']);
  expect(await offered['/explore']?.()).toEqual([
    'demo-swivel-chair',
    'demo-coffee-table',
    'demo-clay-vase',
  ]);
});

it('lets a reader of the GLB guide download the sample it promises', async () => {
  const { href } = landingIntent('glb-file', 'en');
  const html = markup(await RenderPage(props(href.replace('/r/', ''))));
  expect(html).toMatch(/<a[^>]+href="\/showcase\/coffee-table\.glb[^"]*"[^>]*download/);
});
