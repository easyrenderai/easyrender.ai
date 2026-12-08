import sharp from 'sharp';
import { beforeEach, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({
  row: {
    id: 'upload',
    userId: 'owner',
    sourceKey: 'local:upload',
    contentType: 'image/png',
    size: 3,
    expiresAt: new Date(Date.now() + 60_000),
  },
  getFile: vi.fn(async () => new Uint8Array([1, 2, 3])),
  putFile: vi.fn(async (key: string, _bytes: Uint8Array, _type: string) => `local:${key}`),
  create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => ({
    id: 'new',
    expiresAt: new Date(),
    ...data,
  })),
}));
vi.mock('@easyrender/db', () => ({
  db: () => ({ imageUpload: { findUnique: async () => state.row, create: state.create } }),
}));
vi.mock('./storage', () => ({ getFile: state.getFile, putFile: state.putFile }));
vi.mock('./api-limits', () => ({ consumeApiRateLimit: vi.fn() }));
vi.mock('./photo-screen', () => ({ screenPhoto: vi.fn() }));

const { createUploadedImage, getUploadedImage } = await import('./uploads');

beforeEach(() => {
  state.row.userId = 'owner';
  state.row.expiresAt = new Date(Date.now() + 60_000);
  state.getFile.mockClear();
});

it('reads an unexpired upload only for its authenticated owner', async () => {
  expect(await getUploadedImage('upload', { userId: 'owner' })).toEqual({
    bytes: new Uint8Array([1, 2, 3]),
    contentType: 'image/png',
  });
});

it.each([{ userId: 'other' }, {}, { anonId: 'owner' }])(
  'does not read storage for a different or anonymous actor',
  async (actor) => {
    await expect(getUploadedImage('upload', actor)).rejects.toMatchObject({ status: 404 });
    expect(state.getFile).not.toHaveBeenCalled();
  },
);

it('refuses an expired upload even for its owner', async () => {
  state.row.expiresAt = new Date(Date.now() - 1);
  await expect(getUploadedImage('upload', { userId: 'owner' })).rejects.toMatchObject({
    status: 404,
  });
  expect(state.getFile).not.toHaveBeenCalled();
});

it('stores an uploaded AVIF as the JPEG it becomes, and says so', async () => {
  const width = 800;
  const height = 600;
  const raw = Buffer.alloc(width * height * 3);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const at = (y * width + x) * 3;
      raw[at] = x > 200 && x < 600 ? 30 : 235;
      raw[at + 1] = Math.round((y / height) * 255);
      raw[at + 2] = 150;
    }
  const avif = new Uint8Array(
    await sharp(raw, { raw: { width, height, channels: 3 } })
      .avif()
      .toBuffer(),
  );
  const upload = await createUploadedImage({ userId: 'owner' }, avif, 'image/avif');
  expect(upload.contentType).toBe('image/jpeg');
  const stored = state.putFile.mock.calls[0];
  expect(stored?.[0]).toBe('uploads/photo.jpg');
  expect(stored?.[2]).toBe('image/jpeg');
  expect((await sharp(stored?.[1]).metadata()).format).toBe('jpeg');
});

it('refuses a file that claims to be AVIF but is not', async () => {
  await expect(
    createUploadedImage({ userId: 'owner' }, new Uint8Array([1, 2, 3]), 'image/avif'),
  ).rejects.toMatchObject({ status: 422, code: 'bad_image' });
});
