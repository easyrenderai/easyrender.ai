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
  // include the failed attempts.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${APP_ORIGIN}/library`);
  const drawer = page.getByRole('navigation', { name: 'Library' });
  await expect(drawer.getByRole('button', { name: /^All 8/ })).toBeVisible({ timeout: 90_000 });
  await expect(drawer.getByRole('button', { name: /^Needs 3D/ })).toContainText('3');
  await expect(drawer.getByRole('button', { name: /^In progress/ })).toContainText('1');
  await expect(drawer.getByRole('button', { name: /^3D ready/ })).toContainText('2');
  // The failed attempts are included in the folder counts: Living room holds a ready item and an
  // item waiting, plus a failed one.
  await expect(drawer.getByRole('button', { name: /^Living room/ })).toContainText('3');
  await expect(drawer.getByRole('button', { name: /^Unfiled/ })).toContainText('5');
  await expect(drawer.getByRole('button', { name: /^All items/ })).toContainText('8');
  await page.waitForTimeout(3000);
  await shoot('library-1440');

  // Phone: upload, generate and the filters are one row, and the first tile follows it.
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(`${APP_ORIGIN}/library`);
  const filters = page.getByRole('button', { name: 'Library' });
  await expect(filters).toBeVisible({ timeout: 60_000 });
  const upload = page.getByRole('button', { name: 'Upload photos' });
  const [uploadBox, filtersBox] = [await upload.boundingBox(), await filters.boundingBox()];
  expect(uploadBox && filtersBox && Math.abs(uploadBox.y - filtersBox.y)).toBeLessThan(4);
  const tile = page.locator('figure').first();
  await expect(tile).toBeVisible();
  const tileBox = await tile.boundingBox();
  expect(filtersBox && tileBox && tileBox.y - (filtersBox.y + filtersBox.height)).toBeLessThan(40);
  await expect(page.getByText(/Build 3 items in 3D/)).toBeHidden();
  await page.waitForTimeout(3000);
  await shoot('library-375');
  await filters.click();
  const menu = page.getByRole('menu');
  await expect(menu.getByRole('menuitem', { name: /^Unfiled/ })).toContainText('5');
  await expect(menu.getByRole('menuitem', { name: /^Needs 3D/ })).toContainText('3');
  await shoot('library-375-menu');
  await menu.getByRole('menuitem', { name: /^Living room/ }).click();
  await expect(page.locator('figure')).toHaveCount(3);
  await shoot('library-375-folder');
  await filters.click();
  await menu.getByRole('menuitem', { name: /^All items/ }).click();
  await expect(page.locator('figure')).toHaveCount(8);

  // A photo that cannot be read still leaves a tile with room for its pane.
  const lost = page.locator('figure').filter({ hasText: 'Lost photo' });
  await expect(lost.getByRole('img', { name: 'Lost photo' })).toBeVisible();
  // The box is null while the tile re-renders after hydration: read it until it has a height.
  await expect
    .poll(async () => (await lost.getByRole('img', { name: 'Lost photo' }).boundingBox())?.height)
    .toBeGreaterThan(100);
  // Every tile in a row is one height: no gaps under short tiles.
  const rows = await page.locator('figure').evaluateAll((nodes) => {
    const heights: Record<number, number[]> = {};
    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      const top = Math.round(rect.top);
      heights[top] ??= [];
      heights[top].push(Math.round(rect.height));
    }
    return Object.values(heights);
  });
  for (const heights of rows) expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(4);
  await lost.scrollIntoViewIfNeeded();
  await shoot('library-375-lost');
});
