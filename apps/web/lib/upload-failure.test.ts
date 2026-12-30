import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const ui = vi.hoisted(() => ({
  choose: null as ((event: unknown) => void) | null,
  push: vi.fn(),
  prepare: vi.fn(),
}));
const sdk = vi.hoisted(() => ({ init: vi.fn(), capture: vi.fn() }));
vi.mock('posthog-js', () => {
  sdk.init.mockReturnValue(sdk);
  return { default: sdk };
});
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: ui.push }),
  usePathname: () => '/try',
}));
vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: () => (key: string) => key,
}));
vi.mock('@/lib/prepare-image', () => ({ prepare: ui.prepare }));
// The page's file input, kept so a test can choose a photo the way a visitor does.
vi.mock('@/components/ui/input', () => ({
  Input: (props: { onChange: (event: unknown) => void }) => {
    ui.choose = props.onChange;
    return null;
  },
}));

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_POSTHOG_KEY', 'phc_localtest');
  vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 Chrome/130.0' });
  const location = new URL('https://easyrender.ai/try');
  vi.stubGlobal('location', location);
  vi.stubGlobal('window', { location });
  vi.stubGlobal('document', {
    cookie: '',
    referrer: '',
    documentElement: { dataset: {}, setAttribute: () => {}, removeAttribute: () => {} },
    querySelector: () => null,
  });
  ui.prepare.mockResolvedValue(new Blob(['photo']));
});
afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const photo = (type = 'image/jpeg') => new File(['x'], 'Marta Ruiz sofa.jpg', { type });
const refusal = (status: number, body: unknown) =>
  vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

/** Chooses a photo on the try page and returns the upload failures that reached PostHog. */
async function failuresAfterChoosing(file: File, isMeasuringAllowed = true, props = {}) {
  const { PromptBar } = await import('@/components/prompt-bar');
  const { setBrowserTools } = await import('@/lib/analytics/browser');
  await setBrowserTools(isMeasuringAllowed, false);
  renderToStaticMarkup(createElement(PromptBar, props));
  ui.choose?.({ target: { files: [file] } });
  await vi
    .waitFor(() => expect(ui.push.mock.calls.length + failures().length).toBeGreaterThan(0), {
      timeout: 300,
    })
    .catch(() => {});
  return failures();
}
const failures = () =>
  sdk.capture.mock.calls
    .filter(([event]) => event === 'photo_upload_failed')
    .map(([, properties]) => properties as Record<string, unknown>);

it('reports a photo of a type the page does not take', async () => {
  expect(await failuresAfterChoosing(photo('image/heic'))).toEqual([
    expect.objectContaining({ source: 'try', photo_origin: 'file', reason: 'file_type' }),
  ]);
});

it('says when the upload was on the image-to-3D page', async () => {
  vi.stubGlobal('fetch', refusal(500, {}));
  const onPage = { source: 'image_to_3d' };
  expect(await failuresAfterChoosing(photo(), true, onPage)).toEqual([
    expect.objectContaining({ source: 'image_to_3d', reason: 'server' }),
  ]);
  expect(sdk.capture).toHaveBeenCalledWith(
    'photo_selected',
    expect.objectContaining({ source: 'image_to_3d', photo_origin: 'file' }),
  );
});

it('reports a photo the browser cannot open', async () => {
  ui.prepare.mockRejectedValue(new Error('decode'));
  expect(await failuresAfterChoosing(photo())).toEqual([
    expect.objectContaining({ reason: 'unreadable' }),
  ]);
});

it.each([
  ['preview_limit', 'daily_limit'],
  ['photo_too_small', 'too_small'],
  ['adult_content', 'not_accepted'],
  ['bot_detected', 'bot_check'],
  ['something_new', 'server'],
])('reports a refusal with code %s as %s', async (code, reason) => {
  vi.stubGlobal('fetch', refusal(422, { code, error: 'A message for the visitor' }));
  expect(await failuresAfterChoosing(photo())).toEqual([expect.objectContaining({ reason })]);
});

it('reports an upload that never got an answer', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
  expect(await failuresAfterChoosing(photo())).toEqual([
    expect.objectContaining({ reason: 'network' }),
  ]);
});

it('never sends the file name or the server message', async () => {
  vi.stubGlobal('fetch', refusal(500, { error: 'A message for the visitor' }));
  const sent = JSON.stringify(await failuresAfterChoosing(photo()));
  expect(sent).toContain('"reason":"server"');
  expect(sent).not.toContain('Marta');
  expect(sent).not.toContain('A message');
});

it('reports nothing when the preview starts, or without permission to measure', async () => {
  vi.stubGlobal('fetch', refusal(201, { id: 'render_1', status: 'drafting' }));
  expect(await failuresAfterChoosing(photo())).toEqual([]);
  expect(ui.push).toHaveBeenCalledWith('/r/render_1');
  expect(await failuresAfterChoosing(photo('image/heic'), false)).toEqual([]);
});
