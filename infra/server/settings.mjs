// Moves the settings of the site from Vercel to our own server without anybody seeing them. Vercel
// does not show a secret again after it is saved: only a build can read it.
//
//   node settings.mjs key          # on the server: makes the key pair in the current folder
//   node settings.mjs send         # in a Vercel build: locks the settings and uploads them
//   node settings.mjs open <file>  # on the server: opens that upload and writes site.env
//
// `send` prints nothing of them, not even locked. It reads the public key from `public-key` and a link
// that takes one upload for a few minutes from `upload-url` (.github/workflows/settings-handover.yml).
import {
  constants,
  createCipheriv,
  createDecipheriv,
  createPublicKey,
  generateKeyPairSync,
  privateDecrypt,
  publicEncrypt,
  randomBytes,
} from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const padding = { padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' };

// Every setting of .env.example is in one of these two lists (scripts/server-setup.test.mjs).
export const MOVED = `
  DATABASE_URL BETTER_AUTH_SECRET BETTER_AUTH_API_KEY BETTER_AUTH_URL APP_URL
  GOOGLE_CLIENT_ID GOOGLE_CLIENT_SECRET MOBILE_APP_KEY CRON_SECRET
  REPLICATE_API_TOKEN RUNWAYML_API_SECRET OPENROUTER_API_KEY PHOTO_SCREEN_ENABLED HARNESS_GITHUB_TOKEN
  STRIPE_SECRET_KEY STRIPE_WEBHOOK_SECRET EUR_CHECKOUT_DISABLED
  STRIPE_PRICE_PAYG STRIPE_PRICE_CREATOR STRIPE_PRICE_PRO STRIPE_PRICE_SCALE
  SHOPIFY_API_KEY SHOPIFY_API_SECRET
  S3_BUCKET ASSETS_CDN_URL AWS_REGION
  EXPORTS_BUCKET EXPORTS_CDN_URL EXPORTS_KEY_PAIR_ID EXPORTS_SIGNING_SECRET MODEL_EXPORT_FUNCTION
  SHEET_ENABLED FREE_PREVIEWS_PER_DAY PAID_PREVIEWS_PER_DAY
  NEXT_PUBLIC_SENTRY_DSN NEXT_PUBLIC_POSTHOG_KEY NEXT_PUBLIC_POSTHOG_HOST POSTHOG_HOST
  NEXT_PUBLIC_GA_MEASUREMENT_ID GA_MEASUREMENT_ID
  ADMIN_EMAILS ANALYTICS_EXCLUDE_EMAILS ANALYTICS_TZ
  EMAIL_ONBOARDING_ENABLED RESEND_API_KEY RESEND_WEBHOOK_SECRET RESEND_RECEIVING_API_KEY
  EMAIL_TOKEN_SECRET EMAIL_FROM EMAIL_REPLY_TO OUTREACH_EMAIL_FROM OUTREACH_EMAIL_REPLY_TO
  EMAIL_LEGAL_IDENTITY EMAIL_ALLOWED_RECIPIENTS FEEDBACK_EMAILS_ENABLED
  SERVICE_EMAIL_ENABLED SERVICE_EMAIL_ENCRYPTION_SECRET
`
  .trim()
  .split(/\s+/);

// They stay where they are: keys that only jobs and pages on Vercel use, what has another value on our
// server, and what only tests, builds and development read.
export const LEFT = `
  DATABASE_URL_UNPOOLED DATABASE_SECRET_ID AWS_ROLE_ARN
  GA_MEASUREMENT_API_SECRET POSTHOG_PERSONAL_API_KEY POSTHOG_PROJECT_ID POSTHOG_API_HOST
  STRIPE_ANALYTICS_KEY SENTRY_AUTH_TOKEN SENTRY_ORG SENTRY_PROJECT
  PRICING_AB_ENABLED STRIPE_PRICE_PAYG_TEST STRIPE_PRICE_CREATOR_TEST STRIPE_PRICE_PRO_TEST
  STRIPE_PRICE_SCALE_TEST PRICING_AB_E2E PRICING_E2E_URL
  NEXT_PUBLIC_TURNSTILE_SITE_KEY TURNSTILE_SECRET_KEY
  DEPLOY_ENV DEPLOY_HOST API_ORIGIN API_ORIGIN_SECRET GLOBAL_CONFIG MODEL_WORK_SLOTS MODEL_WORKER_URL
  OPENROUTER_BASE_URL DATA_DIR REPLICATE_API_BASE_URL NEXT_STANDALONE ANALYTICS_LOCAL_TEST
  EASYRENDER_DESKTOP_APP_URL EASYRENDER_EXTENSION_SITE_URL
`
  .trim()
  .split(/\s+/);

/**
 * The settings of `env` that move, one NAME=value a line. A rehearsal takes the names that are set and
 * made-up values.
 */
export function settingsOf(env, isRehearsal = false) {
  const moved = MOVED.filter((name) => env[name]);
  for (const name of moved)
    if (/[\r\n]/.test(env[name])) throw new Error(`${name} has more than one line`);
  return moved
    .map((name) => `${name}=${isRehearsal ? `made-up-${name.toLowerCase()}` : env[name]}`)
    .join('\n');
}

export function seal(text, publicKey) {
  const key = randomBytes(32);
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const body = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  return [publicEncrypt({ key: publicKey, ...padding }, key), iv, cipher.getAuthTag(), body]
    .map((part) => part.toString('base64'))
    .join('.');
}

export function open(sealed, privateKey) {
  const [lockedKey, iv, tag, body] = sealed.split('.').map((part) => Buffer.from(part, 'base64'));
  const key = privateDecrypt({ key: privateKey, ...padding }, lockedKey);
  const decipher = createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(body), decipher.final()]).toString('utf8');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [, , action, file] = process.argv;
  if (action === 'key') {
    const pair = generateKeyPairSync('rsa', {
      modulusLength: 4096,
      publicKeyEncoding: { type: 'spki', format: 'der' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });
    writeFileSync('settings.key', pair.privateKey, { mode: 0o600, flag: 'wx' });
    process.stdout.write(`${pair.publicKey.toString('base64')}\n`);
  } else if (action === 'send') {
    const publicKey = createPublicKey({
      key: Buffer.from(readFileSync('public-key', 'utf8'), 'base64'),
      format: 'der',
      type: 'spki',
    });
    const body = seal(settingsOf(process.env, existsSync('rehearsal')), publicKey);
    // An error of fetch can name the link, so only the status is printed.
    const status = await fetch(readFileSync('upload-url', 'utf8').trim(), { method: 'PUT', body })
      .then((response) => response.status)
      .catch(() => 0);
    process.stdout.write(status === 200 ? 'Uploaded.\n' : `The upload failed (${status}).\n`);
    if (status !== 200) process.exitCode = 1;
  } else if (action === 'open' && file) {
    const settings = open(readFileSync(file, 'utf8'), readFileSync('settings.key', 'utf8'));
    writeFileSync('site.env', `${settings}\n`, { mode: 0o600, flag: 'wx' });
    // Names only, never a value.
    const names = settings.split('\n').map((line) => line.slice(0, line.indexOf('=')));
    process.stdout.write(`${names.length} settings: ${names.join(' ')}\n`);
  } else {
    process.stderr.write('usage: settings.mjs key | send | open <file>\n');
    process.exitCode = 1;
  }
}
