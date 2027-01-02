import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PAYG, RENDER_CREDITS } from '@easyrender/harness/pricing';
import { expect, type Page, test } from '@playwright/test';
import { APP_ORIGIN, MOCK_ORIGIN, MOCK_TOKEN } from './endpoints';
import { productPhoto } from './png';

// The buyer comes back from Stripe before its webhook has arrived. The page waits for the model the
// payment was for, sells nothing meanwhile, and gets to the building state with no second press.
// The webhook is the real signed one, delivered by e2e/seed-paid-build.ts.
const app = APP_ORIGIN;

test.skip(!process.env.DATABASE_URL, 'Requires the scratch database');

async function returnFromCheckout(page: Page) {
  const { request } = page.context();
  const signup = await request.post(`${app}/api/auth/sign-up/email`, {
    headers: {
      origin: app,
      // Sign-ups are limited per address, and a whole run comes from one.
      'x-forwarded-for': `127.${crypto.getRandomValues(new Uint8Array(3)).join('.')}`,
    },
    data: {
      name: 'Paid build',
      email: `paid-build-${crypto.randomUUID()}@example.invalid`,
      password: 'paid-build-password-123',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  const created = await request.post(`${app}/api/renders`, {
    multipart: { image: { name: 'mug.png', mimeType: 'image/png', buffer: productPhoto() } },
  });
  expect(created.ok()).toBe(true);
  const { id } = (await created.json()) as { id: string };
  const status = async () =>
    ((await (await request.get(`${app}/api/renders/${id}`)).json()) as { status: string }).status;
  await expect.poll(status, { timeout: 90_000 }).toBe('preview_ready');

  const session = `cs_local_${crypto.randomUUID()}`;
  const deliver = (step: 'open' | 'pay' | 'pay-lost') =>
    execFileSync('bun', ['e2e/seed-paid-build.ts', step, user.id, id, session], {
      env: {
        ...process.env,
        APP_URL: app,
        REPLICATE_API_TOKEN: MOCK_TOKEN,
        REPLICATE_API_BASE_URL: `${MOCK_ORIGIN}/v1`,
        DATA_DIR: join(tmpdir(), 'easyrender-e2e-storage'),
      },
      encoding: 'utf8',
    });
  const balance = async () =>
    ((await (await request.get(`${app}/api/renders`)).json()) as { balance: number }).balance;

  deliver('open');
  await page.goto(`${app}/r/${id}?purchase=success&session_id=${session}&build=1`);
  await expect(page.getByRole('heading', { name: 'Starting your 3D model' })).toBeVisible();
  // Nothing on the page can sell or start the same model again.
  await expect(page.getByRole('button', { name: /^Create (my )?3D model/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Other amounts' })).toHaveCount(0);
  return { deliver, balance };
}

test('a buyer who is back before the webhook sees the model build without pressing again', async ({
  page,
}) => {
  test.setTimeout(240_000);
  const { deliver, balance } = await returnFromCheckout(page);
  deliver('pay');
  await expect(page.getByRole('heading', { name: 'Building your 3D model' })).toBeVisible();
  await expect(page.getByText(`${PAYG.min} credits added.`)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download GLB' })).toBeVisible({ timeout: 120_000 });
  // A repeated delivery changes nothing.
  deliver('pay');
  expect(await balance()).toBe(PAYG.min - RENDER_CREDITS);
});

test('a buyer whose model could not be started gets the credits and the build button', async ({
  page,
}) => {
  test.setTimeout(240_000);
  const { deliver, balance } = await returnFromCheckout(page);
  deliver('pay-lost');
  await expect(page.getByText(`${PAYG.min} credits added.`)).toBeVisible({ timeout: 60_000 });
  const build = page.getByRole('button', { name: `Create 3D model · ${RENDER_CREDITS} credits` });
  await expect(build).toBeVisible({ timeout: 60_000 });
  expect(await balance()).toBe(PAYG.min);
  await build.click();
  await expect(page.getByText('Building 3D model').first()).toBeVisible();
  await expect.poll(balance).toBe(PAYG.min - RENDER_CREDITS);
});
