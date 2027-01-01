import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

test('a Library tile opens its render in a dialog: rename, expand to the page, delete', async ({
  page,
  context,
}, testInfo) => {
  test.setTimeout(240_000);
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
  await page.goto(`${APP_ORIGIN}/library`);
  const tile = () => page.getByRole('link', { name: 'Oak table' }).first();
  await expect(tile()).toBeVisible({ timeout: 90_000 });
  // The tiles are in the server HTML and are drawn again when the Library mounts. On a slow machine
  // that falls between pointer-down and pointer-up, and the click is lost. The filters reach the
  // drawer once it has mounted.
  await expect(
    page.getByRole('navigation', { name: 'Library' }).getByRole('button', { name: /^All \d/ }),
  ).toBeVisible({ timeout: 60_000 });

  // The tile opens a dialog over the Library, and the address follows.
  await tile().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: 'Oak table' })).toBeVisible({ timeout: 60_000 });
  await expect(page).toHaveURL(new RegExp(`/library/${tableId}$`));
  const shot = testInfo.outputPath('dialog-1440.png');
  await page.screenshot({ path: shot });
  await testInfo.attach('dialog-1440', { path: shot, contentType: 'image/png' });

  // Rename from the "..." in the header.
  await dialog.getByRole('button', { name: 'Actions for Oak table' }).click();
  await page.getByRole('menuitem', { name: 'Rename' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Walnut table');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(dialog.getByRole('heading', { name: 'Walnut table' })).toBeVisible({
    timeout: 30_000,
  });

  // Escape closes it and leaves the Library as it was.
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page).toHaveURL(/\/library$/);

  // The expand icon opens the same render as a page, with a way back and no renders list.
  await page.getByRole('link', { name: 'Walnut table' }).first().click();
  await page.getByRole('link', { name: 'Open as a full page' }).click();
  await expect(page).toHaveURL(new RegExp(`/r/${tableId}$`));
  await expect(page.getByRole('heading', { name: 'Walnut table' })).toBeVisible({
    timeout: 60_000,
  });
  await expect(page.getByRole('link', { name: 'Back to Library' })).toHaveAttribute(
    'href',
    '/library',
  );

  // Delete asks first, then the render is gone and the page moves on to the Library.
  await page.getByRole('button', { name: 'Actions for Walnut table' }).click();
  await page.getByRole('menuitem', { name: 'Delete' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Cancel' }).click();
  await expect(page).toHaveURL(new RegExp(`/r/${tableId}$`));
  await page.getByRole('button', { name: 'Actions for Walnut table' }).click();
  await page.getByRole('menuitem', { name: 'Delete' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click();
  await expect(page).toHaveURL(/\/library$/);
  expect((await context.request.get(`${APP_ORIGIN}/api/renders/${tableId}`)).status()).toBe(404);
});
