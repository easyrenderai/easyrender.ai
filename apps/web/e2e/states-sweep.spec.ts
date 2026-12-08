import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

// The states of the five working pages that a browser can force: an account with nothing in it, a
// list that cannot be refreshed, a delete that fails, a key revoked twice, a failed set. The
// full-page loading and error screens need the database to stall or stop, so they are walked by hand.

const seed = (name: string, userId: string) =>
  execFileSync('bun', [`e2e/${name}.ts`, userId], { encoding: 'utf8', env: process.env });

async function newUser(context: import('@playwright/test').BrowserContext, label: string) {
  const signup = await context.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: {
      origin: APP_ORIGIN,
      // Repeated specs create separate users; they must not share the sign-up rate limit.
      'x-forwarded-for': `127.${crypto.getRandomValues(new Uint8Array(3)).join('.')}`,
    },
    data: {
      name: label,
      email: `${label}-${crypto.randomUUID()}@example.invalid`,
      password: 'states-fixture-password',
    },
  });
  expect(signup.ok(), `Sign-up returned ${signup.status()}`).toBe(true);
  return ((await signup.json()) as { user: { id: string } }).user.id;
}

test('an account with nothing in it has one action in the Library', async ({ page, context }) => {
  test.setTimeout(240_000);
  await newUser(context, 'empty-states');
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(`${APP_ORIGIN}/library`);
  await expect(page.getByText('Drop your catalog photos here')).toBeVisible({ timeout: 90_000 });
  // Nothing to generate: there is no dead Generate button beside Upload.
  await expect(page.getByRole('button', { name: /^Generate/ })).toHaveCount(0);
});

test('a failed set, a stalled refresh, a failed delete and a double revoke each say what happened', async ({
  page,
  context,
}) => {
  test.setTimeout(300_000);
  const userId = await newUser(context, 'states');
  seed('seed-library-tidy', userId);
  seed('seed-states-sweep', userId);

  // Product photos are tiles in the Library: a failed set says its credits came back, and shows no
  // spinner.
  await page.goto(`${APP_ORIGIN}/library`);
  // A render card can have the same title; this assertion is about the product-photo set.
  const failedSet = page
    .getByRole('link', { name: /Failed vase/ })
    .and(page.locator('a[href^="/views/"]'));
  await expect(failedSet).toContainText('Failed. Credits refunded.', { timeout: 90_000 });
  await expect(failedSet.locator('svg.animate-spin')).toHaveCount(0);

  // Library: a failed tile says its credits came back. A poll that cannot read the list says so.
  let isListDown = false;
  await page.route('**/api/renders', async (route) => {
    if (isListDown && route.request().method() === 'GET') return route.fulfill({ status: 500 });
    return route.continue();
  });
  await page.goto(`${APP_ORIGIN}/library?filter=failed`);
  await expect(page.locator('figure').first()).toContainText(
    'Failed. Any credits charged were refunded.',
    { timeout: 90_000 },
  );
  await page.goto(`${APP_ORIGIN}/library`);
  await expect(page.locator('figure').first()).toBeVisible({ timeout: 60_000 });
  isListDown = true;
  await expect(page.getByRole('status').filter({ hasText: 'couldn’t refresh' })).toBeVisible({
    timeout: 30_000,
  });
  isListDown = false;
  await expect(page.getByRole('status').filter({ hasText: 'couldn’t refresh' })).toBeHidden({
    timeout: 30_000,
  });

  // Agent: a delete that fails keeps the dialog open and says so.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.route('**/api/agent/chats/*', async (route) => {
    if (route.request().method() === 'DELETE') return route.fulfill({ status: 500 });
    return route.continue();
  });
  await page.goto(`${APP_ORIGIN}/agent`);
  await page.getByRole('button', { name: 'Delete chat' }).first().click({ timeout: 90_000 });
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Delete chat' }).click();
  await expect(dialog.getByRole('alert')).toContainText('Couldn’t delete the chat');
  await expect(dialog).toBeVisible();

  // Connectors: pressing Revoke twice sends one request.
  for (const name of ['Claude Desktop', 'Make scenario']) {
    const created = await context.request.post(`${APP_ORIGIN}/api/keys`, {
      headers: { origin: APP_ORIGIN, 'content-type': 'application/json' },
      data: { name },
    });
    expect(created.ok()).toBe(true);
  }
  let revokes = 0;
  await page.route('**/api/keys?id=*', async (route) => {
    if (route.request().method() === 'DELETE') {
      revokes += 1;
      await new Promise((resolve) => setTimeout(resolve, 800));
    }
    return route.continue();
  });
  await page.goto(`${APP_ORIGIN}/connectors`);
  const revoke = page.getByRole('button', { name: 'Revoke Claude Desktop' });
  await revoke.click({ timeout: 90_000 });
  await expect(page.getByRole('button', { name: 'Revoke Make scenario' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Revoke Claude Desktop' })).toHaveCount(0);
  expect(revokes).toBe(1);
});
