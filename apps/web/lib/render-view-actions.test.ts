import {
  BUILD_QUALITY_CREDITS,
  type BuildQuality,
  PAYG,
  RENDER_CREDITS,
  topupPricing,
} from '@easyrender/harness/pricing';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import itMessages from '@/messages/it.json';
import pt from '@/messages/pt.json';

const MESSAGES = { en, es, de, fr, it: itMessages, pt };
const page = vi.hoisted(() => ({
  locale: 'en' as 'en' | 'es' | 'de' | 'fr' | 'it' | 'pt',
  // The two presses that ask for the model without the credits for it.
  press: {} as { checkout?: () => void; otherAmounts?: () => void },
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
  usePathname: () => '/r/preview',
}));
// The real messages, so these tests read what the owner reads.
vi.mock('next-intl', async (importOriginal) => {
  const intl = await importOriginal<typeof import('next-intl')>();
  return {
    ...intl,
    useLocale: () => page.locale,
    useFormatter: () => intl.createFormatter({ locale: page.locale, timeZone: 'UTC' }),
    useTranslations: (namespace: string) =>
      intl.createTranslator({
        locale: page.locale,
        messages: MESSAGES[page.locale],
        namespace: namespace as never,
      }),
  };
});
// A button that shows what it would post to /api/checkout. The press itself is in the e2e.
vi.mock('@/components/buy-button', () => ({
  BuyButton: ({
    label,
    body,
    onStart,
  }: {
    label: string;
    body: Record<string, unknown>;
    onStart?: () => void;
  }) => {
    page.press.checkout = onStart;
    return createElement(
      'button',
      { type: 'button', 'data-checkout': JSON.stringify(body) },
      label,
    );
  },
}));
vi.mock('@/components/ui/button', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/components/ui/button')>();
  return {
    ...original,
    Button: (props: Parameters<typeof original.Button>[0]) => {
      if (props['aria-controls'] === 'build-packs')
        page.press.otherAmounts = props.onClick as unknown as () => void;
      return createElement(original.Button, props);
    },
  };
});
vi.mock('@/lib/analytics/browser', () => ({
  captureBrowser: vi.fn(),
  captureBuildStarted: vi.fn(),
  observeRender: vi.fn(),
  attribution: () => ({}),
  attributionHeaders: () => ({}),
  captureSignup: vi.fn(),
}));
vi.mock('@/lib/auth-client', () => ({ authClient: {} }));
vi.mock('@/components/analytics', () => ({ cookiesPath: () => '/cookies' }));
vi.mock('@/components/use-viewer', () => ({ useViewer: () => ({ data: undefined }) }));
// The first-model offer is a query; here it has resolved to "no offer", so the paid build action shows.
vi.mock('@tanstack/react-query', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@tanstack/react-query')>()),
  useQuery: () => ({
    data: null,
    isSuccess: true,
    isFetching: false,
    isError: false,
    refetch: vi.fn(),
  }),
}));
vi.mock('@/components/purchase-conversion', () => ({ PurchaseConversion: () => null }));
vi.mock('@/components/render-detail', () => ({
  DATE_FORMAT: {},
  RenderDetail: ({ activity, actions }: Record<'activity' | 'actions', React.ReactNode>) =>
    createElement('div', { 'data-actions': true }, activity, actions),
}));

import { RenderView } from '@/components/render-view';
import { captureBrowser } from '@/lib/analytics/browser';
import { paygCheckoutBody } from '@/lib/payg-checkout';

const preview = {
  id: 'preview',
  status: 'preview_ready',
  prompt: null,
  name: null,
  error: null,
  hasPreview: true,
  hasSheet: true,
  sheetNote: null,
  sheetTilesDrawing: [] as number[],
  sheetTilesFailed: [] as number[],
  tileRedrawCredits: 12,
  hasModel: false,
  modelVersion: 1,
  credits: 0,
  renderCredits: RENDER_CREDITS,
  qualityCredits: { ...BUILD_QUALITY_CREDITS } as Record<BuildQuality, number>,
  buildQuality: 'low',
  rebuildRefundCredits: 0,
  sheetCredits: 50,
  upscaleCredits: 10,
  canUpscale: false,
  isPublic: false,
  source: 'web',
  createdAt: '2026-11-25T00:00:00.000Z',
} as const;

type Rate = ReturnType<typeof topupPricing>;

function markup(
  isSignedIn: boolean,
  balance = 0,
  options: {
    rate?: Rate;
    quality?: BuildQuality;
    qualityCredits?: Record<BuildQuality, number>;
    locale?: keyof typeof MESSAGES;
  } = {},
) {
  page.locale = options.locale ?? 'en';
  return renderToStaticMarkup(
    createElement(
      QueryClientProvider,
      { client: new QueryClient() },
      createElement(RenderView, {
        initial: {
          ...preview,
          ...(options.qualityCredits ? { qualityCredits: options.qualityCredits } : {}),
        },
        edits: [],
        now: 0,
        signedIn: isSignedIn,
        balance,
        owner: true,
        initialQuality: options.quality,
        packs: options.rate ? { variant: 'control', rate: options.rate } : null,
      }),
    ),
  ).replace(/[\u00a0\u202f]/g, ' ');
}

const EUR = topupPricing(null, 'control', 'eur');
const USD = topupPricing(null, 'control', 'usd');

/** The checkout button: its label and what pressing it asks for. */
function checkout(html: string) {
  const [, body, label] = html.match(/data-checkout="([^"]*)"[^>]*>([^<]*)</) ?? [];
  return { label, body: body && JSON.parse(body.replaceAll('&quot;', '"')) };
}

it('offers the views of a finished anonymous preview, with building behind the same panel', () => {
  const html = markup(false);
  expect(html).toContain('See all nine views');
  expect(html).toContain(`Create 3D model · ${RENDER_CREDITS} credits`);
  // Neither action leaves the page for a sign-up route: both open the panel.
  expect(html).not.toContain('/sign-up');
});

it('does not ask a signed-in owner to save their own preview', () => {
  expect(markup(true)).not.toContain('See all nine views');
});

it('sells the model in one press, for the smallest pack, to an owner with no credits', () => {
  const html = markup(true, 0, { rate: EUR });
  expect(checkout(html)).toEqual({
    label: 'Create my 3D model for €5',
    body: {
      plan: 'payg',
      next: '/r/preview',
      inline: true,
      quality: 'low',
      // This button says it makes the model, so paying starts it.
      build: true,
      credits: PAYG.min,
      expectedAmountCents: 500,
      expectedCurrency: 'eur',
    },
  });
  expect(html).toContain(
    'One payment of €5 gets you 500 credits: enough for this model and about 13 more. They never expire.',
  );
  expect(html).not.toContain('You have 0 credits');
  expect(html).not.toContain('/credits?next');
  // The other packs are closed until they are asked for.
  expect(html).toMatch(/<button[^>]*aria-expanded="false"[^>]*>Other amounts/);
  expect(html).not.toContain('id="build-packs"');
});

it.each([
  ['en', 'Create my 3D model for €5', 'and about 13 more'],
  ['es', 'Crear mi modelo 3D por 5 €', 'y unos 13 más'],
  ['de', '3D-Modell für 5 € erstellen', 'und etwa 13 weitere'],
  ['fr', 'Créer mon modèle 3D pour 5 €', 'et environ 13 autres'],
  ['it', 'Crea il mio modello 3D per 5 €', 'e per circa altri 13'],
  ['pt', 'Criar o meu modelo 3D por 5 €', 'e mais cerca de 13'],
] as const)('says the price and what it covers in %s', (locale, label, more) => {
  const html = markup(true, 0, { rate: EUR, locale });
  expect(checkout(html).label).toBe(label);
  expect(html).toContain(more);
});

it('counts the credits the owner already has in what the pack covers', () => {
  const html = markup(true, RENDER_CREDITS - 1, { rate: USD });
  expect(checkout(html)).toMatchObject({
    label: 'Create my 3D model for $5',
    body: { credits: PAYG.min, expectedAmountCents: 500, expectedCurrency: 'usd' },
  });
  // One credit of the pack finishes this model; the other 499 make 14.
  expect(html).toContain('enough for this model and about 14 more.');
});

it('counts the next models at the chosen quality and comes back to it', () => {
  const html = markup(true, 0, { rate: EUR, quality: 'high' });
  const more = Math.floor((PAYG.min - BUILD_QUALITY_CREDITS.high) / BUILD_QUALITY_CREDITS.high);
  expect(html).toContain(`enough for this model and about ${more} more.`);
  expect(checkout(html).body).toMatchObject({ quality: 'high', credits: PAYG.min });
});

// No quality costs more than the smallest pack today; the pack has to follow if one ever does.
it.each([
  [900, 'enough for this model. They never expire.'],
  [PAYG.min + 1, 'enough for this model. They never expire.'],
])('sells a bigger pack when a model at %i credits needs it', (high, covers) => {
  const html = markup(true, 0, {
    rate: EUR,
    quality: 'high',
    qualityCredits: { ...BUILD_QUALITY_CREDITS, high },
  });
  expect(checkout(html)).toMatchObject({
    label: 'Create my 3D model for €10',
    body: { credits: 1000, expectedAmountCents: 1000 },
  });
  expect(html).toContain(covers);
});

it('quotes a subscriber their own rate, as one payment', () => {
  const rate = topupPricing({ status: 'active', plan: 'pro', variant: 'control' });
  const html = markup(true, 0, { rate });
  expect(checkout(html)).toMatchObject({
    label: 'Create my 3D model for $4.45',
    body: { plan: 'payg', credits: PAYG.min, expectedAmountCents: 445 },
  });
  expect(html).toContain('One payment of $4.45 gets you 500 credits');
});

it.each([
  ['checkout', 'otherAmounts'],
  ['otherAmounts', 'checkout'],
] as const)(
  'reports the blocked build once per view, whether %s or %s comes first',
  (first, second) => {
    vi.mocked(captureBrowser).mockClear();
    markup(true, 10, { rate: EUR });
    expect(captureBrowser).not.toHaveBeenCalled();
    page.press[first]?.();
    page.press[second]?.();
    page.press[first]?.();
    expect(vi.mocked(captureBrowser).mock.calls).toEqual([
      [
        'build_blocked_insufficient_credits',
        { render_id: 'preview', owed: RENDER_CREDITS, balance: 10 },
      ],
    ]);
  },
);

it('links to Credits when the packs could not be loaded', () => {
  const html = markup(true, 10);
  expect(html).toContain(`You have 10 credits. This model needs ${RENDER_CREDITS}.`);
  expect(html).toContain('Buy credits to create the 3D model');
  expect(html).toContain('/credits?next');
});

it('builds as before when the balance covers the quote', () => {
  const html = markup(true, 500, { rate: EUR });
  expect(html).toContain(`Create 3D model · ${RENDER_CREDITS} credits`);
  expect(checkout(html).label).toBeUndefined();
});

it('says "one more" when the pack makes exactly two models', () => {
  const html = markup(true, 0, {
    rate: EUR,
    quality: 'high',
    qualityCredits: { ...BUILD_QUALITY_CREDITS, high: PAYG.min / 2 },
  });
  expect(html).toContain('enough for this model and one more. They never expire.');
});

it('asks for credits only when the button sells credits', () => {
  const body = paygCheckoutBody({
    credits: 1000,
    rate: EUR,
    next: '/r/preview',
    inlineQuality: 'low',
  });
  expect(body).not.toHaveProperty('build');
});

const afterPaying = (
  status: 'preview_ready' | 'rendering',
  balance: number,
  checkoutState: { confirmed: never; isStartingModel: boolean },
) =>
  renderToStaticMarkup(
    createElement(
      QueryClientProvider,
      { client: new QueryClient() },
      createElement(RenderView, {
        initial: { ...preview, status },
        edits: [],
        now: 0,
        signedIn: true,
        balance,
        owner: true,
        packs: { variant: 'control', rate: EUR },
        checkout: {
          status: 'success',
          sessionId: 'cs_test_1',
          isForModel: true,
          ...checkoutState,
        },
      }),
    ),
  );
const confirmed = { issued_credits: 1000 } as never;

it('tells the owner what happened after paying, from the confirmed purchase only', () => {
  page.locale = 'en';
  const html = afterPaying('preview_ready', 1000, { confirmed, isStartingModel: false });
  expect(html).toContain('1,000 credits added.');
  expect(html).toContain(`Create 3D model · ${RENDER_CREDITS} credits`);
});

it('shows the paid model building, with the purchase confirmed and nothing to press', () => {
  page.locale = 'en';
  const html = afterPaying('rendering', 965, { confirmed, isStartingModel: false });
  expect(html).toContain('1,000 credits added.');
  expect(html).toContain('Building your 3D model');
  expect(html).not.toContain('Create 3D model');
});

it.each([
  ['before the credits arrive', 0, null as never],
  ['once they have', 1000, confirmed],
])('waits for the paid model and sells nothing meanwhile, %s', (_, balance, purchase) => {
  page.locale = 'en';
  const html = afterPaying('preview_ready', balance, {
    confirmed: purchase,
    isStartingModel: true,
  });
  expect(html).toContain('Starting your 3D model');
  expect(html).not.toContain('Build the 3D model only when');
  expect(html).not.toContain('Create 3D model');
  expect(checkout(html).label).toBeUndefined();
  expect(html).not.toContain('Other amounts');
});
