import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => '/',
}));
vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: () => Object.assign((key: string) => key, { rich: (key: string) => key }),
}));
vi.mock('@/lib/analytics/browser', () => ({
  captureBrowser: vi.fn(),
  attribution: () => ({}),
  attributionHeaders: () => ({}),
  observeRender: vi.fn(),
  captureSignup: vi.fn(),
}));
vi.mock('@/lib/auth-client', () => ({ authClient: {} }));
vi.mock('@/components/analytics', () => ({ cookiesPath: () => '/cookies' }));
vi.mock('@/components/use-viewer', () => ({ useViewer: () => ({ data: undefined }) }));

import { AuthFields } from '@/components/auth-fields';
import { PromptBar } from '@/components/prompt-bar';

it('offers existing examples directly without requiring an account or a generation', () => {
  const html = renderToStaticMarkup(createElement(PromptBar, {}));
  expect(html).toContain('href="/r/demo-swivel-chair"');
  expect(html).not.toContain('demo-armchair');
  expect(html).toContain('startPreview');
  expect(html).toContain('tryNote');
  expect(html).not.toContain('name="name"');
});

it('only asks for email and password during email registration', () => {
  const html = renderToStaticMarkup(
    createElement(AuthFields, {
      mode: 'sign-up',
      onDone: () => {},
      callbackURL: () => '/r/example',
    }),
  );
  expect(html).toContain('name="email"');
  expect(html).toContain('name="password"');
  expect(html).not.toContain('name="name"');
});

it('offers an unticked way to refuse feedback emails at sign-up, and nothing at sign-in', () => {
  const form = (mode: 'sign-up' | 'sign-in') =>
    renderToStaticMarkup(
      createElement(AuthFields, { mode, onDone: () => {}, callbackURL: () => '/r/example' }),
    );
  const html = form('sign-up');
  expect(html).toContain('role="checkbox" aria-checked="false"');
  expect(html).toContain('feedbackOptOut');
  // It applies to both ways to sign up, so it comes before the first of them.
  expect(html.indexOf('role="checkbox"')).toBeLessThan(html.indexOf('google'));
  expect(form('sign-in')).not.toContain('role="checkbox"');
});
