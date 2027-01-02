import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  admin: vi.fn(),
  save: vi.fn(),
  send: vi.fn(),
  queue: vi.fn(),
  report: vi.fn(),
  revalidate: vi.fn(),
}));
vi.mock('server-only', () => ({}));
vi.mock('./auth', () => ({ requireAdmin: mocks.admin }));
vi.mock('next/cache', () => ({ revalidatePath: mocks.revalidate }));
vi.mock('@easyrender/core/admin-analytics', async (original) => ({
  ...(await original<typeof import('@easyrender/core/admin-analytics')>()),
  setCustomerContact: mocks.save,
  sendOutreachEmail: mocks.send,
  queueOldPreviews: mocks.queue,
}));
vi.mock('@easyrender/core', async (original) => ({
  ...(await original<typeof import('@easyrender/core')>()),
  reportError: mocks.report,
}));

import { queueOldPreviewEmails, saveCustomerContact, sendOutreach } from './customer-actions';

const form = (values: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
};
const idle = { result: 'idle', at: 0 } as const;
beforeEach(() => {
  vi.clearAllMocks();
  mocks.admin.mockResolvedValue({ id: 'admin-1' });
  mocks.save.mockResolvedValue('saved');
  mocks.send.mockResolvedValue('sent');
});

describe('saving a customer follow-up', () => {
  it('writes through the admin guard and refreshes the page', async () => {
    const state = await saveCustomerContact(
      idle,
      form({ userId: 'u1', status: 'to_contact', note: 'ask about plan' }),
    );
    expect(state.result).toBe('saved');
    expect(mocks.save).toHaveBeenCalledWith({
      userId: 'u1',
      adminId: 'admin-1',
      status: 'to_contact',
      note: 'ask about plan',
    });
    expect(mocks.revalidate).toHaveBeenCalledWith('/admin/customers');
  });
  it('writes nothing when the guard refuses', async () => {
    mocks.admin.mockRejectedValue(new Error('NEXT_HTTP_ERROR_FALLBACK;404'));
    await expect(
      saveCustomerContact(idle, form({ userId: 'u1', status: 'contacted', note: '' })),
    ).rejects.toThrow('404');
    expect(mocks.save).not.toHaveBeenCalled();
  });
  it('rejects an unknown status and reports a missing customer', async () => {
    expect(
      (await saveCustomerContact(idle, form({ userId: 'u1', status: 'vip', note: '' }))).result,
    ).toBe('error');
    expect(mocks.save).not.toHaveBeenCalled();
    mocks.save.mockResolvedValue('not_found');
    expect(
      (await saveCustomerContact(idle, form({ userId: 'x', status: 'none', note: '' }))).result,
    ).toBe('error');
  });
});

describe('sending a personal email', () => {
  it('passes on the account or the Stripe buyer, and nothing else the browser adds', async () => {
    expect(await sendOutreach({ userId: 'u1' }, 'hi', 'text')).toBe('sent');
    const buyer = { stripeCustomerId: 'cus_1', email: 'x@example.test' };
    expect(await sendOutreach(buyer, 'hi', 'text')).toBe('sent');
    expect(mocks.send.mock.calls).toEqual([
      [{ userId: 'u1', adminId: 'admin-1', subject: 'hi', body: 'text' }],
      [{ stripeCustomerId: 'cus_1', adminId: 'admin-1', subject: 'hi', body: 'text' }],
    ]);
  });
  it('sends nothing without a recipient or when the guard refuses', async () => {
    expect(await sendOutreach({} as never, 'hi', 'text')).toBe('invalid');
    mocks.admin.mockRejectedValue(new Error('NEXT_HTTP_ERROR_FALLBACK;404'));
    await expect(sendOutreach({ userId: 'u1' }, 'hi', 'text')).rejects.toThrow('404');
    expect(mocks.send).not.toHaveBeenCalled();
  });
});

describe('queueing the emails about old previews', () => {
  it('answers with a count and refreshes the page', async () => {
    mocks.queue.mockResolvedValue(7);
    expect(await queueOldPreviewEmails()).toEqual({ status: 'queued', queued: 7 });
    expect(mocks.revalidate).toHaveBeenCalledWith('/admin/customers');
  });
  it('says when email cannot be sent', async () => {
    mocks.queue.mockResolvedValue(null);
    expect(await queueOldPreviewEmails()).toEqual({ status: 'unavailable' });
  });
  it('keeps addresses out of the answer and the report when the database fails', async () => {
    mocks.queue.mockRejectedValue(new Error('duplicate key (someone@example.test)'));
    expect(await queueOldPreviewEmails()).toEqual({ status: 'failed' });
    expect(mocks.report).toHaveBeenCalledOnce();
    expect(String(mocks.report.mock.calls[0][0])).not.toContain('someone@example.test');
  });
  it('queues nothing when the guard refuses', async () => {
    mocks.admin.mockRejectedValue(new Error('NEXT_HTTP_ERROR_FALLBACK;404'));
    await expect(queueOldPreviewEmails()).rejects.toThrow('404');
    expect(mocks.queue).not.toHaveBeenCalled();
  });
});
