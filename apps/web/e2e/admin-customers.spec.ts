import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { ADMIN_EMAIL, APP_ORIGIN } from './paid-flow/endpoints';

const PASSWORD = 'admin-fixture-password';

// #466: the admin Customers page, walked as a verified admin. A follow-up flag survives a reload
// and shows under "To contact", the page does not scroll sideways at 375px, and everyone who is not
// the admin is sent back to the app.
test('an admin flags a customer to contact, and only an admin can open the page', async ({
  browser,
  context,
  page,
}, testInfo) => {
  test.setTimeout(240_000);
  const post = (path: string, data: Record<string, string>) =>
    context.request.post(`${APP_ORIGIN}/api/auth/${path}`, {
      headers: { origin: APP_ORIGIN },
      data,
    });

  // The customer the admin will flag: a normal account.
  const customerEmail = `follow-${crypto.randomUUID()}@example.invalid`;
  const customerContext = await browser.newContext();
  const signedUp = await customerContext.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: { origin: APP_ORIGIN },
    data: { name: 'Follow up', email: customerEmail, password: PASSWORD },
  });
  expect(signedUp.ok()).toBe(true);

  // Not the admin: they are sent back to the app, and the page's data is never rendered for them.
  const refused = await customerContext.request.get(`${APP_ORIGIN}/admin/customers`, {
    maxRedirects: 0,
  });
  expect(refused.status()).toBe(307);
  expect(new URL(refused.headers().location, APP_ORIGIN).pathname).toBe('/dashboard');
  await customerContext.close();

  // The admin: the account may exist from an earlier attempt of this test (a CI retry).
  const created = await post('sign-up/email', {
    name: 'E2E admin',
    email: ADMIN_EMAIL,
    password: PASSWORD,
  });
  if (!created.ok()) {
    expect((await post('sign-in/email', { email: ADMIN_EMAIL, password: PASSWORD })).ok()).toBe(
      true,
    );
  }
  execFileSync('bun', ['e2e/seed-admin.ts', ADMIN_EMAIL, customerEmail], {
    encoding: 'utf8',
    env: process.env,
  });
  // Sign in again so the session reads the verified email.
  expect((await post('sign-in/email', { email: ADMIN_EMAIL, password: PASSWORD })).ok()).toBe(true);

  const shoot = async (name: string) => {
    // Let the dialog's open animation finish: a frame taken during it is see-through.
    await page.waitForTimeout(600);
    const path = testInfo.outputPath(`${name}.png`);
    await page.screenshot({ path });
    await testInfo.attach(name, { path, contentType: 'image/png' });
  };
  const row = () => page.getByRole('row').filter({ hasText: customerEmail });
  const find = async () => {
    await page.goto(`${APP_ORIGIN}/admin/customers?q=${encodeURIComponent(customerEmail)}`);
    await expect(row()).toBeVisible({ timeout: 90_000 });
  };

  await page.setViewportSize({ width: 1440, height: 900 });
  await find();
  await expect(row().getByRole('button', { name: 'Not flagged' })).toBeVisible();
  await row().getByRole('button', { name: 'Not flagged' }).click();
  const dialog = page.getByRole('dialog', { name: 'Follow-up' });
  await expect(dialog).toBeVisible();
  await shoot('follow-up-dialog-desktop');
  await dialog.getByRole('radio', { name: 'To contact' }).click();
  await dialog.getByLabel('Private note').fill('Asked about the Pro plan');
  await dialog.getByRole('button', { name: 'Save' }).click();
  await expect(dialog).toBeHidden();

  // The flag is stored: it is still there after a reload, and the note comes back in the dialog.
  await find();
  await expect(row().getByRole('button', { name: 'To contact' })).toBeVisible();
  await row().getByRole('button', { name: 'To contact' }).click();
  await expect(dialog.getByLabel('Private note')).toHaveValue('Asked about the Pro plan');
  await page.keyboard.press('Escape');

  // What they wrote to us: the newest first, as text, and where to read the one we could not.
  await row().getByRole('button', { name: 'Replied 2026-12-05' }).click();
  const replies = page.getByRole('dialog', { name: 'Replies' });
  await expect(replies.getByRole('listitem').first()).toContainText('It was the <b>price</b>.');
  await expect(replies.getByRole('listitem').last()).toContainText('only in the mailbox');
  await shoot('replies-dialog-desktop');
  await page.keyboard.press('Escape');

  // And it is listed under the "To contact" filter.
  await page.goto(`${APP_ORIGIN}/admin/customers?segment=toContact`);
  await expect(row()).toBeVisible({ timeout: 90_000 });

  // Phone: the table scrolls inside its own frame, the page does not scroll sideways.
  await page.setViewportSize({ width: 375, height: 800 });
  await find();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth))
    .toBeLessThanOrEqual(0);
  await row().getByRole('button', { name: 'To contact' }).click();
  await expect(dialog).toBeVisible();
  await shoot('follow-up-dialog-375');
  const box = await dialog.boundingBox();
  expect(box && box.x >= 0 && box.x + box.width <= 375).toBe(true);
  await page.keyboard.press('Escape');
  await row().getByRole('button', { name: 'Replied 2026-12-05' }).click();
  await expect(replies).toBeVisible();
  await shoot('replies-dialog-375');
  expect(await replies.evaluate((node) => node.scrollWidth - node.clientWidth)).toBe(0);
});
