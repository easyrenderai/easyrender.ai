import { readFile } from 'node:fs/promises';
import { displayPricing } from '@easyrender/harness/pricing';
import { expect, type Locator, type Page, test } from '@playwright/test';
import { LOCALES } from '../../i18n/config';
import { APP_ORIGIN, MOCK_ORIGIN } from './endpoints';
import { productPhoto } from './png';
import type { MockRequest } from './replicate-mock';

// One visitor walks the whole paid journey against the real app: upload a photo, see the free
// preview, sign up, buy credits through the dev checkout, build the 3D model and download it.
// Only Replicate is a stand-in (see replicate-mock.ts); the database, auth, credits ledger,
// storage and polling are the real code paths.
const app = APP_ORIGIN;
const mock = MOCK_ORIGIN;

const GLB_MAGIC = 'glTF';

async function mockRequests(): Promise<MockRequest[]> {
  return (await fetch(`${mock}/__requests`)).json();
}

async function balanceOf(page: Page): Promise<number> {
  const response = await page.request.get(`${app}/api/renders`);
  expect(response.ok()).toBe(true);
  return ((await response.json()) as { balance: number }).balance;
}

test('a visitor signs up, previews, pays, builds and downloads a 3D model', async ({
  page,
}, testInfo) => {
  test.setTimeout(240_000);
  await fetch(`${mock}/__reset`);

  // 1. Upload on the try page: choosing the photo starts the free preview, still anonymous.
  await page.goto(`${app}/try`);
  await page.locator('input[type="file"]').first().setInputFiles({
    name: 'mug.png',
    mimeType: 'image/png',
    buffer: productPhoto(),
  });
  await page.waitForURL(/\/r\/[a-z0-9]+/i, { timeout: 60_000 });
  const renderId = new URL(page.url()).pathname.split('/').pop() as string;

  // 2. The preview (the angle sheet) arrives from the provider through the app's polling.
  await expect(page.getByText('Preview ready').first()).toBeVisible({ timeout: 90_000 });
  const preview = await page.request.get(`${app}/api/renders/${renderId}/preview`);
  expect(preview.status()).toBe(200);
  expect(preview.headers()['content-type']).toContain('image/');
  let seen = await mockRequests();
  expect(seen.filter((request) => request.method === 'POST')).toHaveLength(1);
  await page.screenshot({ path: testInfo.outputPath('1-preview.png') });

  // 3. Seeing the views needs an account. On a phone the button shows without scrolling, and one panel
  // opens over the same page, no sign-up route.
  const seeViews = page.getByRole('button', { name: 'See all nine views' });
  const desktop = page.viewportSize() as { width: number; height: number };
  for (const phone of [
    { width: 375, height: 812 },
    { width: 360, height: 640 },
  ]) {
    await page.setViewportSize(phone);
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(seeViews).toBeInViewport({ ratio: 1 });
  }
  await page.setViewportSize(desktop);
  await seeViews.click();
  const panel = page.getByRole('dialog');
  await expect(panel).toBeVisible();
  await expect(panel).toContainText('Free account, no card');
  await page.screenshot({ path: testInfo.outputPath('1b-save-panel.png'), animations: 'disabled' });
  await panel
    .getByLabel('Email', { exact: true })
    .fill(`paid-flow-${crypto.randomUUID()}@example.invalid`);
  await panel.getByLabel('Password').fill('paid-flow-password-123');
  await panel.getByRole('button', { name: 'Create account', exact: true }).click();
  await expect(panel).toBeHidden({ timeout: 60_000 });
  expect(page.url()).toBe(`${app}/r/${renderId}`);
  await expect.poll(() => balanceOf(page), { timeout: 15_000 }).toBe(0);
  // The preview now belongs to the account: it is in the owner's list.
  const owned = (await (await page.request.get(`${app}/api/renders`)).json()) as {
    renders: { id: string }[];
  };
  expect(owned.renders.map((render) => render.id)).toContain(renderId);

  // On a phone every pack fits inside its own button, in the six languages.
  await page.setViewportSize({ width: 375, height: 812 });
  for (const locale of LOCALES) {
    await page.goto(`${app}/r/${renderId}?locale=${locale}`);
    const prices = page.locator('[id^="payg-price-"]');
    // The button that sells the model fits the phone with its price, whatever the language.
    await expect(page.locator('button[aria-controls="build-packs"]')).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, locale).toBeLessThanOrEqual(0);
    // `next dev` paints the button before it is interactive: press it until the packs open.
    await expect(async () => {
      if ((await prices.count()) === 0)
        await page.locator('button[aria-controls="build-packs"]').click();
      await expect(prices).toHaveCount(4, { timeout: 2_000 });
    }).toPass({ timeout: 30_000 });
    const spilling = await prices.evaluateAll((all) =>
      all
        .map((price) => price.parentElement as HTMLElement)
        .filter((button) => {
          const box = button.getBoundingClientRect();
          return [...button.children].some((child) => {
            const { left, right } = child.getBoundingClientRect();
            return left < box.left || right > box.right;
          });
        })
        .map((button) => button.textContent),
    );
    expect(spilling, locale).toEqual([]);
  }
  // On a phone that button comes right after the sheet, before the tools that correct it.
  await page.goto(`${app}/r/${renderId}?locale=en`);
  const buy = page.getByRole('button', { name: /^Create my 3D model for / });
  await expect(buy).toHaveCount(1);
  const top = async (target: Locator) => ((await target.boundingBox()) as { y: number }).y;
  const buyTop = await top(buy);
  expect(buyTop).toBeGreaterThan(await top(page.getByText('Generated views', { exact: true })));
  expect(buyTop).toBeLessThan(await top(page.getByRole('button', { name: 'Fix one view' })));
  // On a laptop it is on screen on arrival, without scrolling.
  await page.setViewportSize(desktop);
  await page.goto(`${app}/r/${renderId}?locale=en`);
  await expect(buy).toBeInViewport({ ratio: 1 });

  // 4. No credits yet. The other packs open under the button and the chosen one can be bought there.
  const { payg, creditPrice } = displayPricing('control', 'usd');
  const otherAmounts = page.getByRole('button', { name: 'Other amounts' });
  const pack = payg.presets.at(-1) as number;
  const packText = new Intl.NumberFormat('en-US').format(pack);
  const preset = page.getByRole('button', { name: packText, exact: true });
  // `next dev` paints the page before it is interactive: press until the packs are open.
  await expect(async () => {
    if ((await otherAmounts.getAttribute('aria-expanded')) !== 'true') await otherAmounts.click();
    await expect(preset).toBeVisible({ timeout: 2_000 });
  }).toPass({ timeout: 30_000 });
  await preset.click();
  await expect(preset).toHaveAttribute('aria-pressed', 'true');
  await expect(
    page.getByRole('button', { name: `Buy ${packText} credits`, exact: true }),
  ).toBeEnabled();
  await page.screenshot({ path: testInfo.outputPath('1c-packs-inline.png') });
  await otherAmounts.click();
  await expect(preset).toBeHidden();

  // The button itself says the price and goes to checkout in one press, for the smallest pack.
  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(payg.min * creditPrice);
  await expect(
    page.getByText(`One payment of ${price} gets you ${payg.min} credits`, { exact: false }),
  ).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('1d-one-press.png') });
  const [asked] = await Promise.all([
    page.waitForRequest((request) => new URL(request.url()).pathname === '/api/checkout'),
    page.getByRole('button', { name: `Create my 3D model for ${price}`, exact: true }).click(),
  ]);
  expect(asked.postDataJSON()).toMatchObject({
    plan: 'payg',
    credits: payg.min,
    next: `/r/${renderId}`,
    inline: true,
    quality: 'low',
    build: true,
  });
  // The dev checkout grants the credits, starts the model and redirects back to this render, as the
  // webhook and Stripe would.
  await page.waitForURL(`${app}/r/${renderId}?purchase=success`, { timeout: 60_000 });

  // 5. That press was the only one: the model is already building, and there is nothing to press.
  await expect(page.getByText('Building 3D model').first()).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole('button', { name: /^Create (my )?3D model/ })).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath('1e-after-paying.png') });

  // 6. The model arrives and the owner can download it.
  const download = page.getByRole('link', { name: 'Download GLB' });
  await expect(download).toBeVisible({ timeout: 120_000 });
  const [saved] = await Promise.all([page.waitForEvent('download'), download.click()]);
  const file = testInfo.outputPath('model.glb');
  await saved.saveAs(file);
  const bytes = await readFile(file);
  expect(bytes.subarray(0, 4).toString('ascii')).toBe(GLB_MAGIC);
  expect(bytes.length).toBeGreaterThan(20_000);
  await page.screenshot({ path: testInfo.outputPath('2-ready.png') });

  // 7. What was charged and what was sent to the provider.
  const view = (await (await page.request.get(`${app}/api/renders/${renderId}`)).json()) as {
    status: string;
    hasModel: boolean;
    credits: number;
    renderCredits: number;
  };
  expect(view).toMatchObject({ status: 'ready', hasModel: true });
  expect(view.credits).toBe(view.renderCredits);
  expect(await balanceOf(page)).toBe(payg.min - view.renderCredits);
  seen = await mockRequests();
  const started = seen.filter((request) => request.method === 'POST');
  // One sheet for the preview, one build, and the build got the photo plus the nine sheet views.
  expect(started.map((request) => request.kind)).toEqual(['sheet', 'build']);
  expect(started[1]?.imageCount).toBe(10);
});
