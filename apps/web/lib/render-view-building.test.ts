import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
  usePathname: () => '/r/preview',
}));
vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useFormatter: () => ({ number: String, dateTime: String }),
  useTranslations: () =>
    Object.assign((key: string) => key, { rich: (key: string) => key, has: () => true }),
}));
vi.mock('@/lib/analytics/browser', () => ({
  captureBrowser: vi.fn(),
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
  RenderDetail: ({
    isReviewingAngles,
    angles,
  }: {
    isReviewingAngles?: boolean;
    angles?: React.ReactNode;
  }) =>
    createElement('div', { 'data-angles-in-middle': String(Boolean(isReviewingAngles)) }, angles),
}));

import { RenderView } from '@/components/render-view';

const render = {
  id: 'building',
  status: 'rendering',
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
  credits: 35,
  renderCredits: 80,
  qualityCredits: { low: 80, medium: 140, high: 200 },
  buildQuality: 'low',
  rebuildRefundCredits: 0,
  sheetCredits: 50,
  upscaleCredits: 10,
  canUpscale: false,
  isPublic: false,
  source: 'web',
  createdAt: '2026-11-25T00:00:00.000Z',
} as const;

function markup(status: string) {
  return renderToStaticMarkup(
    createElement(
      QueryClientProvider,
      { client: new QueryClient() },
      createElement(RenderView, {
        initial: { ...render, status } as never,
        edits: [],
        now: 0,
        signedIn: true,
        balance: 500,
        owner: true,
      }),
    ),
  );
}

// While the model builds the middle column had only a status line: the approved angles were in the
// drawer, which is hidden below 1280px. They now stay in the middle until the model is there.
it('keeps the approved angles in the middle column while the 3D model builds', () => {
  expect(markup('rendering')).toContain('data-angles-in-middle="true"');
});

it('moves the angles out of the middle once the model is ready', () => {
  expect(markup('ready')).toContain('data-angles-in-middle="false"');
});
