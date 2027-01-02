import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import { chmodSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { addressChange } from '../infra/server/address.mjs';
import { namesIn, open, seal, settingsOf } from '../infra/server/settings.mjs';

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

test('the settings arrive as they were, also out of a log that changes the order', () => {
  const text = settingsOf(
    { STRIPE_SECRET_KEY: 'sk_x=="$ \'é', APP_URL: 'https://easyrender.ai', CRON_SECRET: '' },
    ['STRIPE_SECRET_KEY', 'APP_URL', 'CRON_SECRET'],
  );
  assert.equal(text, 'STRIPE_SECRET_KEY=sk_x=="$ \'é\nAPP_URL=https://easyrender.ai');
  const printed = seal(text, pair.publicKey);
  assert.ok(!printed.includes('sk_x'));
  const log = printed
    .split('\n')
    .reverse()
    .map((line) => `12:00:01 ${line}`)
    .join('\n');
  assert.equal(open(log, pair.privateKey), text);
});

test('the three commands of the handover work one after the other', async () => {
  const cwd = mkdtempSync(join(tmpdir(), 'settings-'));
  const tool = new URL('infra/server/settings.mjs', root).pathname;
  const command = (args, env = {}) =>
    run(process.execPath, [tool, ...args], { cwd, env: { PATH: process.env.PATH, ...env } });
  writeFileSync(join(cwd, '.env.example'), 'STRIPE_SECRET_KEY=\nAWS_ROLE_ARN=\n');
  const key = (await command(['key'])).stdout.trim();
  const env = { STRIPE_SECRET_KEY: 'made-up', AWS_ROLE_ARN: 'stays' };
  const sealed = (await command(['seal', key], env)).stdout;
  writeFileSync(join(cwd, 'log'), sealed);
  const { stdout } = await command(['open', 'log']);
  assert.equal(stdout, '1 settings: STRIPE_SECRET_KEY\n');
  assert.ok(!sealed.includes('made-up'));
  assert.equal(readFileSync(join(cwd, 'site.env'), 'utf8'), 'STRIPE_SECRET_KEY=made-up\n');
  assert.equal(statSync(join(cwd, 'site.env')).mode & 0o777, 0o600);
});

test('a log with a line missing is refused', () => {
  const lines = seal('A=1', pair.publicKey).split('\n');
  assert.ok(lines.length > 1);
  assert.throws(() => open(lines.slice(1).join('\n'), pair.privateKey), /lines are there/);
});

test('only settings the app knows are moved, and none that belongs to Vercel', () => {
  const names = namesIn(read('.env.example'));
  assert.ok(names.includes('DATABASE_URL') && names.includes('BETTER_AUTH_SECRET'));
  const env = Object.fromEntries([...names, 'VERCEL_TOKEN', 'PATH'].map((name) => [name, 'x']));
  const moved = settingsOf(env, [...names, 'VERCEL_TOKEN'])
    .split('\n')
    .map((line) => line.split('=')[0]);
  for (const name of ['DATABASE_URL', 'EMAIL_TOKEN_SECRET', 'CRON_SECRET'])
    assert.ok(moved.includes(name), name);
  for (const name of ['AWS_ROLE_ARN', 'DEPLOY_ENV', 'VERCEL_TOKEN', 'PATH'])
    assert.ok(!moved.includes(name), name);
  assert.throws(() => settingsOf({ KEY: 'a\nb' }, ['KEY']), /KEY has more than one line/);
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
