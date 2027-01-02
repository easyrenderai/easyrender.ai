import { expect, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

// Back from Stripe can restore the page from the browser's cache exactly as it was left, with the
// button busy. Playwright runs Chromium with that cache off, so the restore is its `pageshow` event.
test('a buyer who comes back from checkout can press the button again', async ({ page }) => {
  test.setTimeout(120_000);
  const signup = await page.context().request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: {
      origin: APP_ORIGIN,
      // Sign-ups are limited per address, and a whole run comes from one.
      'x-forwarded-for': `127.${crypto.getRandomValues(new Uint8Array(3)).join('.')}`,
    },
    data: {
      name: 'Back from checkout',
      email: `back-${crypto.randomUUID()}@example.invalid`,
      password: 'back-from-checkout-123',
    },
  });
  expect(signup.ok()).toBe(true);
  // A 204 leaves the browser on the page it was navigating from.
  let visits = 0;
  await page.route('**/api/dev/checkout?**', (route) => {
    visits += 1;
    return route.fulfill({ status: 204 });
  });
  await page.goto(`${APP_ORIGIN}/credits?locale=en`);
  const buy = page.getByRole('button', { name: /^Buy [\d,]+ credits$/ }).first();
  // `next dev` paints the button before it is interactive.
  await expect(async () => {
    if (await buy.isEnabled()) await buy.click();
    await expect(buy).toBeDisabled({ timeout: 2_000 });
  }).toPass();
  await expect.poll(() => visits).toBe(1);
  await expect(buy).toBeDisabled();

  await page.evaluate(() =>
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })),
  );
  await expect(buy).toBeEnabled();
  await expect(buy.locator('svg.animate-spin')).toHaveCount(0);
  await buy.click();
  await expect.poll(() => visits).toBe(2);
});
