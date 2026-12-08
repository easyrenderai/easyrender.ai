import sharp from 'sharp';
import { measureGlb } from './glb';
import { cleanNote } from './note';
import { cutCells, VIEWS } from './sheet';
import { inconsistentOppositeViews } from './sheet-structure';

// Checks that run before and after the paid model calls. Inputs are rejected early, so a bad
// photo never costs a generation; outputs are checked before they are stored, so a broken sheet
// or model is refunded instead of delivered.

// What a check measured, kept per render so quality can be compared across renders and models.
export type PhotoMeasures = { width: number; height: number; spread: number; sharpness: number };
export type SheetMeasures = {
  side: number;
  emptyCells: number;
  // Eight turnaround views are compared; `repeatedViews` counts those with a near twin and
  // `closestViews` is the smallest difference between any two (0 identical, 0.03+ distinct).
  repeatedViews: number;
  closestViews: number;
  // The thinnest side of the drawn object over its largest, read from the nine cells (1 is as
  // thick as it is long). A mirror, a rug or a framed print draws well under 0.1. Absent on renders
  // whose sheet was checked before this was measured.
  thinness?: number;
};
export type GlbMeasures = { bytes: number };

export type Rejected = { ok: false; code: string; message: string };
export type Passed<M> = { ok: true; warnings: string[]; measures: M };
export type Check<M = Record<string, never>> = Passed<M> | Rejected;

const ok = <M>(measures: M, warnings: string[] = []): Passed<M> => ({
  ok: true,
  warnings,
  measures,
});
const reject = (code: string, message: string): Rejected => ({ ok: false, code, message });

export const LIMITS = {
  minPhotoSide: 400,
  goodPhotoSide: 800,
  maxPhotoSide: 12_000,
  maxAspect: 4,
  minPhotoSpread: 6, // standard deviation of brightness; below this the photo is a flat colour
  minSheetSide: 768,
  maxEmptyCells: 2,
  minGlbBytes: 20_000,
  // A build that came back as a flat slab (a photo pasted on a plate) has a thinnest side that is
  // a small share of its longest. Measured: real models of a dog, chairs, tables, vases and
  // statues are 0.28 or thicker; TRELLIS.2 Medium drew a squatting dog as a 0.036 slab. Real flat
  // products are thin too (a framed print, a mirror or a tray reach 0.02 to 0.1, a rug 0.01 or
  // less), so thickness alone cannot tell them apart, and the angle sheet decides in between:
  //   under `degenerateGlbThickness`  a plane with no body at all: always refused.
  //   under `flatGlbThickness`        a rug, mat or sheet: always kept.
  //   under `thinGlbThickness`        kept when the sheet drew a flat product, refused when the
  //                                   sheet drew a solid one (`solidSheetThinness` or thicker).
  // With no sheet to ask, a thin model is kept: refusing a real product is the worse mistake.
  degenerateGlbThickness: 0.001,
  flatGlbThickness: 0.01,
  thinGlbThickness: 0.05,
  solidSheetThinness: 0.25,
  // A model built from a drawing is never a rug or a mirror: the sheet cannot say it is flat,
  // because the sheet is drawn from the sketch too. A thin result is the sketch pasted on a card.
  // Real models of solid objects are 0.28 or thicker, so it is refused under this.
  drawingGlbThickness: 0.15,
  // A photo counts as a drawing when most of it is paper (bright and neutral), it has real dark
  // strokes and next to no colour: see `isLineDrawing`.
  drawingMinPaper: 0.5,
  drawingMinInk: 0.02,
  drawingMaxInk: 0.3,
  drawingMaxColour: 0.03,
  // Two views count as the same picture when their 64px greyscale copies differ by less than
  // this fraction. Measured: distinct turnaround views differ by 0.03+, a sheet that repeats one
  // view differs by under 0.01.
  duplicateViewDistance: 0.015,
  maxDuplicateViews: 3,
  // A product that looks the same from every side (a cylinder vase, a bottle, a can) really does
  // give eight identical turnaround views. It is told apart from a model that copied one view by
  // its top-down cell: a round product has a round top, so the footprint overlaps itself when
  // turned 45 degrees (measured: vase 0.99, armchair 0.68, table 0.56; 1 is a perfect match).
  roundTopOverlap: 0.93,
  sheetMaxOpenFill: 0.52,
  sheetMinClosedFill: 0.84,
  sheetMaxOppositeFillGap: 0.38,
  // Product views: each view is checked on its own before it is kept. A view that fails is drawn
  // again on its own (up to `viewMaxRetries` times) and, if it still fails, kept and flagged.
  viewMinObjectSide: 240, // longest side of the object, in pixels of the drawn view
  viewMinBorderWhite: 0.9, // share of the view's edge that is white
  viewMinBackground: 225, // the edge's median brightness; lower is a grey or tinted backdrop
  viewEdgeMargin: 0.01, // the object may not come closer to the edge than this share of the side
  viewMaxColourDrift: 0.22, // colour distance to the photo (0 same, 1 opposite), object pixels only
  viewMinSharpness: 20, // Laplacian variance over the object: real views measure 370+, a visibly soft one under 10
  viewMaxRetries: 1,
};

export type Limits = typeof LIMITS;

// Notes that try to rewrite the instructions are rejected rather than passed to the model.
const OVERRIDE =
  /\b(ignore|disregard|forget|override)\b.{0,40}\b(instruction|prompt|rule|above|previous)/i;
const ROLE_PLAY = /\b(system prompt|you are now|act as|developer mode)\b/i;

export function checkNote(note: string | null | undefined): Check {
  const text = cleanNote(note);
  if (OVERRIDE.test(text) || ROLE_PLAY.test(text)) {
    return reject('bad_prompt', 'Describe the product only, for example its material or colour.');
  }
  return ok({});
}

const round = (value: number) => Math.round(value * 10_000) / 10_000;

// Whether an upload is a line drawing, a sketch or a black-and-white illustration instead of a
// photograph: mostly bright neutral paper, a thin share of dark strokes and almost no colour. A
// photo of a product has shading and colour, so it fails the colour or the ink test. Any failure
// to read the image counts as not a drawing.
export async function isLineDrawing(bytes: Uint8Array, limits: Limits = LIMITS): Promise<boolean> {
  try {
    const { data, info } = await sharp(bytes)
      .flatten({ background: '#ffffff' })
      .resize(160, 160, { fit: 'inside' })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const pixels = info.width * info.height;
    if (!pixels) return false;
    let paper = 0;
    let ink = 0;
    let colour = 0;
    for (let i = 0; i < data.length; i += info.channels) {
      const r = data[i] as number;
      const g = data[i + 1] as number;
      const b = data[i + 2] as number;
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);
      if (luma >= 190 && chroma < 40) paper++;
      if (luma < 150) ink++;
      if (chroma >= 45) colour++;
    }
    return (
      paper / pixels >= limits.drawingMinPaper &&
      ink / pixels >= limits.drawingMinInk &&
      ink / pixels <= limits.drawingMaxInk &&
      colour / pixels <= limits.drawingMaxColour
    );
  } catch {
    return false;
  }
}

// Brightness spread and 3x3 Laplacian variance from a single 256px greyscale decode.
async function photoSpreadAndSharpness(
  image: Uint8Array,
): Promise<{ stdev: number; focus: number }> {
  const { data, info } = await sharp(image)
    .greyscale()
    .resize(256, 256, { fit: 'inside' })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const pixels = width * height;
  let lumSum = 0;
  let lumSq = 0;
  for (let i = 0; i < pixels; i++) {
    const v = data[i] as number;
    lumSum += v;
    lumSq += v * v;
  }
  const lumMean = pixels > 0 ? lumSum / pixels : 0;
  const stdev = pixels > 0 ? Math.sqrt(Math.max(0, lumSq / pixels - lumMean * lumMean)) : 0;
  if (stdev < LIMITS.minPhotoSpread) return { stdev, focus: 0 };

  let sum = 0;
  let sumSq = 0;
  let n = 0;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      const lap =
        4 * (data[i] as number) -
        (data[i - 1] as number) -
        (data[i + 1] as number) -
        (data[i - width] as number) -
        (data[i + width] as number);
      sum += lap;
      sumSq += lap * lap;
      n++;
    }
  }
  const mean = n > 0 ? sum / n : 0;
  const focus = n > 0 ? sumSq / n - mean * mean : 0;
  return { stdev, focus };
}

export async function checkPhoto(bytes: Uint8Array): Promise<Check<PhotoMeasures>> {
  let width: number;
  let height: number;
  try {
    const meta = await sharp(bytes).metadata();
    width = meta.width ?? 0;
    height = meta.height ?? 0;
  } catch {
    return reject('bad_image', 'That file could not be read as a photo.');
  }
  if (!width || !height) return reject('bad_image', 'That file could not be read as a photo.');
  const shortest = Math.min(width, height);
  const longest = Math.max(width, height);
  if (shortest < LIMITS.minPhotoSide) {
    return reject(
      'photo_too_small',
      `The photo is too small. Use one at least ${LIMITS.minPhotoSide}px on each side.`,
    );
  }
  if (longest > LIMITS.maxPhotoSide) {
    return reject('photo_too_large', 'The photo dimensions are too large. Use one under 12,000px.');
  }
  if (longest / shortest > LIMITS.maxAspect) {
    return reject('photo_aspect', 'The photo is too narrow. Use one that shows the whole product.');
  }
  const { stdev, focus } = await photoSpreadAndSharpness(bytes);
  if (stdev < LIMITS.minPhotoSpread) {
    return reject('photo_blank', 'The photo looks empty. Upload a clear photo of the product.');
  }
  const warnings: string[] = [];
  if (shortest < LIMITS.goodPhotoSide) warnings.push('low_resolution');
  if (focus < 8) warnings.push('blurry');
  return ok({ width, height, spread: round(stdev), sharpness: round(focus) }, warnings);
}

const MASK_SIZE = 96;

// Estimate a light studio background from the cell's border, including cream/off-white.
// A fixed white threshold turns a cream cell into a solid square and destroys its footprint.
function objectMask(data: Uint8Array, width: number, height: number, channels: number) {
  const border: number[][] = [[], [], []];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (x !== 0 && y !== 0 && x !== width - 1 && y !== height - 1) continue;
      for (let c = 0; c < 3; c++) border[c]?.push(data[(y * width + x) * channels + c] ?? 255);
    }
  }
  const background = border.map(
    (values) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? 255,
  );
  // Dark/cluttered borders are not evidence of a studio background: keep the white fallback.
  if (Math.min(...background) < 180) background.fill(255);
  return Uint8Array.from({ length: width * height }, (_, p) =>
    background.some((value, c) => Math.abs((data[p * channels + c] ?? 255) - value) > 20) ? 1 : 0,
  );
}

async function footprint(cell: Uint8Array): Promise<Uint8Array> {
  const { data, info } = await sharp(cell)
    .resize(MASK_SIZE, MASK_SIZE, { fit: 'fill' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return objectMask(data, info.width, info.height, info.channels);
}

// How well a footprint matches itself turned by `degrees` about its centre of mass (1 is a match).
function turnedOverlap(mask: Uint8Array, degrees: number): number {
  let area = 0;
  let cx = 0;
  let cy = 0;
  for (let y = 0; y < MASK_SIZE; y++) {
    for (let x = 0; x < MASK_SIZE; x++) {
      if (!mask[y * MASK_SIZE + x]) continue;
      area++;
      cx += x;
      cy += y;
    }
  }
  if (!area) return 0;
  cx /= area;
  cy /= area;
  const angle = (degrees * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  let both = 0;
  let either = 0;
  for (let y = 0; y < MASK_SIZE; y++) {
    for (let x = 0; x < MASK_SIZE; x++) {
      const sx = Math.round(cx + (x - cx) * cos + (y - cy) * sin);
      const sy = Math.round(cy - (x - cx) * sin + (y - cy) * cos);
      const isTurned =
        sx >= 0 && sx < MASK_SIZE && sy >= 0 && sy < MASK_SIZE && mask[sy * MASK_SIZE + sx] === 1;
      const isOriginal = mask[y * MASK_SIZE + x] === 1;
      if (isTurned && isOriginal) both++;
      if (isTurned || isOriginal) either++;
    }
  }
  return both / either;
}

// Similar turnaround views are right for a product that looks the same from every side,
// and wrong when the model copied one view of anything else. The top-down view decides: a round
// product has a round top, a copied view of a chair or table does not.
async function isRoundProduct(top: Uint8Array, limits: Limits): Promise<boolean> {
  const mask = await footprint(top);
  return turnedOverlap(mask, 45) >= limits.roundTopOverlap;
}

// How many pixels a row or column of the footprint counts for the object's extent: a line of
// two or fewer off-white pixels is a speck or an edge, not the object.
const SPECK = 2;

// The extent of the object along one axis of a cell, from the object pixels in each row or column.
function objectSpan(counts: number[]): number {
  const first = counts.findIndex((count) => count > SPECK);
  if (first < 0) return 0;
  return (
    counts.length -
    counts
      .slice()
      .reverse()
      .findIndex((count) => count > SPECK) -
    first
  );
}

// The thinnest side the nine cells show, over the largest side any of them shows. The camera
// circles the object at one elevation, so a mirror turns to a sliver in its side views and a rug
// or tray is short in all of them.
function sheetThinness(cells: number[][]): number | undefined {
  const thinnest = Math.min(...cells.map((sides) => Math.min(...sides)));
  const longest = Math.max(...cells.map((sides) => Math.max(...sides)));
  return longest > 0 && Number.isFinite(thinnest) ? round(thinnest / longest) : undefined;
}

// The sheet must be a usable 3x3 grid: big enough, with an object in nearly every cell.
export async function checkSheet(
  sheet: Uint8Array,
  limits: Limits = LIMITS,
): Promise<Check<SheetMeasures>> {
  let side: number;
  try {
    const { width = 0, height = 0 } = await sharp(sheet).metadata();
    side = Math.min(width, height);
  } catch {
    return reject('sheet_unreadable', 'The angle sheet could not be read.');
  }
  if (side < limits.minSheetSide)
    return reject('sheet_small', 'The angle sheet came back too small.');

  const cells = await cutCells(sheet);
  // The nine cells are measured together: sharp decodes on its own threads, and the order of the
  // results is the order of the views.
  const measured = await Promise.all(
    cells.map(async (cell) => {
      const { data, info } = await sharp(cell)
        .resize(64, 64, { fit: 'fill' })
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      // Read foreground relative to the studio background at the cell border.
      // Derive the greyscale signature from the same RGB buffer instead of decoding each cell twice.
      const mask = objectMask(data, info.width, info.height, info.channels);
      let object = 0;
      const columns = new Array<number>(info.width).fill(0);
      const rows = new Array<number>(info.height).fill(0);
      const signature = new Uint8Array(info.width * info.height);
      for (let p = 0, i = 0; i < data.length; p++, i += info.channels) {
        const r = data[i] as number;
        const g = data[i + 1] as number;
        const b = data[i + 2] as number;
        signature[p] = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
        if (mask[p]) {
          object++;
          columns[p % info.width]++;
          rows[Math.floor(p / info.width)]++;
        }
      }
      return {
        isEmpty: object / (info.width * info.height) < 0.005,
        sides: [objectSpan(columns), objectSpan(rows)],
        signature,
      };
    }),
  );
  const empty = measured.filter((cell) => cell.isEmpty).length;
  const signatures = measured.map((cell) => cell.signature);
  if (empty > limits.maxEmptyCells) {
    return reject('sheet_empty', `The angle sheet is missing the object in ${empty} of 9 views.`);
  }

  // The eight turnaround views must be different pictures: a model that repeats one view (or
  // pastes the photo into every cell) gives TRELLIS nothing to reconstruct from.
  const ring = signatures.slice(0, VIEWS.length - 1);
  const distance = (a: Uint8Array, b: Uint8Array) =>
    a.reduce((sum, value, i) => sum + Math.abs(value - (b[i] as number)), 0) / a.length / 255;
  const nearest = ring.map((view, i) =>
    Math.min(
      ...ring.map((other, j) => (i === j ? Number.POSITIVE_INFINITY : distance(view, other))),
    ),
  );
  const repeated = nearest.filter((gap) => gap < limits.duplicateViewDistance).length;
  const isRound =
    repeated > limits.maxDuplicateViews &&
    // The top must be a different camera view too, not the same circular picture pasted nine times.
    ring.every(
      (view) =>
        distance(view, signatures[VIEWS.length - 1] as Uint8Array) >= limits.duplicateViewDistance,
    ) &&
    (await isRoundProduct(cells[VIEWS.length - 1] as Uint8Array, limits));
  if (repeated > limits.maxDuplicateViews && !isRound) {
    return reject(
      'sheet_repeated_views',
      `The angle sheet repeats the same view in ${repeated} of 8 cells.`,
    );
  }
  const inconsistent = await inconsistentOppositeViews(cells, limits);
  if (inconsistent.length) {
    return reject(
      'sheet_inconsistent_structure',
      `Opposite views close a large opening in the object (${inconsistent.join(', ')}).`,
    );
  }
  return ok(
    {
      side,
      emptyCells: empty,
      repeatedViews: repeated,
      closestViews: round(Math.min(...nearest)),
      thinness: sheetThinness(measured.filter((cell) => !cell.isEmpty).map((cell) => cell.sides)),
    },
    [
      ...(empty > 0 ? ['empty_cell'] : []),
      ...(isRound ? ['same_from_every_side'] : repeated > 0 ? ['similar_views'] : []),
    ],
  );
}

// A binary glTF: magic, version 2, and a declared length that matches the file.
// A model whose thinnest side is a small share of its longest is a flat product (a mirror, a rug,
// a framed print) or a broken build (a photo pasted on a plate); `sheetThinness` is what the
// angle sheet drew and tells which, see `LIMITS`.
export function checkGlb(
  bytes: Uint8Array,
  context: { sheetThinness?: number; isDrawing?: boolean } = {},
  limits: Limits = LIMITS,
): Check<GlbMeasures> {
  if (bytes.byteLength < LIMITS.minGlbBytes)
    return reject('glb_small', 'The 3D model came back empty.');
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(0, true) !== 0x46546c67)
    return reject('glb_magic', 'The 3D model file is not valid.');
  if (view.getUint32(4, true) !== 2)
    return reject('glb_version', 'The 3D model file is not valid.');
  if (view.getUint32(8, true) !== bytes.byteLength) {
    return reject('glb_truncated', 'The 3D model download was cut short.');
  }
  const size = measureGlb(bytes);
  if (size) {
    const sides = [size.width, size.height, size.depth].sort((a, b) => a - b);
    const thickness = (sides[2] ?? 0) > 0 ? (sides[0] ?? 0) / (sides[2] ?? 1) : 1;
    const isSolidSheet = (context.sheetThinness ?? 0) >= limits.solidSheetThinness;
    if (context.isDrawing && thickness < limits.drawingGlbThickness) {
      return reject(
        'glb_flat',
        'The 3D model came back as a flat card with the drawing on it instead of a solid object.',
      );
    }
    if (
      thickness < limits.degenerateGlbThickness ||
      (thickness >= limits.flatGlbThickness && thickness < limits.thinGlbThickness && isSolidSheet)
    ) {
      return reject('glb_flat', 'The 3D model came back as a flat slab instead of a solid object.');
    }
  }
  return ok({ bytes: bytes.byteLength });
}
