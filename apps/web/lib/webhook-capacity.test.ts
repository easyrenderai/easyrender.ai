import { Prisma } from '@easyrender/db';
import { after } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// Issue #540: with the database over its plan quota every write failed with SQLSTATE 53000. A
// webhook must then answer a retryable 503, never a 2xx for an event it did not store.
const mocks = vi.hoisted(() => ({
  mailing: vi.fn(),
  service: vi.fn(),
  reply: vi.fn(),
  stripe: vi.fn(),
  advance: vi.fn(),
}));
vi.mock('server-only', () => ({}));
vi.mock('next/server', async (original) => ({
  ...(await original<typeof import('next/server')>()),
  after: vi.fn(),
}));
vi.mock('@easyrender/core', async (original) => ({
  ...(await original<typeof import('@easyrender/core')>()),
  handleMailingWebhook: mocks.mailing,
  handleServiceEmailWebhook: mocks.service,
  handleCustomerReplyWebhook: mocks.reply,
  handleStripeWebhook: mocks.stripe,
  advance: mocks.advance,
  tickForRender: vi.fn(),
}));

import { POST as email } from '@/app/api/webhooks/email/route';
import { POST as replicate } from '@/app/api/webhooks/replicate/route';
import { POST as stripe } from '@/app/api/webhooks/stripe/route';

const quotaExceeded = () =>
  new Prisma.PrismaClientKnownRequestError(
    'Invalid `prisma.emailProviderEvent.upsert()` invocation: Database error. Code: `53000`. ' +
      'Message: `Your account or project has exceeded the quota. Upgrade your plan to increase limits.`',
    {
      code: 'P2039',
      clientVersion: '7.10.1',
      meta: { driverAdapterError: { cause: { originalCode: '53000', kind: 'postgres' } } },
    },
  );

const post = (path: string) =>
  new Request(`https://easyrender.test${path}`, {
    method: 'POST',
    body: '{"type":"email.delivered"}',
    headers: { 'svix-id': 'msg_1', 'stripe-signature': 't=1,v1=x' },
  });

describe('webhooks while the database is over its limit', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  it('answers the email sender 503 with Retry-After, not an acknowledgement', async () => {
    mocks.mailing.mockRejectedValue(quotaExceeded());
    const response = await email(post('/api/webhooks/email'));
    expect(response.status).toBe(503);
    expect(response.headers.get('retry-after')).toBe('300');
    expect(await response.json()).toEqual({
      error: 'The database is temporarily unavailable. Retry later.',
      code: 'database_unavailable',
    });
    expect(mocks.service).not.toHaveBeenCalled();
  });

  it('answers Stripe 503 with Retry-After', async () => {
    mocks.stripe.mockRejectedValue(quotaExceeded());
    const response = await stripe(post('/api/webhooks/stripe'));
    expect(response.status).toBe(503);
    expect(response.headers.get('retry-after')).toBe('300');
  });

  it('answers Replicate 503 with Retry-After', async () => {
    mocks.advance.mockRejectedValue(quotaExceeded());
    const response = await replicate(post('/api/webhooks/replicate?render=r1'));
    expect(response.status).toBe(503);
    expect(response.headers.get('retry-after')).toBe('300');
  });

  it('still acknowledges an event it stored', async () => {
    mocks.mailing.mockResolvedValue(undefined);
    mocks.service.mockResolvedValue(undefined);
    const response = await email(post('/api/webhooks/email'));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ received: true });
  });
});

it('answers Stripe without waiting for the model a payment starts', async () => {
  const build = vi.fn(() => new Promise<void>(() => undefined));
  mocks.stripe.mockImplementation(
    async (_body: string, _signature: string, defer: (work: () => Promise<void>) => unknown) => {
      await defer(build);
    },
  );
  const response = await stripe(post('/api/webhooks/stripe'));
  expect(response.status).toBe(200);
  expect(vi.mocked(after).mock.calls.map(([work]) => work)).toContain(build);
});
