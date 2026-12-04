import sharp from 'sharp';
import { expect, it } from 'vitest';
import { checkPhoto } from './guardrails';
import { AVIF_TYPE, normalizePhoto } from './photo-format';

// A gradient with a hard edge, so the photo passes the same checks a real product photo does.
async function avifPhoto(width = 800, height = 600, hasAlpha = false) {
  const raw = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const at = (y * width + x) * 4;
      const isObject = x > width / 4 && x < (3 * width) / 4;
      raw[at] = isObject ? 40 : 230;
      raw[at + 1] = Math.round((y / height) * 255);
      raw[at + 2] = isObject ? 200 : 235;
      raw[at + 3] = hasAlpha && y < 40 ? 0 : 255;
    }
  }
  return new Uint8Array(
    await sharp(raw, { raw: { width, height, channels: 4 } })
      .avif({ effort: 0 })
      .toBuffer(),
  );
}

it('turns an AVIF into a JPEG the photo checks accept', async () => {
  const result = await normalizePhoto(await avifPhoto(), AVIF_TYPE);
  expect(result?.contentType).toBe('image/jpeg');
  const meta = await sharp(result?.bytes).metadata();
  expect({ format: meta.format, width: meta.width, height: meta.height }).toEqual({
    format: 'jpeg',
    width: 800,
    height: 600,
  });
  expect((await checkPhoto(result?.bytes ?? new Uint8Array())).ok).toBe(true);
});

it('puts transparency on white instead of black', async () => {
  const result = await normalizePhoto(await avifPhoto(800, 600, true), AVIF_TYPE);
  const { data } = await sharp(result?.bytes)
    .extract({ left: 0, top: 0, width: 20, height: 20 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  expect(Math.min(...data)).toBeGreaterThan(200);
});

it('keeps a very large AVIF within 4096px', async () => {
  const result = await normalizePhoto(await avifPhoto(4200, 420), AVIF_TYPE);
  const meta = await sharp(result?.bytes).metadata();
  expect(meta.width).toBe(4096);
}, 30_000);

it('refuses bytes that only claim to be an AVIF', async () => {
  expect(await normalizePhoto(new Uint8Array([1, 2, 3, 4]), AVIF_TYPE)).toBeNull();
});

it.each(['image/jpeg', 'image/png', 'image/webp'])('passes %s through untouched', async (type) => {
  const bytes = new Uint8Array([1, 2, 3]);
  expect(await normalizePhoto(bytes, type)).toEqual({ bytes, contentType: type });
});
