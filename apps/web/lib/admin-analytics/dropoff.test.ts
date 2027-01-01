import type { BrowserDropoff, DropoffStep } from '@easyrender/core/admin-analytics';
import { NextIntlClientProvider } from 'next-intl';
import { type ComponentProps, createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { Dropoff } from '@/components/admin-analytics/dropoff';
import en from '@/messages/en.json';
import es from '@/messages/es.json';

const step = (name: string, count: number, base: string | null, lost: number | null) =>
  ({ step: name, count, base, lost }) satisfies DropoffStep;
const steps = [
  step('dropLanding', 1200, null, null),
  step('dropCta', 300, 'dropLanding', 0.75),
  step('dropBlocked', 7, null, null),
];
const health = {
  configured: true,
  fetchedAt: null,
  rowCount: 3,
  error: null,
  missing: [],
  isTruncated: false,
};
const upload = [step('dropUploaded', 0, null, null), step('dropPaid', 0, 'dropCheckout', null)];

/** The page as text, one space between cells. */
function page(
  browser: BrowserDropoff,
  uploadSteps: DropoffStep[] | null,
  messages = en,
  lang = 'en',
) {
  return renderToStaticMarkup(
    createElement(
      NextIntlClientProvider,
      { locale: lang, messages: {} } as ComponentProps<typeof NextIntlClientProvider>,
      createElement(Dropoff, {
        browser,
        upload: uploadSteps,
        labels: messages.AdminAnalytics.labels as Record<string, string>,
      }),
    ),
  )
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
}

it('shows each step with its count, its loss and what it compares with', () => {
  const text = page(
    {
      health,
      all: steps,
      device: [{ value: 'dropPhone', steps }],
      language: [{ value: 'es', steps }],
      uploader: [{ value: 'home', steps: [step('dropPageOpened', 900, null, null)] }],
    },
    upload,
  );
  expect(text).toContain('Clicked a button to try it vs. Landed on the site 300 75%');
  expect(text).toContain('Not comparable: includes other paths 7 —');
  expect(text).toContain('PostHog · Proxy / estimate · Unique anonymous IDs per step');
  expect(text).toContain('Step Phone');
  expect(text).toContain('Step Español');
  expect(text).toContain('Visitors by page with the upload');
  expect(text).toContain('Step Home Opened the page 900 —');
  // An empty step has no percentage.
  expect(text).toContain('Paid vs. Started a checkout 0 —');
});

it('says PostHog is unavailable instead of showing zeros, and keeps the database block', () => {
  const text = page(
    {
      health: { ...health, configured: false, missing: ['POSTHOG_PROJECT_ID'] },
      all: null,
      device: [],
      language: [],
      uploader: [],
    },
    upload,
    es as unknown as typeof en,
    'es',
  );
  expect(text).toContain('PostHog no disponible');
  expect(text).not.toContain('Entró en la web');
  expect(text).not.toContain('Visitantes por dispositivo');
  expect(text).toContain('Subió una foto');
});

it('says Postgres is unavailable when the database did not answer', () => {
  const text = page({ health, all: steps, device: [], language: [], uploader: [] }, null);
  expect(text).toContain('Postgres unavailable');
  expect(text).toContain('Landed on the site 1,200');
});
