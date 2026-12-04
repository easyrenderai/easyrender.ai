import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

// The render page's viewer and tools: the wheel scrolls the page unless the owner means to zoom,
// the rating card sits under the tools, and a model whose file does not state its shine shows no
// roughness or metalness numbers until a finish is chosen.
test('render page: wheel scrolls the page, tools come before the rating, no made-up shine', async ({
  page,
  context,
}) => {
  test.setTimeout(180_000);
  const signup = await context.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: { origin: APP_ORIGIN },
    data: {
      name: 'Viewer polish',
      email: `viewer-polish-${crypto.randomUUID()}@example.invalid`,
      password: 'viewer-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  const id = execFileSync('bun', ['e2e/seed-viewer-polish.ts', user.id], {
    encoding: 'utf8',
    env: process.env,
  });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(`${APP_ORIGIN}/r/${id}`);
  const viewer = page.locator('model-viewer');
  await expect(viewer).toBeVisible({ timeout: 45_000 });

  // The rating comes after Materials, Size and Use it, so the tools stay near the model.
  const tools = await page.getByRole('tab', { name: 'Materials' }).boundingBox();
  const rating = await page
    .getByRole('heading', { name: 'How did your 3D model turn out?' })
    .boundingBox();
  expect(tools && rating && rating.y > tools.y).toBe(true);

  // No made-up numbers: sliders appear once a finish is chosen, with that finish's values.
  await expect(page.getByRole('button', { name: 'Wood', exact: true })).toBeVisible({
    timeout: 30_000,
  });
  await expect(page.getByText('Roughness')).toHaveCount(0);
  await page.getByRole('button', { name: 'Wood', exact: true }).click();
  await expect(page.getByText('Roughness')).toBeVisible();
  await expect(page.getByText('0.65')).toBeVisible();

  // Wheel over the viewer scrolls the page; the camera does not move.
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(viewer).toBeVisible();
  // The camera has no real distance until the model is drawn.
  await expect
    .poll(() => viewer.evaluate((element) => (element as unknown as { loaded: boolean }).loaded), {
      timeout: 60_000,
    })
    .toBe(true);
  const scroller = await page.evaluateHandle(() => {
    let best: Element = document.scrollingElement ?? document.documentElement;
    let size = best.scrollHeight - best.clientHeight;
    for (const element of document.querySelectorAll('*')) {
      const overflow = getComputedStyle(element).overflowY;
      const extra = element.scrollHeight - element.clientHeight;
      if (/(auto|scroll)/.test(overflow) && extra > size) {
        best = element;
        size = extra;
      }
    }
    return best;
  });
  const radius = () =>
    viewer.evaluate((element) => {
      const orbit = (
        element as unknown as { getCameraOrbit(): { radius: number } }
      ).getCameraOrbit();
      return Number(orbit.radius.toFixed(3));
    });
  // Choosing a finish above scrolled the page; start from the top so the pointer is over the viewer.
  await scroller.evaluate((element) => {
    element.scrollTop = 0;
  });
  const box = await viewer.boundingBox();
  if (!box) throw new Error('viewer has no box');
  const startRadius = await radius();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.wheel(0, 400);
  await expect.poll(() => scroller.evaluate((element) => element.scrollTop)).toBeGreaterThan(100);
  expect(await radius()).toBe(startRadius);

  // With ctrl held the wheel zooms the model, and the page stays where it is.
  await scroller.evaluate((element) => {
    element.scrollTop = 0;
  });
  await page.keyboard.down('Control');
  await page.mouse.wheel(0, -300);
  await page.keyboard.up('Control');
  await expect.poll(radius).toBeLessThan(startRadius);
  expect(await scroller.evaluate((element) => element.scrollTop)).toBe(0);

  // A saved size shows in the history without a reload.
  await page.getByRole('tab', { name: 'Size' }).click();
  await page.getByLabel('Width (cm)').fill('60');
  await page.getByRole('button', { name: 'Save size' }).click();
  await expect(page.getByText('Size saved')).toBeVisible();
  await expect(page.getByText('Size changed')).toBeVisible();
});
