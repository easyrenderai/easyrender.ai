import { type ChargeCurrency, displayPricing, RENDER_CREDITS } from '@easyrender/harness/pricing';
import { createTranslator } from 'next-intl';
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { LOCALES, type Locale } from '@/i18n/config';
import { formatMoney } from '@/lib/price-format';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import itMessages from '@/messages/it.json';
import pt from '@/messages/pt.json';

const MESSAGES = { en, es, de, fr, it: itMessages, pt };
const page = vi.hoisted((): { locale: Locale; currency: ChargeCurrency } => ({
  locale: 'en',
  currency: 'usd',
}));

vi.mock('@/lib/pricing', () => ({
  currentPricing: async () => displayPricing('control', page.currency),
}));
vi.mock('next-intl/server', () => ({
  getLocale: async () => page.locale,
  getTranslations: async (namespace: never) =>
    createTranslator({ locale: page.locale, messages: MESSAGES[page.locale], namespace }),
}));
vi.mock('@/components/site-link', () => ({ SiteLink: () => null }));
vi.mock('@/components/try-link', () => ({ TryLink: () => null }));

import { HomeIntro } from '@/components/home/home-intro';

it.each(
  LOCALES.flatMap((locale) => (['usd', 'eur'] as const).map((currency) => ({ locale, currency }))),
)(
  'the home intro quotes a Standard model in $currency, in $locale',
  async ({ locale, currency }) => {
    Object.assign(page, { locale, currency });
    const html = renderToStaticMarkup((await HomeIntro()) as ReactElement);
    const { creditPrice } = displayPricing('control', currency);
    expect(html).toContain(formatMoney(locale, RENDER_CREDITS * creditPrice, currency));
    expect(html).not.toMatch(/\{\w+\}/);
    // The price is never written into the copy.
    expect(JSON.stringify(MESSAGES[locale].Home.intro)).not.toMatch(/[$€]\s?\d|\d\s?[$€]/);
  },
);
