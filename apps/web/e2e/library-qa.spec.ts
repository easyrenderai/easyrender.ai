import { execFileSync } from 'node:child_process';
import { expect, type Locator, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

test.setTimeout(120_000);

// A breakpoint/hydration change can remount a card while scrolling; measure the current DOM.
async function expectActionClickable(action: Locator) {
  await expect(async () => {
    await action.scrollIntoViewIfNeeded();
    expect(
      await action.evaluate((node) => {
        const rect = node.getBoundingClientRect();
        return [rect.left + 4, rect.right - 4].every((x) =>
          node.contains(document.elementFromPoint(x, rect.top + rect.height / 2)),
        );
      }),
    ).toBe(true);
  }).toPass({ timeout: 15_000 });
}

test.beforeEach(async ({ page, context }) => {
  const signup = await context.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: {
      origin: APP_ORIGIN,
      'x-forwarded-for': `127.0.0.${Math.floor(Math.random() * 200) + 10}`,
    },
    data: {
      name: 'Library QA',
      email: `library-qa-${crypto.randomUUID()}@example.invalid`,
      password: 'library-qa-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  execFileSync('bun', ['e2e/seed-library-tidy.ts', user.id], { env: process.env });
  await page.setViewportSize({ width: 1888, height: 951 });
  await page.goto(`${APP_ORIGIN}/library`);
  await expect(page.locator('figure').first()).toBeVisible();
});

test('failed cards remain visible in All and in the Failed filter with Retry', async ({ page }) => {
  const failed = page.locator('figure').filter({ hasText: 'Failed vase' });
  await expect(failed).toBeVisible();
  await expect(failed.getByRole('button', { name: 'Retry', exact: true })).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Library' })
    .getByRole('button', { name: /^Failed/ })
    .click();
  await expect(page.locator('figure')).toHaveCount(2);
});

test('desktop filters have width and receive clicks, and remain usable after collapse and resize', async ({
  page,
}, testInfo) => {
  for (const width of [1888, 1248, 1920, 500, 1888]) {
    await page.setViewportSize({ width, height: 951 });
    if (width === 500) {
      await expect(page.getByRole('button', { name: 'Library', exact: true })).toBeVisible();
      continue;
    }
    const drawer = page.getByRole('navigation', { name: 'Library' });
    const panels = await page.locator('[data-panel]').evaluateAll((nodes) =>
      nodes.map((node) => ({
        id: node.id,
        rect: node.getBoundingClientRect().toJSON(),
        style: node.getAttribute('style'),
      })),
    );
    await testInfo.attach(`panels-${width}`, {
      body: JSON.stringify(panels),
      contentType: 'application/json',
    });
    await drawer.getByRole('button', { name: /^Needs 3D/ }).click({ timeout: 5000 });
    await expect(page.locator('figure')).toHaveCount(3);
    await drawer.getByRole('button', { name: /^All \d/ }).click();
  }
  await page.getByRole('button', { name: 'Collapse sidebar' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Expand sidebar' }).click();
  await page
    .getByRole('navigation', { name: 'Library' })
    .getByRole('button', { name: /^Failed/ })
    .click();
  await expect(page.locator('figure')).toHaveCount(2);
});

test('the entire Buy credits action is painted and clickable in compare view', async ({ page }) => {
  const card = page.locator('figure').filter({ hasText: 'Armchair with sheet' });
  const buy = card.getByRole('link', { name: 'Buy credits', exact: true });
  await expect(buy).toBeVisible();
  await expectActionClickable(buy);
  await buy.click();
  await expect(page).toHaveURL(/\/credits$/);
});

for (const close of ['Escape', 'Close', 'backdrop'] as const) {
  test(`${close} closes the render and returns the address to the Library`, async ({ page }) => {
    for (const name of ['Armchair with sheet', 'Armchair', 'Armchair with sheet']) {
      await page.getByRole('link', { name, exact: true }).click();
      await expect(page).toHaveURL(/\/library\/[^/]+$/);
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole('button', { name: 'Close', exact: true })).toBeVisible();
      if (close === 'Escape') await page.keyboard.press('Escape');
      else if (close === 'Close')
        await dialog.getByRole('button', { name: 'Close', exact: true }).click();
      else await page.locator('[data-slot="dialog-overlay"]').click({ position: { x: 5, y: 5 } });
      await expect(dialog).toBeHidden();
      await expect(page).toHaveURL(/\/library$/);
    }
  });
}

test('returning from a full render page preserves the filters and modal close behavior', async ({
  page,
}) => {
  await page.getByRole('link', { name: 'Armchair', exact: true }).click();
  await page.getByRole('link', { name: 'Open as a full page' }).click();
  await expect(page).toHaveURL(/\/r\/[^/]+$/);
  await page.getByRole('link', { name: 'Back to Library' }).click();
  await expect(page).toHaveURL(/\/library$/);
  await page
    .getByRole('navigation', { name: 'Library' })
    .getByRole('button', { name: /^Needs 3D/ })
    .click({ timeout: 5000 });
  await expect(page.locator('figure')).toHaveCount(3);
  await page.getByRole('link', { name: 'Armchair with sheet', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page).toHaveURL(/\/library$/);
});

test('Library actions and filters work on phones and stay dark under either OS preference', async ({
  page,
}, testInfo) => {
  for (const width of [1888, 500, 375, 736]) {
    await page.setViewportSize({ width, height: 951 });
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      const failed = page.locator('figure').filter({ hasText: 'Failed vase' });
      await expect(failed.getByRole('button', { name: 'Retry', exact: true })).toBeVisible();
      const buy = page
        .locator('figure')
        .filter({ hasText: 'Armchair with sheet' })
        .getByRole('link', { name: 'Buy credits', exact: true });
      await expectActionClickable(buy);
      const path = testInfo.outputPath(`library-${width}-${colorScheme}.png`);
      await page.screenshot({ path });
      await testInfo.attach(`library-${width}-${colorScheme}`, { path, contentType: 'image/png' });
    }
    if (width < 768) {
      await page.getByRole('button', { name: 'Library', exact: true }).click();
      await page.getByRole('menuitem', { name: /^Failed/ }).click();
      await expect(page.locator('figure')).toHaveCount(2);
      await page.getByRole('button', { name: 'Library', exact: true }).click();
      await page.getByRole('menuitem', { name: /^All \d/ }).click();
      await expect(page.locator('figure')).toHaveCount(8);
      await page.getByRole('link', { name: 'Failed vase', exact: true }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toBeHidden();
      await expect(page).toHaveURL(/\/library$/);
    }
  }
});

test('Retry uses the failed card photo and shows the replacement render', async ({
  page,
  context,
}) => {
  const data = await (await context.request.get(`${APP_ORIGIN}/api/renders`)).json();
  const failed = data.renders.find((item: { name: string }) => item.name === 'Failed vase');
  await page.route('**/api/renders', async (route) => {
    if (route.request().method() !== 'POST') return route.continue();
    expect(route.request().postDataBuffer()?.length).toBeGreaterThan(0);
    await route.fulfill({ json: { ...failed, id: 'local-retry', status: 'drafting' } });
  });
  await page
    .locator('figure')
    .filter({ hasText: 'Failed vase' })
    .getByRole('button', { name: 'Retry', exact: true })
    .click();
  await expect(page.locator('a[href="/library/local-retry"]')).toBeVisible();
  await expect(page.locator(`figure:has(a[href="/library/${failed.id}"])`)).toHaveCount(0);
});

test('a preview that fails during polling stays in All with Retry', async ({ page, context }) => {
  const data = await (await context.request.get(`${APP_ORIGIN}/api/renders`)).json();
  await page.route('**/api/renders', (route) =>
    route.fulfill({
      json: {
        ...data,
        renders: data.renders.map((item: { name: string }) =>
          item.name === 'Coffee table'
            ? { ...item, status: 'failed', failedStep: 'preview', failureReason: 'repeated_views' }
            : item,
        ),
      },
    }),
  );
  const card = page.locator('figure').filter({ hasText: 'Coffee table' });
  await expect(card.getByRole('button', { name: 'Retry', exact: true })).toBeVisible();
  await expect(page.locator('figure')).toHaveCount(8);
  await expect(
    page.getByRole('navigation', { name: 'Library' }).getByRole('button', { name: /^All 8/ }),
  ).toBeVisible();
});
