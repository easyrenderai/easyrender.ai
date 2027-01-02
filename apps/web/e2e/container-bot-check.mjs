// Run by web-container.yml against the running container, built with Cloudflare's public test keys:
// a real browser gets a proof and can sign up, and a script without one is refused.
import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const site = process.env.SITE_URL ?? 'http://localhost:3000';
const SIGN_UP = '/api/auth/sign-up/email';
const account = (name) => ({
  method: 'POST',
  body: JSON.stringify({
    name,
    email: `${name}-${Date.now()}@example.invalid`,
    password: 'a-long-test-password',
  }),
});

const script = await fetch(new URL(SIGN_UP, site), {
  ...account('script'),
  headers: { origin: site, 'content-type': 'application/json' },
});
assert.equal(script.status, 403);
assert.equal((await script.json()).code, 'BOT_DETECTED');

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(`${site}/sign-up`);
  const status = await page.evaluate(
    async ([url, init]) =>
      (await fetch(url, { ...init, headers: { 'content-type': 'application/json' } })).status,
    [SIGN_UP, account('browser')],
  );
  assert.equal(status, 200);
} finally {
  await browser.close();
}
process.stdout.write('A browser signs up, a script is refused.\n');
