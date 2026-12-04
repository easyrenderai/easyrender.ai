import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

test('failed renders fold into one row and stay out of the Library until asked for', async ({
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
  const [readyId] = JSON.parse(
    execFileSync('bun', ['e2e/seed-failed-fold.ts', user.id], {
      encoding: 'utf8',
      env: process.env,
    }),
  ) as string[];

  for (const [label, viewport] of [
    ['1440', { width: 1440, height: 900 }],
    ['375', { width: 375, height: 800 }],
  ] as const) {
    await page.setViewportSize(viewport);

    // The drawer (wide screens only): the render is titled from its first words, and the four
    // failed attempts are one Failed row.
    if (label === '1440') {
      await page.goto(`${APP_ORIGIN}/r/${readyId}`);
      const list = page.getByRole('complementary');
      await expect(list.getByRole('link', { name: /Rectangular dining table/ })).toBeVisible({
        timeout: 60_000,
      });
      await expect(list.getByRole('link', { name: /travertine/ })).toHaveCount(0);
      await expect(list.getByRole('link', { name: /^Failed/ })).toHaveCount(1);
      await expect(list.getByRole('link', { name: /^Failed/ })).toContainText('4');
      const shot = testInfo.outputPath('drawer-1440.png');
      await page.screenshot({ path: shot });
      await testInfo.attach('drawer-1440', { path: shot, contentType: 'image/png' });
    }

    // The Library: All has the model only; the Failed filter has the four, each with Retry.
    await page.goto(`${APP_ORIGIN}/library`);
    await expect(page.getByRole('link', { name: 'Rectangular dining table' })).toHaveCount(1, {
      timeout: 60_000,
    });
    await expect(page.getByRole('button', { name: 'Retry' })).toHaveCount(0);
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
