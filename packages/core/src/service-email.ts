import { createCipheriv, createDecipheriv, createHash, randomBytes, randomUUID } from 'node:crypto';
import { db, type Prisma, type ServiceEmailDelivery } from '@easyrender/db';
import { selectSkill } from '@easyrender/harness';
import { Webhook } from 'svix';
import { AppError } from './errors';
import { labelPiece, type PieceLabel } from './mailing/piece-label';
import { renderEmailPreview } from './mailing/result-preview';
import { buildServiceMailPayload, type ServiceEmailCopy } from './mailing/service-template';
import {
  type MailPayload,
  resendConfig,
  resendRecipientAllowed,
  sendResendMail,
} from './mailing/transport';
import { storedQuality } from './render-quality';
import { isServiceEmailLocale, type ServiceEmailLocale } from './service-email-locale';

export type { ServiceEmailCopy } from './mailing/service-template';

/**
 * The one follow-up to an account that saw its angle views and built nothing. `body` holds a
 * `{seen}` slot (`seenPiece` when the photo was named, with `{piece}` inside, else `seen`) and a
 * `{category}` slot, filled with the line for the kind of product (a render skill id) or removed.
 */
type PreviewFollowupCopy = ServiceEmailCopy & {
  seen: string;
  seenPiece: string;
  categories: Record<string, string>;
};
type RenderEmailCopy = Record<'render_ready' | 'render_failed', ServiceEmailCopy> & {
  preview_followup: PreviewFollowupCopy;
};
export type ServiceEmailTexts = { en: RenderEmailCopy } & Partial<
  Record<Exclude<ServiceEmailLocale, 'en'>, RenderEmailCopy>
>;
export type ServiceEmailInput = {
  purpose: 'verify_email' | 'reset_password';
  userId: string;
  email: string;
  url: string;
  expiresAt: Date;
  locale?: ServiceEmailLocale;
  copy: ServiceEmailCopy;
};
const HOUR = 3600000;
const pending = ['queued', 'retry', 'sending'];
const eventTypes = [
  'email.delivered',
  'email.failed',
  'email.bounced',
  'email.complained',
  'email.suppressed',
];
const suppressionTypes = ['email.bounced', 'email.complained', 'email.suppressed'];
const normalized = (email: string) => email.trim().toLowerCase();
function serviceConfig() {
  const base = resendConfig();
  const secret = process.env.SERVICE_EMAIL_ENCRYPTION_SECRET ?? '';
  return base && process.env.SERVICE_EMAIL_ENABLED === 'true' && secret.length >= 32
    ? { ...base, secret }
    : null;
}
export function serviceEmailAvailable(): boolean {
  return Boolean(serviceConfig());
}
function unavailable(): never {
  throw new AppError('Service email is unavailable', 503, 'service_email_unavailable');
}
function seal(payload: MailPayload, secret: string, aad: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', createHash('sha256').update(secret).digest(), iv);
  cipher.setAAD(Buffer.from(aad));
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(payload), 'utf8'), cipher.final()]);
  return [
    'v1',
    iv.toString('base64url'),
    cipher.getAuthTag().toString('base64url'),
    encrypted.toString('base64url'),
  ].join('.');
}
function unseal(value: string, secret: string, aad: string): MailPayload {
  const [version, iv, tag, data] = value.split('.');
  if (version !== 'v1' || !iv || !tag || !data) throw new Error('Invalid service email envelope');
  const decipher = createDecipheriv(
    'aes-256-gcm',
    createHash('sha256').update(secret).digest(),
    Buffer.from(iv, 'base64url'),
  );
  decipher.setAAD(Buffer.from(aad));
  decipher.setAuthTag(Buffer.from(tag, 'base64url'));
  return JSON.parse(
    Buffer.concat([decipher.update(Buffer.from(data, 'base64url')), decipher.final()]).toString(
      'utf8',
    ),
  ) as MailPayload;
}
const aad = (entry: Pick<ServiceEmailDelivery, 'id' | 'purpose' | 'email'>) =>
  `${entry.id}:${entry.purpose}:${entry.email}`;
function buildPayload(email: string, url: string, copy: ServiceEmailCopy): MailPayload {
  const config = serviceConfig();
  if (!config) return unavailable();
  return buildServiceMailPayload(email, url, copy, config);
}
async function isSuppressed(tx: Prisma.TransactionClient, email: string): Promise<boolean> {
  return (
    Boolean(await tx.serviceEmailSuppression.findUnique({ where: { email: normalized(email) } })) ||
    Boolean(
      await tx.emailSubscription.findFirst({
        where: { email, status: 'suppressed' },
        select: { id: true },
      }),
    )
  );
}
/** Queue only the server's explicit authentication request; never sends on this request path. */
export async function queueServiceEmail(input: ServiceEmailInput): Promise<void> {
  const config = serviceConfig();
  if (!config || !resendRecipientAllowed(input.email)) return unavailable();
  const url = new URL(input.url);
  const isAuthPath =
    input.purpose === 'verify_email'
      ? url.pathname === '/verify-email'
      : url.pathname === '/reset-password';
  if (
    !isAuthPath ||
    url.origin !== config.appUrl ||
    !Number.isFinite(+input.expiresAt) ||
    +input.expiresAt <= Date.now() ||
    +input.expiresAt > Date.now() + 24 * HOUR
  )
    throw new AppError('Invalid service email request', 400, 'invalid_service_email');
  const dedupeKey = createHash('sha256')
    .update(`${input.userId}:${input.purpose}:${input.url}`)
    .digest('hex');
  await db().$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "user" WHERE id = ${input.userId} FOR UPDATE`;
    const user = await tx.user.findUnique({ where: { id: input.userId } });
    if (!user || user.email !== input.email)
      throw new AppError('Invalid service email recipient', 400, 'invalid_service_email');
    if (await isSuppressed(tx, user.email)) return unavailable();
    if (input.purpose === 'verify_email' && user.emailVerified) return;
    if (await tx.serviceEmailDelivery.findUnique({ where: { dedupeKey } })) return;
    // The user lock serializes requests across instances. The address lock also covers distinct
    // accounts whose stored email differs only in casing. All statuses count, including superseded.
    const recipientKey = createHash('sha256')
      .update(`service-email-rate:${normalized(user.email)}:${input.purpose}`)
      .digest()
      .readBigInt64BE();
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(${recipientKey})`;
    const recent = await tx.serviceEmailDelivery.count({
      where: {
        email: { equals: normalized(user.email), mode: 'insensitive' },
        purpose: input.purpose,
        createdAt: { gt: new Date(Date.now() - HOUR) },
      },
    });
    if (recent >= 3)
      throw new AppError('Too many service email requests', 429, 'service_email_rate_limited');
    const id = randomUUID();
    const entry = { id, purpose: input.purpose, email: input.email };
    await tx.serviceEmailDelivery.updateMany({
      where: { userId: user.id, purpose: input.purpose, status: { in: ['queued', 'retry'] } },
      data: { status: 'cancelled', payloadEncrypted: null, lastError: 'superseded' },
    });
    await tx.serviceEmailDelivery.create({
      data: {
        ...entry,
        userId: user.id,
        dedupeKey,
        locale: input.locale ?? 'en',
        expiresAt: input.expiresAt,
        createdAt: new Date(),
        nextAttemptAt: new Date(),
        payloadEncrypted: seal(
          buildPayload(input.email, input.url, input.copy),
          config.secret,
          aad(entry),
        ),
      },
    });
  });
}
/** Called only inside the transaction committing a newly observed terminal render. No backfill scan. */
export async function queueRenderServiceEmail(
  renderId: string,
  tx: Prisma.TransactionClient,
): Promise<void> {
  if (!serviceConfig()) return;
  const render = await tx.render.findUnique({ where: { id: renderId }, include: { user: true } });
  if (
    !render?.user?.emailVerified ||
    !resendRecipientAllowed(render.user.email) ||
    (render.status !== 'ready' && render.status !== 'failed') ||
    (render.status === 'ready' && !render.glbKey)
  )
    return;
  if (await isSuppressed(tx, render.user.email)) return;
  const purpose = render.status === 'ready' ? 'render_ready' : 'render_failed';
  const locale = renderLocale(render, render.user);
  const dedupeKey = `render:${render.id}:${purpose}`;
  await tx.serviceEmailDelivery.upsert({
    where: { dedupeKey },
    update: {},
    create: {
      userId: render.user.id,
      email: render.user.email,
      purpose,
      renderId,
      locale,
      dedupeKey,
      expiresAt: new Date(Date.now() + 24 * HOUR),
      nextAttemptAt: new Date(),
    },
  });
}
function renderLocale(
  render: { notificationLocale: string | null; landing_path: string | null },
  user: { landing_path: string | null },
): ServiceEmailLocale {
  const fromLanding = (render.landing_path ?? user.landing_path ?? '').split('/')[1];
  return isServiceEmailLocale(render.notificationLocale)
    ? render.notificationLocale
    : isServiceEmailLocale(fromLanding)
      ? fromLanding
      : 'en';
}

const FOLLOWUP_DELAY = 24 * HOUR;

/**
 * Plans the single follow-up an account gets after its first angle views, a day later. Called when
 * a preview completes for an owner and when a visitor's preview joins a new account. No backfill
 * scan: previews from before this existed never get one. Whether it still applies is decided again
 * at send time (`eligible`), so building, buying or unsubscribing in between cancels it.
 */
export async function queuePreviewFollowup(renderId: string): Promise<void> {
  if (!serviceConfig()) return;
  const render = await db().render.findUnique({ where: { id: renderId }, include: { user: true } });
  if (!render?.user || render.status !== 'preview_ready' || !render.previewCompletedAt) return;
  if (!resendRecipientAllowed(render.user.email)) return;
  const sendAt = new Date(Math.max(Date.now(), +render.previewCompletedAt + FOLLOWUP_DELAY));
  const dedupeKey = `preview_followup:${render.user.id}`;
  await db().serviceEmailDelivery.upsert({
    where: { dedupeKey },
    update: {},
    create: {
      userId: render.user.id,
      email: render.user.email,
      purpose: 'preview_followup',
      renderId,
      locale: renderLocale(render, render.user),
      dedupeKey,
      nextAttemptAt: sendAt,
      expiresAt: new Date(+sendAt + 2 * FOLLOWUP_DELAY),
    },
  });
}

/** The follow-up is not a requested notice, so an educational unsubscribe also stops it. */
async function previewFollowupApplies(
  tx: Prisma.TransactionClient,
  entry: ServiceEmailDelivery,
): Promise<boolean> {
  // One query at a time: this also runs inside interactive transactions.
  const userId = entry.userId;
  const user = await tx.user.findUnique({
    where: { id: userId },
    select: { subscriptionStatus: true },
  });
  if (['active', 'trialing'].includes(user?.subscriptionStatus ?? '')) return false;
  const render = await tx.render.findFirst({
    where: { id: entry.renderId ?? '', userId, status: 'preview_ready', deletedAt: null },
    select: { id: true },
  });
  if (!render) return false;
  const stops = [
    await tx.emailSubscription.findFirst({
      where: { userId, status: { in: ['unsubscribed', 'suppressed'] } },
      select: { id: true },
    }),
    await tx.render.findFirst({
      where: { userId, status: { in: ['rendering', 'ready'] } },
      select: { id: true },
    }),
    await tx.purchase.findFirst({ where: { userId, status: 'paid' }, select: { id: true } }),
    await tx.shopifyPurchase.findFirst({
      where: { userId, status: 'active' },
      select: { id: true },
    }),
  ];
  return stops.every((stop) => !stop);
}

function previewFollowupCopy(
  copy: PreviewFollowupCopy,
  render: { name: string | null; prompt: string | null },
  label: PieceLabel | null,
): ServiceEmailCopy {
  const { categories, seen, seenPiece, ...rest } = copy;
  // The photo is the best evidence of what the piece is; the name and note are the fallback.
  const category = label?.category ?? selectSkill(render.name, render.prompt).id;
  const line = categories[category] ?? categories.general ?? '';
  const intro = label?.photoOf ? seenPiece.replace('{piece}', label.photoOf) : seen;
  const body = rest.body
    .replace('{seen}', intro)
    .replace('{category}', line)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return { ...rest, body };
}

async function eligible(
  tx: Prisma.TransactionClient,
  entry: ServiceEmailDelivery,
): Promise<{ comparisonKey?: string } | null> {
  if (!serviceConfig() || !resendRecipientAllowed(entry.email) || +entry.expiresAt <= Date.now())
    return null;
  const user = await tx.user.findUnique({ where: { id: entry.userId } });
  if (!user || user.email !== entry.email || (await isSuppressed(tx, entry.email))) return null;
  if (entry.purpose === 'verify_email') return user.emailVerified ? null : {};
  if (entry.purpose === 'reset_password') return {};
  if (!user.emailVerified || !entry.renderId) return null;
  if (entry.purpose === 'preview_followup')
    return (await previewFollowupApplies(tx, entry)) ? {} : null;
  const render = await tx.render.findFirst({
    where: { id: entry.renderId, userId: user.id, deletedAt: null },
    select: { status: true, glbKey: true, quality: true },
  });
  if (entry.purpose === 'render_ready' && render?.status === 'ready' && render.glbKey) {
    const comparisonKey = storedQuality(render).fidelity?.comparisonKey;
    return typeof comparisonKey === 'string' ? { comparisonKey } : {};
  }
  return entry.purpose === 'render_failed' && render?.status === 'failed' ? {} : null;
}
async function reconcile(tx: Prisma.TransactionClient, id: string): Promise<void> {
  const entry = await tx.serviceEmailDelivery.findUnique({ where: { id } });
  if (!entry?.providerId) return;
  const events = await tx.emailProviderEvent.findMany({ where: { providerId: entry.providerId } });
  const priority = [
    'email.complained',
    'email.bounced',
    'email.suppressed',
    'email.delivered',
    'email.failed',
  ];
  const event = priority.map((type) => events.find((e) => e.type === type)).find(Boolean);
  if (!event) return;
  const status = event.type.slice(6);
  if (suppressionTypes.includes(event.type))
    await tx.serviceEmailSuppression.upsert({
      where: { email: normalized(entry.email) },
      create: { email: normalized(entry.email), reason: status },
      update: {},
    });
  await tx.serviceEmailDelivery.update({
    where: { id },
    data: {
      status,
      deliveredAt: events.find((e) => e.type === 'email.delivered')?.occurredAt,
      leaseToken: null,
      leaseUntil: null,
      payloadEncrypted: null,
      lastError: status === 'delivered' ? null : `provider_${status}`,
    },
  });
}
export async function handleServiceEmailWebhook(
  raw: string,
  headers: Headers | Record<string, string>,
): Promise<void> {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret) throw new AppError('Webhook unavailable', 503, 'webhook_unavailable');
  const h = headers instanceof Headers ? Object.fromEntries(headers.entries()) : headers;
  let event: unknown;
  try {
    if (raw.length > 262144) throw new Error('Oversize event');
    new Webhook(secret).verify(raw, h);
    event = JSON.parse(raw);
  } catch {
    throw new AppError('Invalid email webhook signature', 400, 'service_email_webhook_invalid');
  }
  if (
    !event ||
    typeof event !== 'object' ||
    !('type' in event) ||
    typeof event.type !== 'string' ||
    !eventTypes.includes(event.type) ||
    !('data' in event) ||
    !event.data ||
    typeof event.data !== 'object' ||
    !('email_id' in event.data) ||
    typeof event.data.email_id !== 'string'
  )
    return;
  const providerId = event.data.email_id;
  const at =
    'created_at' in event && typeof event.created_at === 'string'
      ? new Date(event.created_at)
      : new Date();
  if (
    !Number.isFinite(+at) ||
    !h['svix-id'] ||
    h['svix-id'].length > 200 ||
    !providerId ||
    providerId.length > 200
  )
    throw new AppError('Invalid email event', 400, 'invalid_email_event');
  await db().emailProviderEvent.upsert({
    where: { id: h['svix-id'] },
    update: {},
    create: { id: h['svix-id'], providerId, type: event.type, occurredAt: at },
  });
  const known = await db().serviceEmailDelivery.findUnique({ where: { providerId } });
  if (known)
    await db().$transaction(async (tx) => {
      await tx.$queryRaw`SELECT id FROM "ServiceEmailDelivery" WHERE id = ${known.id} FOR UPDATE`;
      await reconcile(tx, known.id);
    });
  // A bounce can arrive before Resend's acceptance response. Only suppress known attempted recipients.
  if (suppressionTypes.includes(event.type) && 'to' in event.data && Array.isArray(event.data.to)) {
    for (const email of event.data.to
      .filter((v): v is string => typeof v === 'string')
      .slice(0, 50)) {
      const attempted = await db().serviceEmailDelivery.findFirst({
        where: { email, firstAttemptAt: { not: null } },
        select: { id: true },
      });
      if (attempted)
        await db().serviceEmailSuppression.upsert({
          where: { email: normalized(email) },
          create: { email: normalized(email), reason: event.type.slice(6) },
          update: {},
        });
    }
  }
}
async function claim(
  row: ServiceEmailDelivery,
  texts: ServiceEmailTexts,
): Promise<ServiceEmailDelivery | null> {
  const { id } = row;
  const locale = isServiceEmailLocale(row.locale) ? row.locale : 'en';
  const copy = texts[locale] ?? texts.en;
  // Read and resize outside the DB transaction. The locked claim rechecks ownership and the key.
  const comparisonKey =
    row.purpose === 'render_ready' && !row.payloadEncrypted && copy.render_ready.previewAlt
      ? (await eligible(db(), row))?.comparisonKey
      : null;
  const preview = comparisonKey ? await renderEmailPreview(comparisonKey) : null;
  // Name the piece from its photo, also outside the transaction, and only for a message that
  // will go out. The copy's language may fall back to English, so the label follows the copy.
  const followup =
    row.purpose === 'preview_followup' && !row.payloadEncrypted && row.renderId
      ? await db().render.findFirst({
          where: { id: row.renderId, userId: row.userId },
          select: { sourceKey: true },
        })
      : null;
  const label =
    followup && (await eligible(db(), row))
      ? await labelPiece(followup.sourceKey, texts[locale] ? locale : 'en')
      : null;

  return db().$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "ServiceEmailDelivery" WHERE id = ${id} FOR UPDATE`;
    const entry = await tx.serviceEmailDelivery.findUnique({ where: { id } });
    if (
      !entry ||
      !pending.includes(entry.status) ||
      +entry.nextAttemptAt > Date.now() ||
      (entry.leaseUntil && +entry.leaseUntil > Date.now())
    )
      return null;
    if (
      entry.attempts >= 6 ||
      (entry.firstAttemptAt && Date.now() - +entry.firstAttemptAt >= 23 * HOUR)
    ) {
      await tx.serviceEmailDelivery.update({
        where: { id },
        data: {
          status: 'held',
          payloadEncrypted: null,
          lastError: 'manual_reconciliation',
          leaseToken: null,
          leaseUntil: null,
        },
      });
      return null;
    }
    const current = await eligible(tx, entry);
    if (!current) {
      await tx.serviceEmailDelivery.update({
        where: { id },
        data: { status: 'cancelled', payloadEncrypted: null, leaseToken: null, leaseUntil: null },
      });
      return null;
    }
    const config = serviceConfig();
    if (!config) return null;
    let payloadEncrypted = entry.payloadEncrypted;
    if (!payloadEncrypted) {
      if (
        (entry.purpose !== 'render_ready' &&
          entry.purpose !== 'render_failed' &&
          entry.purpose !== 'preview_followup') ||
        !entry.renderId
      ) {
        await tx.serviceEmailDelivery.update({
          where: { id },
          data: { status: 'held', lastError: 'missing_payload' },
        });
        return null;
      }
      const url = new URL('/account', config.appUrl);
      url.searchParams.set('next', `/r/${entry.renderId}`);
      url.searchParams.set('locale', locale);
      const piece =
        entry.purpose === 'preview_followup'
          ? await tx.render.findUnique({
              where: { id: entry.renderId },
              select: { name: true, prompt: true },
            })
          : null;
      payloadEncrypted = seal(
        buildServiceMailPayload(
          entry.email,
          url.href,
          entry.purpose === 'preview_followup'
            ? previewFollowupCopy(
                copy.preview_followup,
                piece ?? { name: null, prompt: null },
                label,
              )
            : copy[entry.purpose],
          config,
          entry.purpose === 'render_ready' && preview && comparisonKey === current.comparisonKey
            ? preview
            : undefined,
        ),
        config.secret,
        aad(entry),
      );
    }
    return tx.serviceEmailDelivery.update({
      where: { id },
      data: {
        status: 'sending',
        payloadEncrypted,
        leaseToken: randomUUID(),
        leaseUntil: new Date(Date.now() + 90000),
        firstAttemptAt: entry.firstAttemptAt ?? new Date(),
        attempts: { increment: 1 },
      },
    });
  });
}
async function dispatch(entry: ServiceEmailDelivery, fetcher: typeof fetch): Promise<void> {
  const config = serviceConfig();
  if (!config) return;
  // Recheck immediately before the external side effect. Already in-flight requests cannot be revoked.
  const latest = await db().serviceEmailDelivery.findUnique({ where: { id: entry.id } });
  if (!latest || latest.leaseToken !== entry.leaseToken || !pending.includes(latest.status)) return;
  if (!(await eligible(db(), latest))) {
    await db().serviceEmailDelivery.updateMany({
      where: { id: latest.id, leaseToken: entry.leaseToken },
      data: { status: 'cancelled', payloadEncrypted: null, leaseToken: null, leaseUntil: null },
    });
    return;
  }
  let payload: MailPayload;
  try {
    payload = unseal(entry.payloadEncrypted ?? '', config.secret, aad(entry));
  } catch {
    await db().serviceEmailDelivery.updateMany({
      where: { id: entry.id, leaseToken: entry.leaseToken },
      data: {
        status: 'held',
        lastError: 'payload_unavailable',
        leaseToken: null,
        leaseUntil: null,
      },
    });
    return;
  }
  const result = await sendResendMail(payload, `service/${entry.id}`, config, fetcher);
  await db().$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "ServiceEmailDelivery" WHERE id = ${entry.id} FOR UPDATE`;
    const current = await tx.serviceEmailDelivery.findUnique({ where: { id: entry.id } });
    if (!current || current.leaseToken !== entry.leaseToken) return;
    await tx.serviceEmailDelivery.update({
      where: { id: entry.id },
      data: {
        status: result.status,
        providerId: result.providerId,
        acceptedAt: result.status === 'accepted' ? new Date() : undefined,
        nextAttemptAt: new Date(Date.now() + Math.min(60, 2 ** entry.attempts) * 60000),
        leaseToken: null,
        leaseUntil: null,
        payloadEncrypted: result.status === 'retry' ? undefined : null,
        lastError: result.status === 'accepted' ? null : 'provider_request',
      },
    });
    await reconcile(tx, entry.id);
  });
}
export async function runServiceEmails(
  texts: ServiceEmailTexts,
  fetcher: typeof fetch = fetch,
  options: { userId?: string; limit?: number } = {},
): Promise<{ examined: number }> {
  if (!serviceConfig()) return { examined: 0 };
  const start = Date.now();
  const limit = Math.max(1, Math.min(10, options.limit ?? 10));
  const where: Prisma.ServiceEmailDeliveryWhereInput = {
    ...(options.userId ? { userId: options.userId } : {}),
    status: { in: pending },
    nextAttemptAt: { lte: new Date() },
    OR: [{ leaseUntil: null }, { leaseUntil: { lte: new Date() } }],
  };
  const auth = await db().serviceEmailDelivery.findMany({
    where: { ...where, purpose: { in: ['verify_email', 'reset_password'] } },
    orderBy: { nextAttemptAt: 'asc' },
    take: limit,
  });
  const renders =
    auth.length < limit
      ? await db().serviceEmailDelivery.findMany({
          where: {
            ...where,
            purpose: { in: ['render_ready', 'render_failed', 'preview_followup'] },
          },
          orderBy: { nextAttemptAt: 'asc' },
          take: limit - auth.length,
        })
      : [];
  let examined = 0;
  for (const row of [...auth, ...renders]) {
    if (Date.now() - start > 25000) break;
    const entry = await claim(row, texts);
    examined++;
    if (entry) await dispatch(entry, fetcher);
  }
  return { examined };
}
