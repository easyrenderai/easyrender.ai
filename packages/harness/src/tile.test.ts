import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { creditsFor, SHEET_COST_USD, TILE_REDRAW_CREDITS } from './pricing';
import { VIEWS } from './sheet';
import {
  cutTile,
  describeSpot,
  MAX_TILE_COMMENTS,
  markTile,
  parseTileComments,
  pasteTile,
  tilePrompt,
  tileRequest,
} from './tile';

const CELL = 90;
const SIZE = CELL * 3;

// A sheet whose nine cells are nine flat colours, so a pasted cell is easy to tell from the rest.
async function flatSheet() {
  const cells = VIEWS.map((_, index) => ({
    input: {
      create: {
        width: CELL,
        height: CELL,
        channels: 3 as const,
        background: { r: 20 + index * 25, g: 200 - index * 15, b: 90 },
      },
    },
    left: (index % 3) * CELL,
    top: Math.floor(index / 3) * CELL,
  }));
  const buffer = await sharp({
    create: { width: SIZE, height: SIZE, channels: 3, background: '#ffffff' },
  })
    .composite(cells.map((cell) => ({ ...cell, input: cell.input })))
    .png()
    .toBuffer();
  return new Uint8Array(buffer);
}

const pixel = async (image: Uint8Array, x: number, y: number) => {
  const { data, info } = await sharp(image)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const i = (y * info.width + x) * info.channels;
  return [data[i], data[i + 1], data[i + 2]];
};

describe('tile redraw pricing', () => {
  it('is one sheet-model picture at the usual margin', () => {
    expect(TILE_REDRAW_CREDITS).toBe(creditsFor(SHEET_COST_USD));
  });
});

describe('parseTileComments', () => {
  it('reads a point and a box', () => {
    expect(
      parseTileComments([
        { note: '  Flatten   the seat  ', x: 0.5, y: 0.25 },
        { note: 'Thicker leg', x: 0.1, y: 0.6, width: 0.2, height: 0.3 },
      ]),
    ).toEqual([
      { note: 'Flatten the seat', x: 0.5, y: 0.25 },
      { note: 'Thicker leg', x: 0.1, y: 0.6, width: 0.2, height: 0.3 },
    ]);
  });

  it('refuses anything that is not a note at a spot inside the tile', () => {
    expect(parseTileComments('nope')).toBeNull();
    expect(parseTileComments([{ note: '', x: 0.5, y: 0.5 }])).toBeNull();
    expect(parseTileComments([{ note: 'a', x: 1.2, y: 0.5 }])).toBeNull();
    expect(parseTileComments([{ note: 'a', x: Number.NaN, y: 0.5 }])).toBeNull();
    expect(parseTileComments([{ note: 'a', x: 0.5, y: 0.5, width: 0.2 }])).toBeNull();
    expect(parseTileComments([{ note: 'a', x: 0.9, y: 0.1, width: 0.3, height: 0.2 }])).toBeNull();
    expect(parseTileComments([{ note: 'a', x: 0.1, y: 0.1, width: 0, height: 0.2 }])).toBeNull();
    expect(
      parseTileComments(
        Array.from({ length: MAX_TILE_COMMENTS + 1 }, () => ({ note: 'a', x: 0, y: 0 })),
      ),
    ).toBeNull();
  });
});

describe('describeSpot and tilePrompt', () => {
  it('says where the owner pointed in words and shares', () => {
    expect(describeSpot({ note: 'x', x: 0.1, y: 0.1 })).toBe(
      'at the upper left of the picture (10% from the left, 10% from the top)',
    );
    expect(describeSpot({ note: 'x', x: 0.4, y: 0.7, width: 0.2, height: 0.2 })).toContain(
      'marked box at the lower centre',
    );
  });

  it('names the view, keeps the rest of the view, and lists every comment', () => {
    const prompt = tilePrompt({
      tile: 1,
      hasMarks: true,
      comments: [
        { note: 'Seat edge is too flat', x: 0.6, y: 0.4 },
        { note: 'Leg too thin', x: 0.2, y: 0.8 },
      ],
    });
    expect(prompt).toContain('front-right');
    expect(prompt).toContain('Image 3');
    expect(prompt).toContain('Everything the owner did not mention must stay exactly as it is');
    expect(prompt).toContain('1. Seat edge is too flat');
    expect(prompt).toContain('2. Leg too thin');
  });

  it('draws the view again from the photo when there is no comment', () => {
    const prompt = tilePrompt({ tile: 8, hasMarks: false, comments: [] });
    expect(prompt).not.toContain('Image 3');
    expect(prompt).toContain('not happy with image 2');
  });

  it('sends the photo and the tile, and the marks when there are some', () => {
    const plain = tileRequest('s', 't', null, 'p');
    const marked = tileRequest('s', 't', 'm', 'p');
    expect(plain.body.input.image_input).toEqual(['s', 't']);
    expect(marked.body.input.image_input).toEqual(['s', 't', 'm']);
    expect(marked.body.input.prompt).toBe('p');
  });
});

describe('cutting, marking and pasting a tile', () => {
  it('cuts the cell the index names', async () => {
    const sheet = await flatSheet();
    const tile = await cutTile(sheet, 4);
    expect(await pixel(tile, 20, 20)).toEqual(await pixel(sheet, CELL + 28, CELL + 28));
  });

  it('draws a pink mark where the owner pointed and leaves the far corner alone', async () => {
    const base = await sharp({
      create: { width: 200, height: 200, channels: 3, background: '#ffffff' },
    })
      .png()
      .toBuffer();
    const marked = await markTile(new Uint8Array(base), [{ note: 'x', x: 0.5, y: 0.5 }]);
    const [r, g, b] = await pixel(marked, 100, 100);
    expect(r).toBeGreaterThan(200);
    expect(g).toBeLessThan(120);
    expect(b).toBeGreaterThan(150);
    expect(await pixel(marked, 2, 2)).toEqual([255, 255, 255]);
  });

  it('pastes a new tile over one cell and leaves the other eight exactly as they were', async () => {
    const sheet = await flatSheet();
    const fresh = new Uint8Array(
      await sharp({
        create: { width: 400, height: 400, channels: 3, background: { r: 255, g: 0, b: 0 } },
      })
        .png()
        .toBuffer(),
    );
    const next = await pasteTile(sheet, 5, fresh);
    const before = await sharp(sheet).removeAlpha().raw().toBuffer();
    const after = await sharp(next).removeAlpha().raw().toBuffer();
    expect((await sharp(next).metadata()).width).toBe(SIZE);
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const isPasted = x >= 2 * CELL && x < 3 * CELL && y >= CELL && y < 2 * CELL;
        const i = (y * SIZE + x) * 3;
        const same = [0, 1, 2].every((c) => before[i + c] === after[i + c]);
        expect(same).toBe(!isPasted);
      }
    }
    expect(await pixel(next, 2 * CELL + 10, CELL + 10)).toEqual([255, 0, 0]);
  });
});
