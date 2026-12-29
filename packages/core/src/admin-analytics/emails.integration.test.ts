import { randomUUID } from 'node:crypto';
import { db } from '@easyrender/db';
import { afterAll, describe, expect, it } from 'vitest';
import { loadEmailStats } from './emails';
import { periodRange } from './helpers';

const url = process.env.TEST_DATABASE_URL;
if (url) {
  if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname))
    throw new Error('Admin integration requires a local scratch database');
  process.env.DATABASE_URL = url;
}
// A month nobody else writes to, so other suites sharing the scratch database do not leak in.
const day = (n: number) => new Date(Date.UTC(2001, 2, 1) + n * 86_400_000);
const range = periodRange({ period: 'custom', from: '2001-03-01', to: '2001-03-31' }, day(60));
const ids: string[] = [];
const account = async (email?: string) => {
  const id = `emails-${randomUUID()}`;
  ids.push(id);
  return db().user.create({
    data: { id, name: 'Test', email: email ?? `${id}@example.invalid`, createdAt: day(0) },
  });
};
const firstPreview = (userId: string, at: Date) =>
  db().render.create({
    data: {
      userId,
      status: 'preview_ready',
      sourceKey: 'x',
      previewCompletedAt: at,
      createdAt: at,
    },
  });
const followup = (userId: string, email: string, status: string, at: Date) =>
  db().serviceEmailDelivery.create({
    data: {
      userId,
      email,
      purpose: 'preview_followup',
      dedupeKey: `preview_followup:${userId}`,
      status,
      renderId: null,
      createdAt: at,
      acceptedAt: status === 'delivered' ? at : null,
      firstAttemptAt: at,
      nextAttemptAt: at,
      expiresAt: day(90),
    },
  });

describe.skipIf(!url)('email stats against Postgres', () => {
  afterAll(async () => {
    if (!url) return;
    await db().render.deleteMany({ where: { userId: { in: ids } } });
    await db().user.deleteMany({ where: { id: { in: ids } } });
    await db().$disconnect();
  });

  it('reads deliveries, builds and paid purchases, and leaves the team out unless asked', async () => {
    const buyer = await account();
    await firstPreview(buyer.id, day(1));
    await followup(buyer.id, buyer.email, 'delivered', day(2));
    await db().purchase.create({
      data: {
        userId: buyer.id,
        stripeSessionId: `cs_${randomUUID()}`,
        packId: 'payg',
        credits: 500,
        amountCents: 500,
        status: 'paid',
        paidAt: day(5),
        createdAt: day(5),
      },
    });
    const builder = await account();
    await firstPreview(builder.id, day(3));
    await followup(builder.id, builder.email, 'cancelled', day(4));
    await db().render.create({
      data: { userId: builder.id, status: 'ready', sourceKey: 'x', createdAt: day(3) },
    });
    const refused = await account();
    await firstPreview(refused.id, day(3));
    await followup(refused.id, refused.email, 'cancelled', day(4));
    await db().user.update({ where: { id: refused.id }, data: { feedbackOptOutAt: day(4) } });
    const quiet = await account();
    await firstPreview(quiet.id, day(6));
    const teammate = await account(`emails-${randomUUID()}@team.easyrender.test`);
    await firstPreview(teammate.id, day(6));
    await followup(teammate.id, teammate.email, 'delivered', day(7));

    const stats = await loadEmailStats(range, ['@team.easyrender.test'], day(60));
    expect(stats.deliveries.rows).toEqual([
      expect.objectContaining({
        emailPurpose: 'preview_followup',
        emailTotal: 3,
        emailDelivered: 1,
        emailCancelled: 2,
        emailCancelledBuilt: 1,
        emailCancelledUnsubscribed: 1,
      }),
    ]);
    expect(stats.followup.rows).toEqual([
      expect.objectContaining({ emailAccounts: 1, emailMature: 1, emailBought: 1 }),
      expect.objectContaining({ emailAccounts: 1, emailMature: 1, emailBought: 0 }),
    ]);

    const withTeam = await loadEmailStats(
      { ...range, includeTeam: true },
      ['@team.easyrender.test'],
      day(60),
    );
    expect(withTeam.deliveries.rows[0]).toMatchObject({ emailTotal: 4, emailDelivered: 2 });
  });
});
