import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

test('a failed render says why and what came back, and Retry starts it again', async ({
  page,
  context,
}, testInfo) => {
  test.setTimeout(180_000);
  const signup = await context.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: { origin: APP_ORIGIN },
    data: {
      name: 'Failed walk',
      email: `failed-${crypto.randomUUID()}@example.invalid`,
      password: 'failed-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  const [modelId, viewsId] = JSON.parse(
    execFileSync('bun', ['e2e/seed-failed-render.ts', user.id], {
      encoding: 'utf8',
      env: process.env,
    }),
  ) as string[];

  for (const [label, viewport] of [
    ['1440', { width: 1440, height: 900 }],
    ['375', { width: 375, height: 800 }],
  ] as const) {
    await page.setViewportSize(viewport);
    await page.goto(`${APP_ORIGIN}/r/${modelId}`);
    const status = page.getByRole('status').filter({ hasText: 'The project didn’t finish' });
    await expect(status).toContainText('We couldn’t create the 3D model.');
    await expect(status).toContainText('returned 35 credits');
    await expect(page.getByText('See the details below.')).toHaveCount(0);
    await expect(page.getByText('No preview available')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible();
    const shot = testInfo.outputPath(`failed-${label}.png`);
    await page.screenshot({ path: shot });
    await testInfo.attach(`failed-${label}`, { path: shot, contentType: 'image/png' });
  }

  // A render the sheet guards rejected: its own reason, and nothing about credits that were not charged.
  await page.goto(`${APP_ORIGIN}/r/${viewsId}`);
  await expect(page.getByRole('status')).toContainText('We could not generate distinct angles');

  // Retry reads the stored photo, starts a new render from it and opens that page.
  await page.goto(`${APP_ORIGIN}/r/${modelId}`);
  await page.getByRole('button', { name: 'Retry' }).click();
  await expect(page).toHaveURL(new RegExp(`/r/(?!${modelId})[\\w-]+$`), { timeout: 60_000 });
});
