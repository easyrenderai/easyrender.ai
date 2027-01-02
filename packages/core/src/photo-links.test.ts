import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ findRender: vi.fn() }));
vi.mock('./renders-shared', async (original) => ({
  ...(await original<typeof import('./renders-shared')>()),
  findRender: mocks.findRender,
}));

import { createPhotoLink, hasPhotoLink } from './photo-links';

const now = Date.parse('2027-01-02T00:00:00Z');
const owner = { userId: null, anonId: 'visitor-1' };
const query = (link: { expires: number; signature: string }) =>
  new URLSearchParams({ expires: String(link.expires), signature: link.signature });

beforeEach(() => {
  vi.stubEnv('BETTER_AUTH_SECRET', 'test-only-photo-signature-fixture');
  mocks.findRender.mockResolvedValue({ userId: null, anonId: 'visitor-1', deletedAt: null });
});
afterEach(() => vi.unstubAllEnvs());

it('opens one photo for ten minutes', async () => {
  const link = await createPhotoLink('r1', owner, now);
  expect(hasPhotoLink('r1', query(link), now + 599_000)).toBe(true);
  expect(hasPhotoLink('r1', query(link), now + 600_000)).toBe(false);
  expect(hasPhotoLink('r2', query(link), now)).toBe(false);
});

it('refuses a changed date, a changed signature and no signature', async () => {
  const link = await createPhotoLink('r1', owner, now);
  expect(hasPhotoLink('r1', query({ ...link, expires: link.expires - 1 }), now)).toBe(false);
  expect(hasPhotoLink('r1', query({ ...link, signature: 'a'.repeat(64) }), now)).toBe(false);
  expect(hasPhotoLink('r1', new URLSearchParams(), now)).toBe(false);
});

it('makes no link for anyone but the owner, or for a deleted render', async () => {
  await expect(createPhotoLink('r1', { userId: 'u2', anonId: 'x' }, now)).rejects.toThrow();
  mocks.findRender.mockResolvedValue({ userId: null, anonId: 'visitor-1', deletedAt: new Date() });
  await expect(createPhotoLink('r1', owner, now)).rejects.toThrow();
});
