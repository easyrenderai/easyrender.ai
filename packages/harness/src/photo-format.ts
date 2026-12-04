import sharp from 'sharp';

export const AVIF_TYPE = 'image/avif';

// The longest side an AVIF is decoded to. Photos come out of phones and cameras far larger than
// the models need, and the JPEG must stay well inside the 4 MiB upload limit.
const MAX_CONVERTED_SIDE = 4096;

// A photo in a format the models read, or `null` when the bytes are not a readable photo.
export type NormalizedPhoto = { bytes: Uint8Array; contentType: string };

// The render models and the sheet pipeline read JPEG, PNG and WebP, so an AVIF photo is turned into
// a JPEG here, once, before it is stored or sent anywhere. Transparency becomes white, as it does
// for photos the browser prepares itself. Every other type passes through untouched.
export async function normalizePhoto(
  bytes: Uint8Array,
  contentType: string,
): Promise<NormalizedPhoto | null> {
  if (contentType !== AVIF_TYPE) return { bytes, contentType };
  try {
    const converted = await sharp(bytes)
      .rotate()
      .resize(MAX_CONVERTED_SIDE, MAX_CONVERTED_SIDE, { fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 90 })
      .toBuffer();
    return { bytes: new Uint8Array(converted), contentType: 'image/jpeg' };
  } catch {
    return null;
  }
}
