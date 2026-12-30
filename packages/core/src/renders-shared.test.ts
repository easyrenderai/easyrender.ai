import { beforeEach, describe, expect, it, vi } from 'vitest';

const rows = vi.hoisted(() => new Map<string, { id: string }>());

// Postgres refuses a text value with a NUL byte (SQLSTATE 22021), which Prisma throws.
vi.mock('@easyrender/db', () => ({
  db: () => ({
    render: {
      findUnique: async ({ where }: { where: { id: string } }) => {
        if (where.id.includes('\0')) throw new Error('invalid byte sequence for encoding "UTF8"');
        return rows.get(where.id) ?? null;
      },
    },
  }),
  Prisma: {},
}));

import { getRender } from './renders-read';
import { findRender } from './renders-shared';

beforeEach(() => rows.clear());

describe('a render id sent by the caller', () => {
  it('finds a stored render', async () => {
    rows.set('cmwceijqd000007l23vfjeftv', { id: 'cmwceijqd000007l23vfjeftv' });
    expect(await findRender('cmwceijqd000007l23vfjeftv')).toEqual({
      id: 'cmwceijqd000007l23vfjeftv',
    });
  });

  it('is a missing render when it cannot be an id, never a failed query', async () => {
    for (const id of ['', 'abc\0def', '../etc/passwd', '\ufffd', 'a'.repeat(129)]) {
      expect(await findRender(id), JSON.stringify(id)).toBeNull();
      await expect(getRender(id, {}), JSON.stringify(id)).rejects.toMatchObject({
        status: 404,
        code: 'not_found',
      });
    }
  });
});
