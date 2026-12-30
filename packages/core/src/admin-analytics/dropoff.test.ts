import { describe, expect, it, vi } from 'vitest';
import { buildDropoffHogql, type DropoffSplit, fetchDropoff, uploadDropoff } from './dropoff';

const range = { start: '2026-11-01T00:00:00.000Z', end: '2026-12-01T00:00:00.000Z' };
const config = { host: 'http://localhost:9999', projectId: '123', key: 'local-test-placeholder' };
const queryOf = (init?: RequestInit) =>
  (JSON.parse(String(init?.body)) as { query: { query: string } }).query.query;
const respond = (rows: unknown[][]) => Response.json({ results: rows });
/** Answers the three splits; a split that is not given answers with no rows. */
const posthog = (rows: Partial<Record<DropoffSplit, unknown[][]>>) =>
  vi.fn<typeof fetch>(async (_input, init) => {
    const query = queryOf(init);
    const split = query.includes('$device_type')
      ? 'device'
      : query.includes('ui_locale')
        ? 'language'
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
  it('counts the uploader on the try page and on the image-to-3D page', () => {
    const query = buildDropoffHogql('all', range);
    const page = query.slice(
      query.indexOf("event = '$pageview'"),
      query.indexOf('AS dropUploadPage'),
    );
    for (const path of ['/try', '/image-to-3d', '/es/imagen-a-3d'])
      expect(page).toContain(`'${path}'`);
    expect(page).not.toContain('api');
    for (const event of ['photo_selected', 'render_preview_created'])
      expect(query).toContain(`event = '${event}' AND properties.source IN ('try', 'image_to_3d')`);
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
      }),
    );
    expect(result.health.error).toBeNull();
    expect(result.all?.map(({ step, count, lost }) => [step, count, lost])).toEqual([
      ['dropLanding', 200, null],
      ['dropCta', 80, 0.6],
      // Compared with the landing: a visitor can open the upload page without that click.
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
    expect(missing).toMatchObject({ all: null, device: [], language: [] });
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
