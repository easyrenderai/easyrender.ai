import { execFileSync } from 'node:child_process';
import { expect, type Page, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

// A browser with GPU acceleration off or crashed has no WebGL. Google's <model-viewer> still
// reports the model as loaded there and draws nothing, so the box has to say why it is empty.
const base = process.env.QA_BASE_URL || APP_ORIGIN;
const MESSAGE = '3D graphics (WebGL) are turned off in this browser.';
const HINT = 'Try another browser or device.';

// `next dev` compiles each of these pages on its first visit, which takes long on a CI runner.
test.setTimeout(180_000);

test.use({ launchOptions: { args: ['--disable-gpu', '--disable-3d-apis'] } });

function modelRequests(page: Page) {
  const urls: string[] = [];
  page.on('request', (request) => {
    if (/\.glb(\?|$)/.test(request.url())) urls.push(request.url());
  });
  return urls;
}

// The library registers its element as soon as it runs, so this is false until it is downloaded.
const hasLibrary = (page: Page) =>
  page.evaluate(() => customElements.get('model-viewer') !== undefined);

for (const width of [375, 1440]) {
  test(`a model page says why the viewer is empty, ${width}px`, async ({ page }) => {
    const requests = modelRequests(page);
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${base}/r/demo-vase`, { waitUntil: 'domcontentloaded' });
    await expect(page.getByText(MESSAGE)).toBeVisible();
    await expect(page.getByText(HINT)).toBeVisible();
    await expect(page.getByText('Loading 3D model…')).toHaveCount(0);
    await expect(page.locator('[aria-busy="true"]')).toHaveCount(0);
    await expect(page.locator('model-viewer')).toHaveCount(0);
    expect(requests).toEqual([]);
    expect(await hasLibrary(page)).toBe(false);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('the message fits a gallery tile without covering its photo or label', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const locale of ['en', 'es', 'de', 'fr', 'it', 'pt']) {
    await page.goto(`${base}/explore?locale=${locale}`, { waitUntil: 'domcontentloaded' });
    const tile = page.locator('a[href="/r/demo-clay-vase"]');
    await tile.scrollIntoViewIfNeeded();
    const message = tile.getByText('WebGL');
    await expect(message).toBeVisible();
    const text = await message.boundingBox();
    const photo = await tile.locator('img').boundingBox();
    const label = await tile.locator('[data-slot="badge"]').boundingBox();
    if (!text || !photo || !label) throw new Error('tile is not laid out');
    expect(text.y, `${locale}: label`).toBeGreaterThanOrEqual(label.y + label.height);
    expect(text.y + text.height, `${locale}: photo`).toBeLessThanOrEqual(photo.y);
  }
});

test('a guide keeps the still picture of its model, with nothing on top', async ({ page }) => {
  const requests = modelRequests(page);
  await page.goto(`${base}/image-to-3d`, { waitUntil: 'domcontentloaded' });
  const box = page.locator('div.aspect-square:has(> img)').first();
  await box.scrollIntoViewIfNeeded();
  await expect(box.getByText('Loading 3D model…')).toHaveCount(0);
  await expect(box.locator('img')).toHaveCSS('opacity', '1');
  await expect(box).toHaveText('');
  expect(requests).toEqual([]);
});

test.describe('on a phone', () => {
  test.use({
    userAgent:
      'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Mobile Safari/537.36',
  });

  test('the AR page still answers its button', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${base}/ar/demo-vase`, { waitUntil: 'domcontentloaded' });
    await expect(page.getByText(MESSAGE)).toBeVisible();
    await page.getByRole('button', { name: 'View in your room' }).click();
    await expect(page.getByText('AR is not available on this device.')).toBeVisible();
  });
});

test('the owner can still download, edit and rate the model', async ({ page, context }) => {
  const signup = await context.request.post(`${base}/api/auth/sign-up/email`, {
    headers: { origin: base },
    data: {
      name: 'No WebGL',
      email: `no-webgl-${crypto.randomUUID()}@example.invalid`,
      password: 'viewer-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  const id = execFileSync('bun', ['e2e/seed-viewer-polish.ts', user.id], {
    encoding: 'utf8',
    env: process.env,
  });
  await page.goto(`${base}/r/${id}`, { waitUntil: 'domcontentloaded' });
  await expect(page.getByText(MESSAGE)).toBeVisible();

  const glb = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download GLB' }).click();
  expect((await glb).suggestedFilename()).toMatch(/\.glb$/);
  const usdz = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Other formats' }).click();
  await page.getByRole('menuitem', { name: /USDZ/ }).click();
  expect((await usdz).suggestedFilename()).toMatch(/\.usdz$/);

  await expect(page.getByRole('button', { name: 'Wood', exact: true })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'How did your 3D model turn out?' }),
  ).toBeVisible();
});

test('the viewer a shop frames says why it is empty', async ({ page }) => {
  await page.goto(`${base}/embed/demo-vase`);
  await expect(page.getByRole('alert')).toHaveText(MESSAGE);
  await expect(page.locator('model-viewer')).toHaveCount(0);
});

test('the Library says why the 3D side of a tile is empty', async ({ page, context }) => {
  const signup = await context.request.post(`${base}/api/auth/sign-up/email`, {
    headers: { origin: base },
    data: {
      name: 'No WebGL Library',
      email: `no-webgl-library-${crypto.randomUUID()}@example.invalid`,
      password: 'viewer-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  execFileSync('bun', ['e2e/seed-library-tidy.ts', user.id], { env: process.env });
  await page.goto(`${base}/library`);
  await expect(page.locator('figure').getByText(MESSAGE).first()).toBeVisible();
  await expect(page.locator('model-viewer')).toHaveCount(0);
  await page.screenshot({ path: test.info().outputPath('library.png') });
});
