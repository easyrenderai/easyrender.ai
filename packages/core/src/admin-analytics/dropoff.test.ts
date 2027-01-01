import { DatabaseSync } from 'node:sqlite';
import { describe, expect, it, vi } from 'vitest';
import { HOME_PATHS } from '../upload-pages';
import { buildDropoffHogql, type DropoffSplit, fetchDropoff, uploadDropoff } from './dropoff';

const range = { start: '2026-11-01T00:00:00.000Z', end: '2026-12-01T00:00:00.000Z' };
const config = { host: 'http://localhost:9999', projectId: '123', key: 'local-test-placeholder' };
const queryOf = (init?: RequestInit) =>
  (JSON.parse(String(init?.body)) as { query: { query: string } }).query.query;
const respond = (rows: unknown[][]) => Response.json({ results: rows });
/** Answers the four splits; a split that is not given answers with no rows. */
const posthog = (rows: Partial<Record<DropoffSplit, unknown[][]>>) =>
  vi.fn<typeof fetch>(async (_input, init) => {
    const query = queryOf(init);
    const split = query.includes('$device_type')
      ? 'device'
      : query.includes('ui_locale')
        ? 'language'
        : query.includes('dropPageOpened')
          ? 'uploader'
          : 'all';
    return respond(rows[split] ?? []);
  });
const lossOf = (steps: Array<{ step: string; lost: number | null }> | null) =>
  Object.fromEntries((steps ?? []).map(({ step, lost }) => [step, lost]));

describe('drop-off HogQL', () => {
  it('counts ids, not clicks, and leaves out local development, returns and repeated reports', () => {
    const query = buildDropoffHogql('all', range);
    expect(query).toContain("uniqIf(distinct_id, event = 'try_cta_clicked') AS dropCta");
    expect(query).not.toContain('countIf');
    expect(query).toContain("coalesce(toString(properties.$host), '') NOT LIKE 'localhost%'");
    const landing = query.slice(query.indexOf('landing_view'), query.indexOf('AS dropLanding'));
    expect(landing).toContain("NOT IN ('accounts.google.com', 'checkout.stripe.com'");
    expect(landing).toContain("properties.is_repeat), '') NOT IN ('true', '1')");
    expect(query).toContain("timestamp < toDateTime('2026-12-01 00:00:00', 'UTC')");
    expect(query).toContain('LIMIT 1000');
  });
  it('counts a visit to the try and image-to-3D pages, never a visit to the home, as reaching the uploader', () => {
    const query = buildDropoffHogql('all', range);
    const page = query.slice(
      query.indexOf("event = '$pageview'"),
      query.indexOf('AS dropUploadPage'),
    );
    for (const path of ['/try', '/image-to-3d', '/es/imagen-a-3d'])
      expect(page).toContain(`'${path}'`);
    for (const path of HOME_PATHS) expect(page).not.toContain(`'${path}'`);
    expect(page).not.toContain('api');
    for (const event of ['photo_selected', 'render_preview_created'])
      expect(query).toContain(
        `event = '${event}' AND properties.source IN ('home', 'try', 'image_to_3d')`,
      );
  });
  it('rejects an unknown split and an injected date', () => {
    expect(() => buildDropoffHogql("all'; DROP" as DropoffSplit, range)).toThrow(
      'Unknown analytics dimension',
    );
    expect(() => buildDropoffHogql('toString' as DropoffSplit, range)).toThrow(
      'Unknown analytics dimension',
    );
    expect(() => buildDropoffHogql('all', { ...range, start: "2026-11-01' OR 1=1" })).toThrow(
      'Invalid ISO',
    );
  });
});

type TestEvent = [id: string, event: string, properties?: Record<string, unknown>];
/** Runs the real query on these events. SQLite reads the HogQL once its few functions exist. */
function count(split: DropoffSplit, events: TestEvent[]) {
  const db = new DatabaseSync(':memory:');
  db.function('toString', (value) => (value === null ? null : String(value)));
  db.function('toDateTime', { varargs: true }, (value) => value);
  db.function('multiIf', { varargs: true }, (...args) => {
    for (let i = 0; i + 1 < args.length; i += 2) if (args[i]) return args[i + 1];
    return args[args.length - 1];
  });
  db.exec('CREATE TABLE events (distinct_id, event, properties, timestamp)');
  const insert = db.prepare("INSERT INTO events VALUES (?, ?, ?, '2026-11-10 12:00:00')");
  for (const [id, event, properties = {}] of events)
    insert.run(id, event, JSON.stringify(properties));
  const sql = buildDropoffHogql(split, range)
    .replace(
      /uniqIf\(distinct_id, (.*?)\) AS (\w+)/g,
      (_match, when, step) => `count(DISTINCT CASE WHEN ${when} THEN distinct_id END) AS ${step}`,
    )
    .replace(/properties\.(\$?\w+)/g, (_match, name) => `json_extract(properties, '$."${name}"')`);
  return db.prepare(sql).all() as Array<Record<string, number | string>>;
}
const visit = (id: string, path: string, isRepeat = false): TestEvent => [
  id,
  '$pageview',
  { $pathname: path, ...(isRepeat ? { is_repeat: true } : {}) },
];
const landing = (id: string, isRepeat = false): TestEvent => [
  id,
  'landing_view',
  isRepeat ? { is_repeat: true } : {},
];
const upload = (id: string, source: string): TestEvent[] => [
  [id, 'photo_selected', { source }],
  [id, 'render_preview_created', { source }],
  [id, 'gate_viewed'],
];

describe('counting the uploader of the home', () => {
  const events: TestEvent[] = [
    // Two people read the home and leave; a third uploads there.
    ...['reader', 'reader-es', 'home'].map((id) => landing(id)),
    visit('reader', '/'),
    visit('reader-es', '/es'),
    visit('home', '/'),
    ...upload('home', 'home'),
    // One more tries the home with a file that is refused before it counts as chosen.
    landing('refused'),
    visit('refused', '/'),
    ['refused', 'photo_upload_failed', { source: 'home', reason: 'file_type' }],
    // The link to the try page, and no photo.
    landing('clicker'),
    visit('clicker', '/'),
    ['clicker', 'try_cta_clicked', { placement: 'closing' }],
    visit('clicker', '/try'),
    // A visit reported again under a second id, which is the one that uploads: one visitor.
    landing('tool'),
    visit('tool', '/es/imagen-a-3d'),
    landing('tool-again', true),
    visit('tool-again', '/es/imagen-a-3d', true),
    ...upload('tool-again', 'image_to_3d'),
  ];

  it('keeps landing and reaching the uploader apart, and no step larger than the one before', () => {
    const [all] = count('all', events);
    expect(all).toMatchObject({
      dropLanding: 6,
      dropCta: 1,
      // The home upload, the refused file, the try page and the image-to-3D page. Not the readers.
      dropUploadPage: 4,
      dropPhoto: 2,
      dropUploadFailed: 1,
      dropPreview: 2,
      dropGate: 2,
    });
  });
  it('counts a visitor who uploads on the home in every step but the click on a link', () => {
    const [all] = count('all', [landing('home'), visit('home', '/es'), ...upload('home', 'home')]);
    expect(all).toMatchObject({
      dropLanding: 1,
      dropCta: 0,
      dropUploadPage: 1,
      dropPhoto: 1,
      dropPreview: 1,
      dropGate: 1,
    });
  });
  it('compares the home with the other pages by the visits of each', () => {
    const rows = count('uploader', events);
    const of = (segment: string) => rows.find((row) => row.segment === segment);
    expect(of('home')).toMatchObject({
      dropPageOpened: 5,
      dropPhoto: 1,
      dropUploadFailed: 1,
      dropPreview: 1,
    });
    expect(of('try')).toMatchObject({ dropPageOpened: 1, dropPhoto: 0, dropPreview: 0 });
    expect(of('image_to_3d')).toMatchObject({ dropPageOpened: 1, dropPhoto: 1, dropPreview: 1 });
  });
});

describe('browser drop-off', () => {
  it('returns each step with the share lost since the step it compares with', async () => {
    const result = await fetchDropoff(
      range,
      config,
      posthog({
        all: [['all', 200, 80, 100, 40, 8, 30, 30, 15, 4, 6]],
        device: [
          ['dropPhone', 150, 60, 70, 20, 6, 15, 15, 5, 1, 1],
          ['dropDesktop', 50, 20, 30, 20, 2, 15, 15, 10, 3, 5],
        ],
        language: [['es', 200, 80, 100, 40, 8, 30, 30, 15, 4, 6]],
        uploader: [
          ['unknown', 0, 0, 0, 0],
          ['home', 180, 9, 2, 6],
        ],
      }),
    );
    expect(result.health.error).toBeNull();
    expect(result.all?.map(({ step, count, lost }) => [step, count, lost])).toEqual([
      ['dropLanding', 200, null],
      ['dropCta', 80, 0.6],
      // Compared with the landing: a visitor can reach the uploader without that click.
      ['dropUploadPage', 100, 0.5],
      ['dropPhoto', 40, 0.6],
      // Some failures come before a chosen photo is counted: a count, never a percentage.
      ['dropUploadFailed', 8, null],
      ['dropPreview', 30, 0.25],
      ['dropGate', 30, 0],
      ['dropGateOpened', 15, 0.5],
      // Signed-in people who did not all come through this path: a count, never a percentage.
      ['dropBlocked', 4, null],
      ['dropCheckoutOpened', 6, null],
    ]);
    expect(result.device.map((segment) => segment.value)).toEqual(['dropPhone', 'dropDesktop']);
    expect(lossOf(result.device[1].steps).dropGateOpened).toBeCloseTo(1 / 3);
    // The three pages, always in the same order; one without events is a zero.
    expect(result.uploader.map(({ value }) => value)).toEqual(['home', 'try', 'image_to_3d']);
    expect(result.uploader[0].steps.map(({ step, count, lost }) => [step, count, lost])).toEqual([
      ['dropPageOpened', 180, null],
      ['dropPhoto', 9, 0.95],
      ['dropUploadFailed', 2, null],
      ['dropPreview', 6, 1 - 6 / 9],
    ]);
    expect(result.uploader[1].steps.every(({ count }) => count === 0)).toBe(true);
    expect(JSON.stringify(result)).not.toContain(config.key);
  });
  it('gives no percentage over an empty step or over a smaller one', async () => {
    const result = await fetchDropoff(
      range,
      config,
      posthog({ all: [['all', 0, 0, 5, 9, 0, 9, 0, 0, 0, 0]] }),
    );
    const lost = lossOf(result.all);
    expect(lost.dropCta).toBeNull(); // nobody landed
    expect(lost.dropPhoto).toBeNull(); // more photos than opened pages
    expect(lost.dropGate).toBe(1); // everybody left here
    expect(lost.dropGateOpened).toBeNull();
  });
  it('is a real zero when PostHog answers with nothing', async () => {
    const result = await fetchDropoff(range, config, posthog({}));
    expect(result.all?.every(({ count, lost }) => count === 0 && lost === null)).toBe(true);
    expect(result.device).toEqual([]);
  });
  it('is unavailable, never zero, without configuration or when a query fails', async () => {
    const fetcher = vi.fn<typeof fetch>();
    const missing = await fetchDropoff(range, { ...config, key: '' }, fetcher);
    expect(missing).toMatchObject({ all: null, device: [], language: [], uploader: [] });
    expect(missing.health).toMatchObject({
      configured: false,
      missing: ['POSTHOG_PERSONAL_API_KEY'],
    });
    expect(fetcher).not.toHaveBeenCalled();

    const failing = await fetchDropoff(
      range,
      config,
      vi.fn<typeof fetch>(async (_input, init) =>
        queryOf(init).includes('ui_locale')
          ? new Response('', { status: 500 })
          : respond([['all', 10]]),
      ),
    );
    expect(failing.all).toBeNull();
    expect(failing.health.error).toContain('PostHog unavailable');
  });
});

const at = (day: number) => new Date(Date.UTC(2026, 10, day));
type Input = Parameters<typeof uploadDropoff>[0];
const render = (values: Partial<Input['renders'][number]>) =>
  ({
    id: 'r',
    userId: null,
    anonId: 'a',
    source: 'web',
    status: 'preview_ready',
    sheetKey: 'sheet',
    glbKey: null,
    previewCompletedAt: at(5),
    completedAt: null,
    createdAt: at(5),
    ...values,
  }) as Input['renders'][number];
const user = (id: string, createdAt: Date) => ({ id, createdAt }) as Input['users'][number];
const purchase = (userId: string, createdAt: Date) =>
  ({ userId, createdAt, status: 'pending', packId: 'payg' }) as Input['purchases'][number];
const payment = (userId: string, when: Date, gross = 10) =>
  ({ userId, at: when.toISOString(), gross }) as Parameters<typeof uploadDropoff>[1][number];
const countsOf = (steps: ReturnType<typeof uploadDropoff>) =>
  Object.fromEntries(steps.map(({ step, count }) => [step, count]));

describe('upload to payment', () => {
  it('follows each person from the first upload to the payment, once however many photos', () => {
    const steps = uploadDropoff(
      {
        users: [user('buyer', at(6)), user('leaver', at(6)), user('subscriber', at(6))],
        renders: [
          render({ anonId: 'left' }),
          render({ anonId: 'broken', sheetKey: null, previewCompletedAt: null }),
          render({ anonId: 'buyer', userId: 'buyer' }),
          render({ anonId: 'buyer', userId: 'buyer', completedAt: at(9) }),
          render({ anonId: 'leaver', userId: 'leaver' }),
          render({ anonId: 'subscriber', userId: 'subscriber' }),
        ],
        purchases: [purchase('buyer', at(8)), purchase('leaver', at(8))],
      },
      // A subscription has no row before it is paid: the payment proves its checkout.
      [payment('buyer', at(8)), payment('subscriber', at(8))],
      range,
    );
    expect(steps.map(({ step, count }) => [step, count])).toEqual([
      ['dropUploaded', 5],
      ['dropPreviewReady', 4],
      ['dropAccount', 3],
      ['dropCheckout', 3],
      ['dropPaid', 2],
      ['dropModel', 1],
    ]);
    expect(steps[1].lost).toBeCloseTo(0.2);
    expect(steps[4].lost).toBeCloseTo(1 / 3);
    expect(steps[5]).toMatchObject({ base: 'dropAccount' });
  });
  it('leaves out members, agents and what happened before the upload or after the range', () => {
    const steps = uploadDropoff(
      {
        users: [user('member', at(1)), user('new', at(6)), user('late', new Date('2026-12-03'))],
        renders: [
          render({ anonId: 'member', userId: 'member' }),
          render({ anonId: 'agent', source: 'mcp' }),
          render({ anonId: 'team', userId: 'excluded-account' }),
          render({ anonId: 'old', createdAt: new Date('2026-10-20') }),
          render({ anonId: 'new', userId: 'new' }),
          render({ anonId: 'late', userId: 'late' }),
        ],
        purchases: [purchase('new', new Date('2026-12-02'))],
      },
      [payment('new', at(4)), payment('new', at(7), 0)],
      range,
    );
    expect(countsOf(steps)).toEqual({
      dropUploaded: 2,
      dropPreviewReady: 2,
      dropAccount: 1,
      dropCheckout: 0,
      dropPaid: 0,
      dropModel: 0,
    });
  });
  it('gives no percentage when nobody uploaded', () => {
    const steps = uploadDropoff({ users: [], renders: [], purchases: [] }, [], range);
    expect(steps.every(({ count, lost }) => count === 0 && lost === null)).toBe(true);
  });
});
