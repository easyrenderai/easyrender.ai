import sharp from 'sharp';

// The easyrender mark (a sphere under one light), the same shapes as the site's BrandMark. It is
// drawn as paths, never as text: a server without fonts renders text as empty boxes.
const SPHERE = 'M24 7A17 17 0 0 1 24 41A6.5 17 0 0 1 24 7Z';
const MARK = `<circle cx="24" cy="24" r="17" fill="none" stroke-width="2.4"/><path d="${SPHERE}"/>`;

// One mark centred in each of the sheet's 3x3 cells, about a third of a cell across. A single mark over
// the middle cell left the other eight views clean to crop.
const GRID = 3;
const SIZE_RATIO = 0.4;
const HALO_OPACITY = 0.85;
const MARK_OPACITY = 0.6;

// The free preview is the sheet, downscaled and stamped with the brand mark in every one of its
// nine views, so no single view is good enough to feed a 3D model elsewhere. The mark has a light
// halo so it reads on the white ground and on the object alike.
export async function watermark(image: Uint8Array): Promise<Uint8Array> {
  const { data: resized, info } = await sharp(image)
    .resize(1024, 1024, { fit: 'inside' })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width = 1024, height = 1024, channels } = info;
  const cellWidth = width / GRID;
  const cellHeight = height / GRID;
  const size = Math.min(cellWidth, cellHeight) * SIZE_RATIO;
  const scale = size / 48;
  const mark = Array.from({ length: GRID * GRID }, (_, index) => {
    const x = (index % GRID) * cellWidth + (cellWidth - size) / 2;
    const y = Math.floor(index / GRID) * cellHeight + (cellHeight - size) / 2;
    return `<g transform="translate(${x} ${y}) scale(${scale}) rotate(142 24 24)">${MARK}</g>`;
  }).join('');
  const overlay = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
      `<g opacity="${HALO_OPACITY}" fill="#ffffff" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round">${mark}</g>` +
      `<g opacity="${MARK_OPACITY}" fill="#18181b" stroke="#18181b">${mark}</g>` +
      `</svg>`,
  );
  const output = await sharp(resized, { raw: { width, height, channels } })
    .composite([{ input: overlay, top: 0, left: 0 }])
    .webp({ quality: 72 })
    .toBuffer();
  return new Uint8Array(output);
}

// What a visitor without an account gets in place of the sheet: small and blurred until the
// shapes are gone, so the real image only leaves the server for a signed-in owner. The blur is
// made here, never in the browser, because the browser could be asked for the original.
export async function lockedPreview(image: Uint8Array): Promise<Uint8Array> {
  const output = await sharp(image)
    .resize(480, 480, { fit: 'inside' })
    .blur(14)
    .webp({ quality: 55 })
    .toBuffer();
  return new Uint8Array(output);
}

// The paid sheet for a page: the master at a given width, as WebP. The master itself stays what
// the download link serves.
export async function resizedPreview(image: Uint8Array, width: number): Promise<Uint8Array> {
  const output = await sharp(image)
    .resize({ width: Math.min(width, 2048), withoutEnlargement: true })
    .webp({ quality: 86 })
    .toBuffer();
  return new Uint8Array(output);
}
