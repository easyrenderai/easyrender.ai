import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

test('side list: rename, archive, restore and delete a render from its menu', async ({
  page,
  context,
}, testInfo) => {
  test.setTimeout(180_000);
  const signup = await context.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: { origin: APP_ORIGIN },
    data: {
      name: 'Actions walk',
      email: `actions-${crypto.randomUUID()}@example.invalid`,
      password: 'actions-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  const [tableId] = JSON.parse(
    execFileSync('bun', ['e2e/seed-render-actions.ts', user.id], {
      encoding: 'utf8',
      env: process.env,
    }),
  ) as string[];

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${APP_ORIGIN}/r/${tableId}`);
  const list = page.getByRole('complementary');
  await expect(list.getByText('Needs attention')).toBeVisible({ timeout: 60_000 });
  const row = (name: string) => list.getByRole('link', { name: new RegExp(name) });

  // Rename from the "..." button.
  await row('Oak table').hover();
  await list.getByRole('button', { name: 'Actions for Oak table' }).click();
  await expect(page.getByRole('menuitem', { name: 'Rename' })).toBeVisible();
  const menuShot = testInfo.outputPath('menu-1440.png');
  await page.screenshot({ path: menuShot });
  await testInfo.attach('menu-1440', { path: menuShot, contentType: 'image/png' });
  await page.getByRole('menuitem', { name: 'Rename' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Walnut table');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(row('Walnut table')).toBeVisible();

  // The failed render is not listed by itself: it is the one Failed row, which opens the Library.
  await expect(row('Broken photo')).toHaveCount(0);
  await expect(list.getByRole('link', { name: /^Failed/ })).toHaveAttribute(
    'href',
    '/library?filter=failed',
  );

  // Dismiss a render with the right-click menu: it leaves the list and shows under Archived.
  await row('Waiting preview').click({ button: 'right' });
  await page.getByRole('menuitem', { name: 'Archive' }).click();
  await expect(row('Waiting preview')).toHaveCount(0);
  const shot = testInfo.outputPath('side-list-1440.png');
  await page.screenshot({ path: shot });
  await testInfo.attach('side-list-1440', { path: shot, contentType: 'image/png' });
  await list.getByRole('button', { name: 'Archived (1)' }).click();
  await expect(row('Waiting preview')).toBeVisible();
  await row('Waiting preview').hover();
  await list.getByRole('button', { name: 'Actions for Waiting preview' }).click();
  await page.getByRole('menuitem', { name: 'Unarchive' }).click();
  await expect(row('Waiting preview')).toHaveCount(0);
  await list.getByRole('button', { name: 'Back to renders' }).click();
  await expect(row('Waiting preview')).toBeVisible();

  // Archive a whole group at once, and all the failed renders from their one row.
  await list
    .locator('section')
    .filter({ hasText: 'Needs attention' })
    .getByRole('button', { name: 'Archive all' })
    .click();
  await expect(list.getByText('Needs attention')).toHaveCount(0);
  await list
    .getByRole('link', { name: /^Failed/ })
    .locator('xpath=following-sibling::button')
    .click();
  await expect(list.getByRole('link', { name: /^Failed/ })).toHaveCount(0);

  // Delete asks first, then the render is gone and the page being looked at moves on.
  await row('Walnut table').click({ button: 'right' });
  await page.getByRole('menuitem', { name: 'Delete' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Cancel' }).click();
  await expect(row('Walnut table')).toBeVisible();
  await row('Walnut table').click({ button: 'right' });
  await page.getByRole('menuitem', { name: 'Delete' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click();
  await expect(page).toHaveURL(/\/dashboard/);
  expect((await context.request.get(`${APP_ORIGIN}/api/renders/${tableId}`)).status()).toBe(404);
});
