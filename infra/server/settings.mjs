// Moves the settings of the site from Vercel to our own server without anybody seeing them. Vercel
// does not show a secret again after it is saved: only a build can read it.
//
//   node settings.mjs key            # on the server: makes the key pair in the current folder
//   node settings.mjs seal <key>     # in a Vercel build, next to .env.example: prints them locked
//   node settings.mjs open <file>    # on the server: reads what `seal` printed, writes the settings
//
// What a build prints is useless without the private key, which never leaves the server.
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
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const MARK = 'EASYRENDER-SETTINGS';
const LINE = 160;
const padding = { padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' };

// What Vercel sets for itself, and what has another value or none on our server.
const NOT_MOVED =
  /^(VERCEL|TURBO|NX_|AWS_ROLE_ARN$|AWS_(ACCESS_KEY_ID|SECRET_ACCESS_KEY|SESSION_TOKEN)$|DATABASE_SECRET_ID$|DEPLOY_|SENTRY_AUTH_TOKEN$)/;

/** The settings among `env` that the app knows (`names`, from .env.example), one NAME=value a line. */
export function settingsOf(env, names) {
  const moved = names.filter((name) => !NOT_MOVED.test(name) && env[name]);
  for (const name of moved)
    if (/[\r\n]/.test(env[name])) throw new Error(`${name} has more than one line`);
  return moved.map((name) => `${name}=${env[name]}`).join('\n');
}

export function namesIn(example) {
  return [...example.matchAll(/^(?:# )?([A-Z][A-Z0-9_]+)=/gm)].map((match) => match[1]);
}

export function seal(text, publicKey) {
  const key = randomBytes(32);
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const body = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  const parts = [publicEncrypt({ key: publicKey, ...padding }, key), iv, cipher.getAuthTag(), body];
  const sealed = parts.map((part) => part.toString('base64')).join('.');
  const lines = sealed.match(new RegExp(`.{1,${LINE}}`, 'g'));
  // Numbered, because a log does not promise an order.
  return lines.map((line, index) => `${MARK} ${index + 1}/${lines.length} ${line}`).join('\n');
}

export function open(log, privateKey) {
  const found = new Map();
  let total = 0;
  for (const match of log.matchAll(new RegExp(`${MARK} (\\d+)/(\\d+) ([A-Za-z0-9+/=.]+)`, 'g'))) {
    found.set(Number(match[1]), match[3]);
    total = Number(match[2]);
  }
  if (!total || found.size !== total) throw new Error(`${found.size} of ${total} lines are there`);
  const sealed = Array.from({ length: total }, (_, index) => found.get(index + 1)).join('');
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
  } else if (action === 'seal' && file) {
    const publicKey = createPublicKey({
      key: Buffer.from(file, 'base64'),
      format: 'der',
      type: 'spki',
    });
    const names = namesIn(readFileSync('.env.example', 'utf8'));
    process.stdout.write(`${seal(settingsOf(process.env, names), publicKey)}\n`);
  } else if (action === 'open' && file) {
    const settings = open(readFileSync(file, 'utf8'), readFileSync('settings.key', 'utf8'));
    writeFileSync('site.env', `${settings}\n`, { mode: 0o600, flag: 'wx' });
    // Names only, never a value.
    const names = settings.split('\n').map((line) => line.slice(0, line.indexOf('=')));
    process.stdout.write(`${names.length} settings: ${names.join(' ')}\n`);
  } else {
    process.stderr.write('usage: settings.mjs key | seal <key> | open <file>\n');
    process.exitCode = 1;
  }
}
