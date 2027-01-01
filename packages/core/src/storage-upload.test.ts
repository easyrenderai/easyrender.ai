import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { createDirectUpload, deleteUploadFile, writeLocalUpload } from './storage';

beforeEach(() => {
  vi.stubEnv('S3_BUCKET', 'bucket');
  vi.stubEnv('ASSETS_CDN_URL', 'https://cdn.example');
  vi.stubEnv('AWS_REGION', 'eu-west-1');
  vi.stubEnv('AWS_ACCESS_KEY_ID', 'test');
  vi.stubEnv('AWS_SECRET_ACCESS_KEY', 'test');
  vi.stubEnv('AWS_ROLE_ARN', '');
});
afterEach(() => vi.unstubAllEnvs());

it('signs an upload for one file, one size, one type and a short time', async () => {
  const upload = await createDirectUpload('uploads/model.glb', 'model/gltf-binary', 1234, 600);
  const url = new URL(upload.url ?? '');
  expect(url.pathname).toMatch(/^\/renders\/uploads\/model-[0-9a-f]{12}\.glb$/);
  expect(upload.key).toBe(`https://cdn.example${url.pathname}`);
  expect(url.searchParams.get('X-Amz-Expires')).toBe('600');
  expect(url.searchParams.get('X-Amz-SignedHeaders')?.split(';').sort()).toEqual([
    'cache-control',
    'content-length',
    'content-type',
    'host',
  ]);
  // A checksum signed now would be the checksum of nothing, and storage would refuse the file.
  expect([...url.searchParams.keys()].join()).not.toMatch(/checksum/i);
  expect(upload.headers['content-type']).toBe('model/gltf-binary');
});

it('never writes or deletes outside the temporary upload folder', async () => {
  await expect(writeLocalUpload('local:../secret.glb', new Uint8Array())).rejects.toThrow();
  await expect(writeLocalUpload('local:models/model.glb', new Uint8Array())).rejects.toThrow();
  await expect(
    deleteUploadFile('https://cdn.example/renders/models/model-aa.glb'),
  ).rejects.toThrow();
});
