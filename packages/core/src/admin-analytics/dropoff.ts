import { UPLOAD_PAGE_PATHS, UPLOAD_SOURCES, UPLOADER_PATHS } from '../upload-pages';
import type { Snapshot } from './database';
import { modelCompletedAt, type Range, sheetCompletedAt } from './helpers';
import type { Finance } from './report';
import {
  type AnalyticsRange,
  hogqlDates,
  MAX_ROWS,
  type PosthogConfig,
  posthogConfig,
  runHogql,
  type SourceHealth,
} from './sources';

/**
 * `lost` is the share of `base` that did not reach this step. It is null when there is no step to
 * compare with, when that step is empty, and when this step counts more ids than it: the two
 * counts then describe different people and a percentage would be false.
 */
export type DropoffStep = {
  step: string;
  base: string | null;
  count: number;
  lost: number | null;
};
export type DropoffSegment = { value: string; steps: DropoffStep[] };
export type BrowserDropoff = {
  health: SourceHealth;
  /** Null when PostHog is missing, failing or incomplete: never zero. */
  all: DropoffStep[] | null;
  device: DropoffSegment[];
  language: DropoffSegment[];
  /** One segment per page with an uploader, always in the order of `UPLOAD_SOURCES`. */
  uploader: DropoffSegment[];
};

type StepDefinition = { step: string; base: string | null };
function withLoss(definitions: readonly StepDefinition[], counts: number[]): DropoffStep[] {
  const byStep = new Map(definitions.map(({ step }, index) => [step, counts[index] ?? 0]));
  return definitions.map(({ step, base }) => {
    const count = byStep.get(step) ?? 0;
    const from = base ? (byStep.get(base) ?? 0) : 0;
    return { step, base, count, lost: from > 0 && count <= from ? 1 - count / from : null };
  });
}

const text = (property: string) => `coalesce(toString(properties.${property}), '')`;
// The sign-in and checkout pages of other companies send people back: that is not a new landing.
const RETURN_HOSTS = ['accounts.google.com', 'checkout.stripe.com', 'billing.stripe.com'];
// One visitor can report the same page under two ids (see `is_repeat` in docs/analytics.md).
const FIRST_REPORT = `${text('is_repeat')} NOT IN ('true', '1')`;
const oneOf = (values: readonly string[]) => values.map((value) => `'${value}'`).join(', ');
// Every page with the uploader counts: the home, the try page and the public image-to-3D page.
const FROM_UPLOADER = `properties.source IN (${oneOf(UPLOAD_SOURCES)})`;

const openedPage = (paths: readonly string[]) =>
  `event = '$pageview' AND properties.$pathname IN (${oneOf(paths)}) AND ${FIRST_REPORT}`;
const PHOTO_CHOSEN = `event = 'photo_selected' AND ${FROM_UPLOADER}`;
const PREVIEW_STARTED = `event = 'render_preview_created' AND ${FROM_UPLOADER}`;
/**
 * The home also has an uploader, but a visit to the home is a landing. It counts from the moment
 * somebody gives it a photo, a refused one included, so nobody reaches a later step without this
 * one. The other two pages count by their visit only: a visitor can report the visit under one id
 * and the photo under the next (see `is_repeat`), and counting both would make them two people.
 */
const USED_HOME_UPLOADER =
  "event IN ('photo_selected', 'photo_upload_failed') AND properties.source = 'home'";

/**
 * Browser events in the order of the path. A visitor can reach the uploader without a CTA click,
 * so both compare with the landing. The last two are for signed-in people, who did not all come
 * through this path, so they compare with nothing.
 */
const BROWSER_STEPS = [
  {
    step: 'dropLanding',
    base: null,
    when: `event = 'landing_view' AND ${text('referrer_host')} NOT IN (${oneOf(RETURN_HOSTS)}) AND ${FIRST_REPORT}`,
  },
  { step: 'dropCta', base: 'dropLanding', when: "event = 'try_cta_clicked'" },
  {
    step: 'dropUploadPage',
    base: 'dropLanding',
    when: `(${openedPage(UPLOAD_PAGE_PATHS)}) OR (${USED_HOME_UPLOADER})`,
  },
  { step: 'dropPhoto', base: 'dropUploadPage', when: PHOTO_CHOSEN },
  // A file of the wrong type fails before `photo_selected`, so this is a count and not a share.
  { step: 'dropUploadFailed', base: null, when: "event = 'photo_upload_failed'" },
  { step: 'dropPreview', base: 'dropPhoto', when: PREVIEW_STARTED },
  { step: 'dropGate', base: 'dropPreview', when: "event = 'gate_viewed'" },
  { step: 'dropGateOpened', base: 'dropGate', when: "event = 'gate_dialog_opened'" },
  { step: 'dropBlocked', base: null, when: "event = 'build_blocked_insufficient_credits'" },
  { step: 'dropCheckoutOpened', base: null, when: "event = 'checkout_started'" },
] as const;
/** The same uploader on each of its pages. Here the home counts by its visits, like the others. */
const UPLOADER_STEPS = [
  {
    step: 'dropPageOpened',
    base: null,
    when: openedPage(UPLOAD_SOURCES.flatMap((source) => UPLOADER_PATHS[source])),
  },
  { step: 'dropPhoto', base: 'dropPageOpened', when: PHOTO_CHOSEN },
  { step: 'dropUploadFailed', base: null, when: "event = 'photo_upload_failed'" },
  { step: 'dropPreview', base: 'dropPhoto', when: PREVIEW_STARTED },
] as const;
const EVENTS = [
  'landing_view',
  '$pageview',
  'try_cta_clicked',
  'photo_selected',
  'photo_upload_failed',
  'render_preview_created',
  'gate_viewed',
  'gate_dialog_opened',
  'build_blocked_insufficient_credits',
  'checkout_started',
];
const SEGMENTS = {
  all: "'all'",
  device:
    "multiIf(properties.$device_type = 'Mobile', 'dropPhone', properties.$device_type = 'Desktop', 'dropDesktop', properties.$device_type = 'Tablet', 'dropTablet', 'unknown')",
  language: `multiIf(${['en', 'es', 'de', 'fr', 'it', 'pt']
    .map((locale) => `substring(${text('ui_locale')}, 1, 2) = '${locale}', '${locale}'`)
    .join(', ')}, 'unknown')`,
  uploader: `multiIf(${UPLOAD_SOURCES.map(
    (source) =>
      `event = '$pageview' AND properties.$pathname IN (${oneOf(UPLOADER_PATHS[source])}), '${source}'`,
  ).join(
    ', ',
  )}, event != '$pageview' AND ${FROM_UPLOADER}, toString(properties.source), 'unknown')`,
} as const;
export type DropoffSplit = keyof typeof SEGMENTS;
const stepsOf = (split: DropoffSplit) => (split === 'uploader' ? UPLOADER_STEPS : BROWSER_STEPS);

/** Only fixed expressions and validated UTC instants enter HogQL. Ids are counted once per step. */
export function buildDropoffHogql(split: DropoffSplit, range: AnalyticsRange) {
  if (!Object.hasOwn(SEGMENTS, split)) throw new Error('Unknown analytics dimension');
  const definitions = stepsOf(split);
  const steps = definitions
    .map(({ step, when }) => `uniqIf(distinct_id, ${when}) AS ${step}`)
    .join(', ');
  const local = ['localhost', '127.0.0.1', '[::1]']
    .map((host) => `${text('$host')} NOT LIKE '${host}%'`)
    .join(' AND ');
  return `SELECT ${SEGMENTS[split]} AS segment, ${steps} FROM events WHERE ${hogqlDates(range)} AND event IN (${EVENTS.map((name) => `'${name}'`).join(', ')}) AND ${local} GROUP BY segment ORDER BY ${definitions[0].step} DESC LIMIT ${MAX_ROWS}`;
}

/** Where visitors leave between landing and the sign-up panel, from browser events. */
export async function fetchDropoff(
  range: AnalyticsRange,
  config: PosthogConfig = posthogConfig(),
  fetcher: typeof fetch = fetch,
): Promise<BrowserDropoff> {
  const splits: DropoffSplit[] = ['all', 'device', 'language', 'uploader'];
  const { health, rows } = await runHogql(
    () => splits.map((split) => buildDropoffHogql(split, range)),
    config,
    fetcher,
  );
  if (!rows || health.isTruncated)
    return { health, all: null, device: [], language: [], uploader: [] };
  const [all, device, language, uploader] = rows.map((split, index) =>
    split.map((row) => ({
      value: String(row[0]),
      steps: withLoss(
        stepsOf(splits[index]),
        row.slice(1).map((count) => Number(count) || 0),
      ),
    })),
  );
  // An answered query with no rows is a real zero, unlike a source that did not answer.
  return {
    health,
    all: all[0]?.steps ?? withLoss(BROWSER_STEPS, []),
    device,
    language,
    uploader: UPLOAD_SOURCES.map(
      (source) =>
        uploader.find(({ value }) => value === source) ?? {
          value: source,
          steps: withLoss(UPLOADER_STEPS, []),
        },
    ),
  };
}

const UPLOAD_STEPS: StepDefinition[] = [
  { step: 'dropUploaded', base: null },
  { step: 'dropPreviewReady', base: 'dropUploaded' },
  { step: 'dropAccount', base: 'dropPreviewReady' },
  { step: 'dropCheckout', base: 'dropAccount' },
  { step: 'dropPaid', base: 'dropCheckout' },
  { step: 'dropModel', base: 'dropAccount' },
];

/**
 * From a photo uploaded before having an account to a payment, joined per person: the anonymous
 * cookie on the preview is claimed by the account created later. Each step only counts people who
 * reached the one it compares with, up to the end of the range.
 */
export function uploadDropoff(
  s: Pick<Snapshot, 'renders' | 'users' | 'purchases'>,
  payments: Finance['payments'],
  range: Pick<Range, 'start' | 'end'>,
): DropoffStep[] {
  const start = Date.parse(range.start),
    end = Date.parse(range.end);
  const joinedAt = new Map(s.users.map((user) => [user.id, +user.createdAt]));
  const visitors = new Map<string, { at: number; isReady: boolean; userId: string | null }>();
  for (const render of s.renders) {
    const at = +render.createdAt;
    if (!render.anonId || render.source !== 'web' || at < start || at >= end) continue;
    const joined = render.userId ? joinedAt.get(render.userId) : null;
    // The cookie outlives the sign-up, so a member's upload carries it too. Leave those out.
    if (joined === undefined || (joined !== null && joined <= at)) continue;
    const visitor = visitors.get(render.anonId) ?? { at, isReady: false, userId: null };
    const ready = sheetCompletedAt(render);
    visitor.at = Math.min(visitor.at, at);
    visitor.isReady ||= ready ? +ready < end : Boolean(render.sheetKey);
    if (joined !== null && joined < end) visitor.userId ??= render.userId;
    visitors.set(render.anonId, visitor);
  }
  // The latest moment per account is enough to know whether something happened after the upload.
  const latest = (rows: Array<{ userId: string | null; at: number }>) => {
    const byUser = new Map<string, number>();
    for (const { userId, at } of rows)
      if (userId && at < end) byUser.set(userId, Math.max(at, byUser.get(userId) ?? 0));
    return (visitor: { at: number; userId: string | null }) =>
      visitor.userId !== null && (byUser.get(visitor.userId) ?? -1) >= visitor.at;
  };
  const hasPaid = latest(
    payments.filter((p) => p.gross > 0).map((p) => ({ userId: p.userId, at: Date.parse(p.at) })),
  );
  const hasCheckout = latest(s.purchases.map((p) => ({ userId: p.userId, at: +p.createdAt })));
  const hasModel = latest(
    s.renders.flatMap((r) => {
      const at = modelCompletedAt(r);
      return at ? [{ userId: r.userId, at: +at }] : [];
    }),
  );
  const uploaded = [...visitors.values()];
  const ready = uploaded.filter((visitor) => visitor.isReady);
  const accounts = ready.filter((visitor) => visitor.userId);
  const paid = accounts.filter(hasPaid);
  return withLoss(UPLOAD_STEPS, [
    uploaded.length,
    ready.length,
    accounts.length,
    // A subscription leaves no row until it is paid, so a payment also proves its checkout.
    accounts.filter((visitor) => hasCheckout(visitor) || hasPaid(visitor)).length,
    paid.length,
    accounts.filter(hasModel).length,
  ]);
}
