import { describe, expect, it } from 'vitest';
import { aggregateEmailStats } from './emails';

const DAY = 86_400_000;
const range = { start: '2026-11-01T00:00:00.000Z', end: '2026-12-01T00:00:00.000Z' };
const at = (day: number, hours = 0) =>
  new Date(Date.parse(range.start) + day * DAY + hours * 3600000);
const now = at(40);
const delivery = (userId: string, status: string, day: number, purpose = 'preview_followup') => ({
  userId,
  purpose,
  status,
  createdAt: at(day),
  acceptedAt: ['accepted', 'delivered'].includes(status) ? at(day + 1) : null,
  firstAttemptAt: status === 'queued' ? null : at(day + 1),
});
const empty = { deliveries: [], firstPreviews: [], builds: [], payments: [], unsubscribed: [] };

describe('email stats for the admin', () => {
  it('counts each kind of email by status, only for emails created in the range', () => {
    const { deliveries } = aggregateEmailStats(
      {
        ...empty,
        deliveries: [
          delivery('a', 'delivered', 1, 'render_ready'),
          delivery('b', 'bounced', 2, 'render_ready'),
          delivery('c', 'queued', 3, 'render_ready'),
          delivery('d', 'delivered', -3, 'render_ready'),
          delivery('e', 'held', 4, 'verify_email'),
        ],
      },
      range,
      now,
    );
    expect(deliveries.rows).toEqual([
      expect.objectContaining({
        emailPurpose: 'render_ready',
        emailTotal: 3,
        emailDelivered: 1,
        emailUndelivered: 1,
        emailPending: 1,
        emailCancelledBought: null,
      }),
      expect.objectContaining({ emailPurpose: 'verify_email', emailTotal: 1, emailHeld: 1 }),
    ]);
  });

  it('reads why each follow-up was cancelled from what the account did', () => {
    const { deliveries } = aggregateEmailStats(
      {
        ...empty,
        deliveries: ['paid', 'builder', 'leaver', 'other'].map((u) => delivery(u, 'cancelled', 1)),
        payments: [{ userId: 'paid', at: at(1, 12) }],
        builds: [
          { userId: 'paid', at: at(1, 6) },
          { userId: 'builder', at: at(1, 6) },
        ],
        unsubscribed: ['leaver'],
      },
      range,
      now,
    );
    expect(deliveries.rows[0]).toMatchObject({
      emailCancelled: 4,
      emailCancelledBought: 1,
      emailCancelledBuilt: 1,
      emailCancelledUnsubscribed: 1,
    });
  });

  it('measures builds and purchases within 14 days of the email, against accounts that got none', () => {
    const { followup } = aggregateEmailStats(
      {
        ...empty,
        deliveries: [
          delivery('sent-buyer', 'delivered', 1),
          delivery('sent-builder', 'delivered', 2),
          delivery('sent-late', 'delivered', 3),
          delivery('sent-recent', 'delivered', 27),
          delivery('cancelled', 'cancelled', 4),
        ],
        firstPreviews: [
          { userId: 'sent-buyer', at: at(0) },
          { userId: 'cancelled', at: at(3) },
          { userId: 'base-buyer', at: at(5) },
          { userId: 'base-quiet', at: at(6) },
          { userId: 'base-already-built', at: at(7) },
          { userId: 'base-old', at: at(-10) },
        ],
        builds: [
          { userId: 'sent-builder', at: at(5) },
          { userId: 'base-already-built', at: at(7, 2) },
        ],
        payments: [
          { userId: 'sent-buyer', at: at(4) },
          { userId: 'sent-late', at: at(25) },
          { userId: 'base-buyer', at: at(9) },
        ],
      },
      range,
      now,
    );
    expect(followup.rows).toEqual([
      {
        emailGroup: 'emailFollowupSent',
        emailAccounts: 4,
        emailOpenWindow: 1,
        emailMature: 3,
        emailBuilt: 1,
        emailBuiltRate: 1 / 3,
        emailBought: 1,
        emailBoughtRate: 1 / 3,
      },
      {
        emailGroup: 'emailFollowupBaseline',
        emailAccounts: 2,
        emailOpenWindow: 0,
        emailMature: 2,
        emailBuilt: 0,
        emailBuiltRate: 0,
        emailBought: 1,
        emailBoughtRate: 0.5,
      },
    ]);
  });

  it('shows no rate while every window is still open', () => {
    const { followup } = aggregateEmailStats(
      { ...empty, deliveries: [delivery('a', 'delivered', 1)] },
      range,
      at(5),
    );
    expect(followup.rows[0]).toMatchObject({ emailMature: 0, emailBuiltRate: null });
  });
});
