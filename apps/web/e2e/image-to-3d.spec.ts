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

test('a language whose copy is not reviewed answers 404', async ({ page }) => {
  const response = await page.goto(`${APP_ORIGIN}/de/bild-zu-3d-modell`);
  expect(response?.status()).toBe(404);
});
