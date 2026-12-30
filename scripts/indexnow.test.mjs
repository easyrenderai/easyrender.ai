import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { promisify } from 'node:util';
import {
  ENDPOINT,
  formatSummary,
  KEY,
  KEY_LOCATION,
  parseSitemap,
  run,
  SITE,
  selectUrls,
} from './indexnow.mjs';

const NOW = new Date('2026-12-30T14:00:00Z');
const script = new URL('./indexnow.mjs', import.meta.url).pathname;

const node = (loc, lastmod) =>
  `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<image:image><image:loc>${SITE}/photo.webp</image:loc></image:image></url>`;

const PAGES = {
  '/sitemap.xml': `<sitemapindex><sitemap><loc>${SITE}/sitemap-en.xml</loc></sitemap><sitemap><loc>${SITE}/sitemap-es.xml</loc></sitemap></sitemapindex>`,
  '/sitemap-en.xml': `<urlset>${node(SITE)}${node(`${SITE}/learn/new`, '2026-12-30T00:00:00.000Z')}${node(`${SITE}/learn/old`, '2026-11-30')}</urlset>`,
  '/sitemap-es.xml': `<urlset>${node(`${SITE}/es/learn/nuevo`, '2026-12-28')}</urlset>`,
  [`/${KEY}.txt`]: KEY,
};

/** Production and IndexNow. `answers` are the endpoint's replies in order; `pages` overrides. */
function fakeWeb({ answers = [200], pages = {} } = {}) {
  const posts = [];
  const waits = [];
  const queue = [...answers];
  return {
    posts,
    waits,
    options: {
      now: NOW,
      sleep: async (ms) => waits.push(ms),
      fetchImpl: async (url, init) => {
        if (String(url) === ENDPOINT) {
          posts.push({ method: init.method, headers: init.headers, body: JSON.parse(init.body) });
          const answer = queue.shift();
          if (answer instanceof Error) throw answer;
          return typeof answer === 'number' ? new Response('', { status: answer }) : answer;
        }
        const body = { ...PAGES, ...pages }[String(url).slice(SITE.length)];
        return new Response(body ?? 'missing', { status: body === undefined ? 404 : 200 });
      },
    },
  };
}

test('reads page locs and lastmod, never image locs, and decodes entities', () => {
  assert.deepEqual(
    parseSitemap(`<urlset>${node(`${SITE}/a?x=1&amp;y=2`, '2026-12-01')}${node(`${SITE}/b`)}`),
    [{ loc: `${SITE}/a?x=1&y=2`, lastmod: '2026-12-01' }, { loc: `${SITE}/b` }],
  );
});

test('the window is today and the three days before, in either date format', () => {
  const entries = [
    ['today', '2026-12-30T00:00:00.000Z'],
    ['edge', '2026-12-27'],
    ['past', '2026-12-26T23:59:59.000Z'],
    ['future', '2026-12-31'],
    ['malformed', 'soon'],
    ['undated', undefined],
  ].map(([path, lastmod]) => ({ loc: `${SITE}/${path}`, lastmod }));
  assert.deepEqual(selectUrls(entries, { now: NOW }), [`${SITE}/today`, `${SITE}/edge`]);
});

test('only https://easyrender.ai URLs are selected, each once, even with --all', () => {
  const lastmod = '2026-12-30';
  const entries = [
    SITE,
    `${SITE}/pricing`,
    `${SITE}/pricing`,
    'http://easyrender.ai/pricing',
    'https://www.easyrender.ai/pricing',
    'https://easyrender.ai.example.com/',
    'https://easyrender.ai@example.com/',
    '/pricing',
  ].map((loc) => ({ loc, lastmod }));
  for (const isAll of [true, false])
    assert.deepEqual(selectUrls(entries, { now: NOW, isAll }), [SITE, `${SITE}/pricing`]);
});

test('sends the recent URLs of every sitemap in one request', async () => {
  const web = fakeWeb();
  const report = await run(web.options);
  assert.equal(report.status, 200);
  assert.equal(web.posts.length, 1);
  assert.equal(web.posts[0].method, 'POST');
  assert.equal(web.posts[0].headers['content-type'], 'application/json; charset=utf-8');
  assert.deepEqual(web.posts[0].body, {
    host: 'easyrender.ai',
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: [`${SITE}/learn/new`, `${SITE}/es/learn/nuevo`],
  });
});

test('--all also sends the pages with an old lastmod or none, and 202 is a success', async () => {
  const web = fakeWeb({ answers: [202] });
  const report = await run({ ...web.options, isAll: true });
  assert.equal(report.status, 202);
  assert.deepEqual(web.posts[0].body.urlList, [
    SITE,
    `${SITE}/learn/new`,
    `${SITE}/learn/old`,
    `${SITE}/es/learn/nuevo`,
  ]);
});

test('a dry run lists the URLs and sends nothing', async () => {
  const web = fakeWeb();
  const report = await run({ ...web.options, isDryRun: true });
  assert.equal(web.posts.length, 0);
  assert.match(formatSummary(report), /dry run, nothing sent/);
  assert.match(formatSummary(report), /Selected \*\*2\*\* of 4 URLs.*1 have no lastmod/);
});

test('a quiet day sends nothing and passes', async () => {
  const web = fakeWeb();
  const report = await run({ ...web.options, now: new Date('2027-02-01T00:00:00Z') });
  assert.equal(web.posts.length, 0);
  assert.match(formatSummary(report), /nothing to send/);
});

for (const [name, answer] of [
  ['a 429', 429],
  ['a 5xx', 503],
  ['a network error', new Error('socket closed')],
]) {
  test(`${name} is retried once and can recover`, async () => {
    const web = fakeWeb({ answers: [answer, 200] });
    assert.equal((await run(web.options)).status, 200);
    assert.equal(web.posts.length, 2);
    assert.deepEqual(web.waits, [30_000]);
  });
}

test('a second 5xx fails with the status', async () => {
  const web = fakeWeb({ answers: [500, 502] });
  await assert.rejects(run(web.options), /HTTP 502/);
  assert.equal(web.posts.length, 2);
});

test('Retry-After is honoured, and one that is too long ends the run without a retry', async () => {
  const limited = (seconds) =>
    new Response('', { status: 429, headers: { 'retry-after': String(seconds) } });
  const short = fakeWeb({ answers: [limited(60), 200] });
  await run(short.options);
  assert.deepEqual(short.waits, [60_000]);

  const long = fakeWeb({ answers: [limited(3600)] });
  await assert.rejects(run(long.options), /HTTP 429: too many requests/);
  assert.equal(long.posts.length, 1);
});

test('a refusal is not retried and says why', async () => {
  const web = fakeWeb({ answers: [new Response('{"code":"InvalidKey"}', { status: 403 })] });
  await assert.rejects(run(web.options), /HTTP 403: the key was not accepted.*InvalidKey/);
  assert.equal(web.posts.length, 1);
});

test('nothing is sent when a sitemap cannot be read, is empty, or the key is not live', async () => {
  for (const [pages, message] of [
    [{ '/sitemap-es.xml': undefined }, /sitemap-es\.xml answered HTTP 404/],
    [{ '/sitemap.xml': '<html></html>' }, /lists no URL/],
    [{ [`/${KEY}.txt`]: undefined }, /\.txt answered HTTP 404/],
    [{ [`/${KEY}.txt`]: 'other' }, /does not contain the key/],
  ]) {
    const web = fakeWeb({ pages });
    await assert.rejects(run(web.options), message);
    assert.equal(web.posts.length, 0);
  }
});

test('the site hosts the key file the script points at', () => {
  assert.match(KEY, /^[a-f0-9]{32}$/);
  const file = new URL(`../apps/web/public/${KEY}.txt`, import.meta.url);
  assert.equal(readFileSync(file, 'utf8'), KEY);
});

test('a mistyped option stops the script before it reads or sends anything', async () => {
  await assert.rejects(promisify(execFile)('node', [script, '--dryrun']), (error) => {
    assert.equal(error.code, 1);
    assert.match(error.stdout, /::error title=IndexNow::unknown option --dryrun/);
    return true;
  });
});
