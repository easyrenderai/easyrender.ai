import sharp from 'sharp';
import { type MaterialProfile, materialRules } from './materials';
import { DEFAULT_SHEET_SETTINGS } from './models';
import { cleanNote } from './note';
import { VIEW_PHRASES } from './packshot';
import { cutCells, VIEWS } from './sheet';
import { DEFAULT_SKILL, type RenderSkill } from './skills';

// Redrawing one tile of the 3x3 angle sheet. The owner points at a spot (or draws a box) on a
// tile and says what is wrong; the tile is drawn again with the sheet model and pasted over the
// old one, so the other eight views stay exactly as they are.

export const SHEET_TILES = VIEWS.length;
export const MAX_TILE_COMMENTS = 5;
export const MAX_TILES_PER_REDRAW = SHEET_TILES;

// A comment pinned on a tile. Positions are shares (0 to 1) of the tile's width and height, so
// they do not depend on how large the sheet is drawn. A point has no width or height.
export type TileComment = {
  note: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
};

export const isTileIndex = (value: unknown): value is number =>
  Number.isInteger(value) && (value as number) >= 0 && (value as number) < SHEET_TILES;

const share = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1;

// Reads the comments of one tile from untrusted input. Returns null when any of them is not a
// comment: a note, and a position inside the tile (a box must also fit inside it).
export function parseTileComments(input: unknown): TileComment[] | null {
  if (!Array.isArray(input) || input.length > MAX_TILE_COMMENTS) return null;
  const comments: TileComment[] = [];
  for (const item of input) {
    if (!item || typeof item !== 'object') return null;
    const { note, x, y, width, height } = item as Record<string, unknown>;
    if (typeof note !== 'string' || !share(x) || !share(y)) return null;
    const text = cleanNote(note);
    if (!text) return null;
    if (width === undefined && height === undefined) {
      comments.push({ note: text, x, y });
      continue;
    }
    if (!share(width) || !share(height) || width <= 0 || height <= 0) return null;
    if (x + width > 1.0001 || y + height > 1.0001) return null;
    comments.push({ note: text, x, y, width, height });
  }
  return comments;
}

const third = (value: number, names: [string, string, string]) =>
  names[value < 1 / 3 ? 0 : value < 2 / 3 ? 1 : 2];

const percent = (value: number) => `${Math.round(value * 100)}%`;

// Where a comment points, in words the model can use: the area of the picture and the exact shares.
export function describeSpot(comment: TileComment): string {
  const isBox = comment.width !== undefined && comment.height !== undefined;
  const cx = isBox ? comment.x + (comment.width as number) / 2 : comment.x;
  const cy = isBox ? comment.y + (comment.height as number) / 2 : comment.y;
  const area = `${third(cy, ['upper', 'middle', 'lower'])} ${third(cx, ['left', 'centre', 'right'])}`;
  if (!isBox) {
    return `at the ${area} of the picture (${percent(comment.x)} from the left, ${percent(comment.y)} from the top)`;
  }
  const right = comment.x + (comment.width as number);
  const bottom = comment.y + (comment.height as number);
  return `in the marked box at the ${area} of the picture (from ${percent(comment.x)} to ${percent(right)} across, from ${percent(comment.y)} to ${percent(bottom)} down)`;
}

export function tilePrompt(input: {
  tile: number;
  comments: TileComment[];
  // True when the owner's marks are drawn on image 3.
  hasMarks: boolean;
  skill?: RenderSkill;
  materials?: MaterialProfile[];
  productNote?: string | null;
}): string {
  const view = VIEW_PHRASES[VIEWS[input.tile] as (typeof VIEWS)[number]];
  const parts = [
    'Image 1 is the real product photo. Image 2 is one view of its turnaround sheet.' +
      (input.hasMarks
        ? ' Image 3 is the same view with bright pink marks showing where the owner wants a change. The marks are guides: never draw them in the result.'
        : ''),
    `Draw image 2 again as one picture of this exact product, as a ${view}. Keep the same camera angle, scale, framing and lighting as image 2.`,
    'Keep the same shape, proportions, materials, colour and every detail as the photo. Everything the owner did not mention must stay exactly as it is in image 2. Do not add, remove or redesign any other part, and never invent logos, text or decoration.',
    'Show the full object centred with a small margin on every side. Plain pure white background (#FFFFFF), even soft studio light, no cast shadows, no floor, no text, no border.',
    `Product guidance: ${(input.skill ?? DEFAULT_SKILL).guidance}`,
  ];
  const rules = materialRules(input.materials ?? []);
  if (rules) parts.push(rules);
  const product = cleanNote(input.productNote);
  if (product) parts.push(`Additional notes about the object: ${product}`);
  if (input.comments.length) {
    parts.push(
      `Fix only this, in this view:\n${input.comments
        .map((comment, index) => `${index + 1}. ${comment.note} (${describeSpot(comment)})`)
        .join('\n')}`,
    );
  } else {
    parts.push(
      'The owner was not happy with image 2. Draw this view again from the photo with cleaner, more faithful detail.',
    );
  }
  return parts.join('\n');
}

export function tileRequest(
  sourceUrl: string,
  tileUrl: string,
  marksUrl: string | null,
  prompt: string,
  settings = DEFAULT_SHEET_SETTINGS,
) {
  return {
    path: settings.path,
    body: {
      input: {
        ...settings.input,
        prompt,
        image_input: marksUrl ? [sourceUrl, tileUrl, marksUrl] : [sourceUrl, tileUrl],
      },
    },
  };
}

// One cell of the sheet as its own picture.
export async function cutTile(sheet: Uint8Array, index: number): Promise<Uint8Array> {
  const cell = (await cutCells(sheet))[index];
  if (!cell) throw new Error(`no tile ${index}`);
  return cell;
}

// The tile with the owner's marks drawn on it, for the model to read: a ring where they pointed
// or a box where they drew one. Shapes only, because a server without fonts cannot draw text.
export async function markTile(tile: Uint8Array, comments: TileComment[]): Promise<Uint8Array> {
  const { width = 0, height = 0 } = await sharp(tile).metadata();
  const stroke = Math.max(4, Math.round(Math.min(width, height) / 90));
  const marks = comments
    .map((comment) => {
      if (comment.width !== undefined && comment.height !== undefined) {
        return `<rect x="${comment.x * width}" y="${comment.y * height}" width="${comment.width * width}" height="${comment.height * height}" fill="rgb(255 0 200 / 0.12)" stroke="#ff00c8" stroke-width="${stroke}" stroke-dasharray="${stroke * 3} ${stroke * 2}"/>`;
      }
      const r = Math.min(width, height) * 0.07;
      return `<circle cx="${comment.x * width}" cy="${comment.y * height}" r="${r}" fill="rgb(255 0 200 / 0.12)" stroke="#ff00c8" stroke-width="${stroke}"/><circle cx="${comment.x * width}" cy="${comment.y * height}" r="${stroke}" fill="#ff00c8"/>`;
    })
    .join('');
  const overlay = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${marks}</svg>`,
  );
  const output = await sharp(tile)
    .composite([{ input: overlay, top: 0, left: 0 }])
    .png()
    .toBuffer();
  return new Uint8Array(output);
}

// Pastes a redrawn tile over its cell of the sheet and leaves every other pixel alone. The cell
// grid is the one cutCells reads, so the new picture is scaled to exactly that cell.
export async function pasteTile(
  sheet: Uint8Array,
  index: number,
  tile: Uint8Array,
): Promise<Uint8Array> {
  const { width = 0, height = 0 } = await sharp(sheet).metadata();
  const cell = Math.floor(Math.min(width, height) / 3);
  if (cell < 3) throw new Error(`sheet too small to paste into: ${width}x${height}`);
  const fitted = await sharp(tile).resize(cell, cell, { fit: 'fill' }).png().toBuffer();
  const output = await sharp(sheet)
    .composite([{ input: fitted, left: (index % 3) * cell, top: Math.floor(index / 3) * cell }])
    .png()
    .toBuffer();
  return new Uint8Array(output);
}
