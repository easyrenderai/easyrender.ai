import { expect, test } from '@playwright/test';
import en from '../messages/en.json' with { type: 'json' };
import es from '../messages/es.json' with { type: 'json' };
import { APP_ORIGIN } from './paid-flow/endpoints';
import { productPhoto } from './paid-flow/png';

// The home: the uploader is in the hero, in the first screen on a phone and on a desktop, and a
// photo chosen there starts a preview and opens it, as on /try.
const HOMES = [
  { path: '/', copy: en },
  { path: '/es', copy: es },
];

for (const { path, copy } of HOMES) {
  test(`${path} shows the uploader without scrolling and never scrolls sideways`, async ({
    page,
  }) => {
    for (const viewport of [
      { width: 375, height: 812 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto(`${APP_ORIGIN}${path}`, { waitUntil: 'domcontentloaded' });
      const hero = page.locator('#try');
      await expect(
        hero.getByRole('button', { name: copy.PromptBar.startPreview, exact: true }),
      ).toBeInViewport({ ratio: 1 });
      await expect(hero.getByText(copy.PromptBar.tryNote)).toBeInViewport({ ratio: 1 });
      for (const example of await hero.locator('a[href^="/r/"]').all())
        await expect(example).toBeInViewport({ ratio: 1 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    }
  });
}

test('a photo uploaded on the Spanish home opens its preview in Spanish', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto(`${APP_ORIGIN}/es`);
  await page.locator('#try input[type="file"]').setInputFiles({
    name: 'mesa.png',
    mimeType: 'image/png',
    buffer: productPhoto(),
  });
  await page.waitForURL(/\/r\/[a-z0-9]+/i, { timeout: 60_000 });
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByText('Vista previa lista').first()).toBeVisible({ timeout: 90_000 });
});

test('a file that is not a photo says so in the hero and keeps the button', async ({ page }) => {
  await page.goto(`${APP_ORIGIN}/es`);
  const hero = page.locator('#try');
  // `next dev` paints before it hydrates, so the first choice can be lost: choose it again.
  await expect(async () => {
    await hero.locator('input[type="file"]').setInputFiles({
      name: 'notas.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('no es una foto'),
    });
    await expect(hero.getByRole('alert')).toContainText(es.PromptBar.errors.type, {
      timeout: 2_000,
    });
  }).toPass();
  await expect(
    hero.getByRole('button', { name: es.PromptBar.startPreview, exact: true }),
  ).toBeEnabled();
});
