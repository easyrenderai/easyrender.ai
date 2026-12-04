import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ admin: vi.fn(), save: vi.fn(), revalidate: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('./auth', () => ({ requireAdmin: mocks.admin }));
vi.mock('next/cache', () => ({ revalidatePath: mocks.revalidate }));
vi.mock('@easyrender/core/admin-analytics', async (original) => ({
  ...(await original<typeof import('@easyrender/core/admin-analytics')>()),
  setCustomerContact: mocks.save,
}));

import { saveCustomerContact } from './customer-actions';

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
