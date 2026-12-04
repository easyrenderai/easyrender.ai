import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

test('the Library keeps its controls to one row on a phone and counts only what it lists', async ({
  page,
  context,
}, testInfo) => {
  test.setTimeout(240_000);
  const signup = await context.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: { origin: APP_ORIGIN },
    data: {
      name: 'Tidy walk',
      email: `tidy-${crypto.randomUUID()}@example.invalid`,
      password: 'tidy-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  execFileSync('bun', ['e2e/seed-library-tidy.ts', user.id], {
    encoding: 'utf8',
    env: process.env,
  });

  const shoot = async (name: string) => {
    const path = testInfo.outputPath(`${name}.png`);
    await page.screenshot({ path });
    await testInfo.attach(name, { path, contentType: 'image/png' });
  };

  // Desktop: the drawer lists the statuses that have something in them, and its folder counts
  // leave the failed attempts out.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${APP_ORIGIN}/library`);
  const drawer = page.getByRole('navigation', { name: 'Library' });
  await expect(drawer.getByRole('button', { name: /^All 6/ })).toBeVisible({ timeout: 90_000 });
  await expect(drawer.getByRole('button', { name: /^Needs 3D/ })).toContainText('3');
  await expect(drawer.getByRole('button', { name: /^In progress/ })).toContainText('1');
  await expect(drawer.getByRole('button', { name: /^3D ready/ })).toContainText('2');
  // The failed attempts are not in the folder counts: Living room holds a ready item and an
  // item waiting, plus a failed one that is not counted.
  await expect(drawer.getByRole('button', { name: /^Living room/ })).toContainText('2');
  await expect(drawer.getByRole('button', { name: /^Unfiled/ })).toContainText('4');
  await expect(drawer.getByRole('button', { name: /^All items/ })).toContainText('6');
  await page.waitForTimeout(3000);
  await shoot('library-1440');

  // Phone: the controls are one row, and the first tile follows it.
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(`${APP_ORIGIN}/library`);
  const row = page
    .locator('div.md\\:hidden')
    .filter({ has: page.getByRole('button', { name: 'Compare' }) });
  await expect(row).toBeVisible({ timeout: 60_000 });
  const rowBox = await row.boundingBox();
  const tile = page.locator('figure').first();
  await expect(tile).toBeVisible();
  const tileBox = await tile.boundingBox();
  expect(rowBox && tileBox && tileBox.y - (rowBox.y + rowBox.height)).toBeLessThanOrEqual(24);
  expect(rowBox?.height).toBeLessThan(60);
  await page.waitForTimeout(3000);
  await shoot('library-375');
  await row.getByRole('button', { name: /^Folders|^All items/ }).click();
  await shoot('library-375-folders');
  await page.keyboard.press('Escape');

  // A photo that cannot be read still leaves a tile with room for its pane.
  const lost = page.locator('figure').filter({ hasText: 'Lost photo' });
  await expect(lost.getByRole('img', { name: 'Lost photo' })).toBeVisible();
  const lostBox = await lost.getByRole('img', { name: 'Lost photo' }).boundingBox();
  expect(lostBox?.height).toBeGreaterThan(100);
  // Every tile in a row is one height: no gaps under short tiles.
  const heights = await page
    .locator('figure')
    .evaluateAll((nodes) => nodes.map((node) => Math.round(node.getBoundingClientRect().height)));
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(4);
  await lost.scrollIntoViewIfNeeded();
  await shoot('library-375-lost');
});
