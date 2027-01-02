import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import { chmodSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { addressChange } from '../infra/server/address.mjs';
import { LEFT, MOVED, open, seal, settingsOf } from '../infra/server/settings.mjs';

const run = promisify(execFile);
const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

// The function as CloudFront gets it, out of the template.
const site = read('infra/aws/site.yml');
const code = site.match(/FunctionCode: \|\n([\s\S]*?)\n\n/)[1];
const handler = new Function(`${code}\nreturn handler;`)();
const visit = (host, { method = 'GET', uri = '/', querystring = {}, headers = {} } = {}) =>
  handler({
    viewer: { ip: '203.0.113.9' },
    request: { method, uri, querystring, headers: { host: { value: host }, ...headers } },
  });

test('the server gets the real address of the visitor, not the one a visitor sends', () => {
  const headers = { 'x-easyrender-client-ip': { value: '198.51.100.1' } };
  const request = visit('easyrender.ai', { uri: '/pricing', headers });
  assert.equal(request.uri, '/pricing');
  assert.equal(request.headers['x-easyrender-client-ip'].value, '203.0.113.9');
});

test('www leads to the same page on the one address, query included', () => {
  const querystring = {
    ref: { value: 'ABC' },
    tag: { value: 'a', multiValue: [{ value: 'a' }, { value: 'b%20c' }] },
    plain: { value: '' },
  };
  const answer = visit('www.easyrender.ai', { uri: '/es/precios', querystring });
  assert.equal(answer.statusCode, 301);
  assert.equal(
    answer.headers.location.value,
    'https://easyrender.ai/es/precios?ref=ABC&tag=a&tag=b%20c&plain',
  );
  assert.equal(visit('www.easyrender.ai').headers.location.value, 'https://easyrender.ai/');
});

test('a webhook or an API call to www is answered, because a redirect loses its body', () => {
  assert.equal(visit('www.easyrender.ai', { method: 'POST' }).statusCode, undefined);
  assert.equal(visit('www.easyrender.ai', { uri: '/api/health' }).statusCode, undefined);
});

test('the proxy takes cookies off every path CloudFront keeps, and off no other', () => {
  const kept = [...site.matchAll(/PathPattern: (\S+)/g)].map((match) => match[1]);
  const cleaned = read('infra/server/Caddyfile')
    .match(/@shared path (.+)/)[1]
    .split(' ');
  assert.ok(kept.length > 5);
  assert.deepEqual(cleaned, kept);
});

test('the address moves to CloudFront and back with one change each, over the same two records', () => {
  const names = (change) =>
    change.Changes.map(({ Action, ResourceRecordSet: set }) => `${Action} ${set.Name} ${set.Type}`);
  const there = addressChange('server', 'd1234.cloudfront.net');
  const back = addressChange('vercel');
  assert.deepEqual(names(there), ['UPSERT easyrender.ai A', 'UPSERT www.easyrender.ai CNAME']);
  assert.deepEqual(names(back), names(there));
  assert.ok(!JSON.stringify(back).includes('cloudfront'));
  assert.throws(() => addressChange('server'), /CloudFront/);
  assert.throws(() => addressChange('aws'), /server or vercel/);
});

const pair = generateKeyPairSync('rsa', { modulusLength: 2048 });

test('the settings arrive as they were, and a changed upload is refused', () => {
  const text = settingsOf({
    STRIPE_SECRET_KEY: 'sk_x=="$ \'é',
    APP_URL: 'https://easyrender.ai',
    CRON_SECRET: '',
  });
  assert.equal(text, 'APP_URL=https://easyrender.ai\nSTRIPE_SECRET_KEY=sk_x=="$ \'é');
  const sealed = seal(text, pair.publicKey);
  assert.ok(!sealed.includes('sk_x'));
  assert.equal(open(sealed, pair.privateKey), text);
  const parts = sealed.split('.');
  parts[3] = Buffer.from('other').toString('base64');
  assert.throws(() => open(parts.join('.'), pair.privateKey));
});

// Runs key, send and open one after the other; a local server stands in for the bucket.
async function handover({ isRehearsal = false, status = 200 } = {}) {
  const cwd = mkdtempSync(join(tmpdir(), 'settings-'));
  const tool = new URL('infra/server/settings.mjs', root).pathname;
  const command = (args, env = {}) =>
    run(process.execPath, [tool, ...args], { cwd, env: { PATH: process.env.PATH, ...env } });
  let upload = '';
  const bucket = createServer((request, response) => {
    request.on('data', (chunk) => {
      upload += chunk;
    });
    request.on('end', () => response.writeHead(status).end());
  });
  await new Promise((resolve) => bucket.listen(0, '127.0.0.1', resolve));
  const link = `http://127.0.0.1:${bucket.address().port}/?signature=private-link`;
  try {
    writeFileSync(join(cwd, 'public-key'), (await command(['key'])).stdout);
    writeFileSync(join(cwd, 'upload-url'), `${link}\n`);
    if (isRehearsal) writeFileSync(join(cwd, 'rehearsal'), '');
    const env = { STRIPE_SECRET_KEY: 'real-value', POSTHOG_PERSONAL_API_KEY: 'stays' };
    const sent = await command(['send'], env).catch((error) => error);
    writeFileSync(join(cwd, 'upload'), upload);
    return { cwd, command, sent, upload };
  } finally {
    bucket.close();
  }
}

test('the handover brings the settings to the server and prints none of them', async () => {
  const { cwd, command, sent, upload } = await handover();
  assert.equal(sent.stdout, 'Uploaded.\n');
  assert.ok(!upload.includes('real-value'));
  const { stdout } = await command(['open', 'upload']);
  assert.equal(stdout, '1 settings: STRIPE_SECRET_KEY\n');
  assert.equal(readFileSync(join(cwd, 'site.env'), 'utf8'), 'STRIPE_SECRET_KEY=real-value\n');
  assert.equal(statSync(join(cwd, 'site.env')).mode & 0o777, 0o600);
});

test('a rehearsal carries the names with made-up values', async () => {
  const { cwd, command } = await handover({ isRehearsal: true });
  await command(['open', 'upload']);
  assert.equal(
    readFileSync(join(cwd, 'site.env'), 'utf8'),
    'STRIPE_SECRET_KEY=made-up-stripe_secret_key\n',
  );
});

test('a refused upload fails without naming the link', async () => {
  const { sent } = await handover({ status: 403 });
  assert.equal(sent.code, 1);
  assert.equal(sent.stdout, 'The upload failed (403).\n');
  assert.ok(!sent.stderr.includes('private-link'));
});

test('every setting is either moved to our server or left where it is', () => {
  const names = [...read('.env.example').matchAll(/^(?:# )?([A-Z][A-Z0-9_]+)=/gm)].map((m) => m[1]);
  assert.deepEqual([...MOVED, ...LEFT].sort(), [...new Set(names)].sort());
  const moved = settingsOf(Object.fromEntries([...names, 'VERCEL_TOKEN'].map((n) => [n, 'x'])));
  for (const name of ['POSTHOG_PERSONAL_API_KEY', 'GA_MEASUREMENT_API_SECRET', 'SENTRY_AUTH_TOKEN'])
    assert.ok(!moved.includes(`${name}=`), name);
  assert.ok(!moved.includes('VERCEL_TOKEN'));
  assert.throws(() => settingsOf({ APP_URL: 'a\nb' }), /APP_URL has more than one line/);
});

// Stands in for the AWS command line and answers with the given states, one a question.
async function release(states, ...args) {
  const folder = mkdtempSync(join(tmpdir(), 'server-release-'));
  writeFileSync(join(folder, 'states'), `${states.join('\n')}\n`);
  writeFileSync(
    join(folder, 'aws'),
    `#!/usr/bin/env bash
case "$2" in
  send-command) printf '%s\\n' "$@" >"${folder}/sent"; echo the-command ;;
  get-command-invocation)
    head -n 1 "${folder}/states"; sed -i.bak 1d "${folder}/states" ;;
esac
`,
  );
  chmodSync(join(folder, 'aws'), 0o755);
  const script = new URL('scripts/server-release.sh', root).pathname;
  const env = {
    ...process.env,
    PATH: `${folder}:${process.env.PATH}`,
    SERVER_INSTANCE_ID: 'i-0',
    AWS_REGION: 'us-west-1',
    PAUSE: '0',
    ATTEMPTS: '5',
  };
  const result = await run('bash', [script, ...args], { env }).catch((error) => error);
  return { ...result, sent: readFileSync(join(folder, 'sent'), 'utf8') };
}

test('a release waits until the server has it', async () => {
  const link = 'https://x.blob.core.windows.net/a?sig=b%2Bc&se=1';
  const { stdout, code, sent } = await release(
    ['Pending', 'InProgress', 'Success'],
    'v1.2.3',
    link,
    'f'.repeat(64),
  );
  assert.equal(code, undefined);
  assert.match(stdout, /v1\.2\.3 is live/);
  const values = JSON.parse(sent.split('\n').find((line) => line.startsWith('{')));
  assert.deepEqual(values, { Tag: ['v1.2.3'], Url: [link], Digest: ['f'.repeat(64)] });
});

test('a release that fails or never ends stops the workflow', async () => {
  assert.equal((await release(['InProgress', 'Failed'], 'v1.2.3')).code, 1);
  assert.equal((await release(Array(9).fill('InProgress'), 'v1.2.3')).code, 1);
});
