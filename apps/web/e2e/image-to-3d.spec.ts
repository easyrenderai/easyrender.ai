import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';
import { productPhoto } from './paid-flow/png';

// The public image-to-3D page: the uploader is in the first screen, on a phone and on a desktop,
// and a photo chosen there starts a preview and opens it, as on /try.
const PAGES = [
  { path: '/image-to-3d', upload: 'Upload a photo' },
  { path: '/es/imagen-a-3d', upload: 'Subir una foto' },
];

for (const { path, upload } of PAGES) {
  test(`${path} shows the uploader without scrolling and never scrolls sideways`, async ({
    page,
  }) => {
    for (const viewport of [
      { width: 375, height: 667 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto(`${APP_ORIGIN}${path}`, { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('button', { name: upload })).toBeInViewport({ ratio: 1 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    }
  });
}

test('a photo uploaded on the page starts a preview and opens it', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto(`${APP_ORIGIN}/es/imagen-a-3d`);
  await page.locator('input[type="file"]').first().setInputFiles({
    name: 'mesa.png',
    mimeType: 'image/png',
    buffer: productPhoto(),
  });
  await page.waitForURL(/\/r\/[a-z0-9]+/i, { timeout: 60_000 });
  await expect(page.getByText('Vista previa lista').first()).toBeVisible({ timeout: 90_000 });
});

test('the preview stays in Spanish when the page is left before its viewer call answers', async ({
  page,
}) => {
  test.setTimeout(120_000);
  // The call that saves the language never answers, as on a slow phone.
  await page.route('**/api/viewer*', () => {});
  await page.goto(`${APP_ORIGIN}/es/imagen-a-3d`);
  await page.locator('input[type="file"]').first().setInputFiles({
    name: 'mesa.png',
    mimeType: 'image/png',
    buffer: productPhoto(),
  });
  await page.waitForURL(/\/r\/[a-z0-9]+/i, { timeout: 60_000 });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByText('Vista previa lista').first()).toBeVisible({ timeout: 60_000 });
});

test('a slow answer to a call of the page does not take the preview away from its visitor', async ({
  page,
}) => {
  test.setTimeout(120_000);
  // A first visit: the viewer call leaves with no cookie, and its answer lands once the preview
  // exists but before the page opens it, as on a busy phone. It must not change who the visitor is.
  const answers: Array<() => Promise<void>> = [];
  await page.route('**/api/viewer*', async (route) => {
    const { cookie: _, ...headers } = route.request().headers();
    const response = await fetch(route.request().url(), { headers });
    const body = await response.text();
    const cookies = response.headers.getSetCookie().join('\n');
    answers.push(() =>
      route
        .fulfill({
          status: response.status,
          contentType: 'application/json',
          headers: cookies ? { 'set-cookie': cookies } : {},
          body,
        })
        .catch(() => undefined),
    );
  });
  await page.route('**/api/renders', async (route) => {
    const response = await route.fetch();
    await expect.poll(() => answers.length).toBeGreaterThan(0);
    for (const answer of answers) await answer();
    await route.fulfill({ response });
  });
  const region = page.waitForResponse('**/api/privacy-region*');
  await page.goto(`${APP_ORIGIN}/es/imagen-a-3d`);
  await region;
  await page.locator('input[type="file"]').first().setInputFiles({
    name: 'mesa.png',
    mimeType: 'image/png',
    buffer: productPhoto(),
  });
  await page.waitForURL(/\/r\/[a-z0-9]+/i, { timeout: 60_000 });
  await expect(page.getByText('Vista previa lista').first()).toBeVisible({ timeout: 60_000 });
});

test('a language whose copy is not reviewed answers 404', async ({ page }) => {
  const response = await page.goto(`${APP_ORIGIN}/de/bild-zu-3d-modell`);
  expect(response?.status()).toBe(404);
});
