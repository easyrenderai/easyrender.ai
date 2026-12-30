import { createElement } from 'react';
import { renderToReadableStream } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import en from '../messages/en.json';

vi.mock('next-intl/server', async () => {
  const { createTranslator } = await import('next-intl');
  return {
    getLocale: async () => 'en',
    getMessages: async () => en,
    setRequestLocale: () => {},
    getTranslations: async (input: string | { namespace: string }) =>
      createTranslator({
        locale: 'en',
        messages: en,
        namespace: (typeof input === 'string' ? input : input.namespace) as never,
      }),
  };
});
vi.mock('next/navigation', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/navigation')>()),
  usePathname: () => '/',
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: () => {}, replace: () => {}, refresh: () => {}, prefetch: () => {} }),
}));

import NotFound from '@/app/not-found';

// Next.js draws the 404 page with the root layout removed when a POST carries a malformed Server
// Action id, so everything the page needs has to come from the page itself (issue #539). `next dev`
// refuses such an id earlier, so this cannot be a browser test.
it('draws the 404 page with no root layout around it', async () => {
  const errors: unknown[] = [];
  const stream = await renderToReadableStream(createElement(NotFound), {
    onError: (error) => void errors.push(error),
  });
  await stream.allReady;
  const html = await new Response(stream).text();
  expect(errors).toEqual([]);
  expect(html).toContain('Page not found');
  expect(html).toContain('Go to the home page');
});
