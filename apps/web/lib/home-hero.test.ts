import { HOME_PATHS } from '@easyrender/core/upload-pages';
import { createTranslator } from 'next-intl';
import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { LOCALES, type Locale } from '@/i18n/config';
import { pickClientMessages } from '@/lib/client-messages';
import { ROUTES } from '@/lib/seo/routes';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import itMessages from '@/messages/it.json';
import pt from '@/messages/pt.json';

const MESSAGES = { en, es, de, fr, it: itMessages, pt };
const page = vi.hoisted((): { locale: Locale } => ({ locale: 'en' }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: () => {} }),
  usePathname: () => '/',
}));
vi.mock('@/lib/analytics/browser', () => ({
  attribution: () => null,
  attributionHeaders: () => ({}),
  captureBrowser: () => false,
  observeRender: () => {},
}));
// The browser only gets the messages of the marketing pages: a missing one would show as its key.
vi.mock('next-intl', async (load) => {
  const actual = await load<typeof import('next-intl')>();
  return {
    ...actual,
    useLocale: () => page.locale,
    useTranslations: (namespace?: never) =>
      actual.createTranslator({
        locale: page.locale,
        messages: pickClientMessages(MESSAGES[page.locale], 'marketing'),
        namespace,
        onError: (error) => {
          throw error;
        },
      }),
  };
});
vi.mock('next-intl/server', () => ({
  getTranslations: async (namespace: never) =>
    createTranslator({ locale: page.locale, messages: MESSAGES[page.locale], namespace }),
}));

import { HomeHero } from '@/components/home/home-hero';
import { PromptBar } from '@/components/prompt-bar';

async function render(locale: Locale) {
  page.locale = locale;
  return renderToStaticMarkup((await HomeHero()) as ReactElement)
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&');
}

describe('the home hero', () => {
  it.each(LOCALES)(
    '%s has the uploader under its headline, and no link to /try',
    async (locale) => {
      const html = await render(locale);
      const { PromptBar: copy, Showcase, Home, Studio } = MESSAGES[locale];
      expect(html.match(/<h1/g)).toHaveLength(1);
      expect(html).toContain(Studio.hero.title);
      expect(html).toContain(Home.motionHero.description);
      const anchor = html.indexOf('id="try"');
      expect(anchor).toBeGreaterThan(html.indexOf(Home.motionHero.title));
      expect(html.indexOf('type="file"')).toBeGreaterThan(anchor);
      expect(html).toContain(copy.startPreview);
      expect(html).toContain(copy.tryNote);
      expect(html).toContain(Showcase.items['clay-vase'].title);
      expect(html).not.toContain('href="/try"');
    },
  );

  it('reports its photos as the ones of the home', async () => {
    const uploaders = (node: ReactNode): unknown[] =>
      Children.toArray(node).flatMap((child) => {
        if (!isValidElement<{ children?: ReactNode; source?: string }>(child)) return [];
        return child.type === PromptBar ? [child.props.source] : uploaders(child.props.children);
      });
    expect(uploaders(await HomeHero())).toEqual(['home']);
  });

  it('is counted by the drop-off report under the addresses it is served at', () => {
    expect([...HOME_PATHS].sort()).toEqual(Object.values(ROUTES.home.paths).sort());
  });
});
