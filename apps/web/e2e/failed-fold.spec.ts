import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

test('failed renders remain in All and can be filtered with Retry', async ({
  page,
  context,
}, testInfo) => {
  test.setTimeout(180_000);
  const signup = await context.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: { origin: APP_ORIGIN },
    data: {
      name: 'Fold walk',
      email: `fold-${crypto.randomUUID()}@example.invalid`,
      password: 'fold-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  execFileSync('bun', ['e2e/seed-failed-fold.ts', user.id], { encoding: 'utf8', env: process.env });

  for (const [label, viewport] of [
    ['1440', { width: 1440, height: 900 }],
    ['375', { width: 375, height: 800 }],
  ] as const) {
    await page.setViewportSize(viewport);

    // The Library: All has the model and failed cards; the Failed filter has the four, each with Retry.
    await page.goto(`${APP_ORIGIN}/library`);
    await expect(page.getByRole('link', { name: 'Rectangular dining table' })).toHaveCount(5, {
      timeout: 60_000,
    });
    await expect(page.getByRole('button', { name: 'Retry' })).toHaveCount(4);
    const all = testInfo.outputPath(`library-all-${label}.png`);
    await page.screenshot({ path: all });
    await testInfo.attach(`library-all-${label}`, { path: all, contentType: 'image/png' });

    await page.goto(`${APP_ORIGIN}/library?filter=failed`);
    await expect(page.getByRole('button', { name: 'Retry' })).toHaveCount(4, { timeout: 60_000 });
    const failed = testInfo.outputPath(`library-failed-${label}.png`);
    await page.screenshot({ path: failed });
    await testInfo.attach(`library-failed-${label}`, { path: failed, contentType: 'image/png' });
  }
});
