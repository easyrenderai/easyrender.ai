import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import {
  BUILD_MODEL,
  BUILD_MODEL_2,
  buildCostUsd,
  buildRequest,
  buildRequestFor,
  FINAL_SHEET_MODEL,
  SHEET_MODEL,
} from './models';
import {
  BUILD_QUALITY_CREDITS,
  CREDIT_USD,
  creditsFor,
  FINAL_SHEET_COST_USD,
  HIGH_BUILD_COST_USD,
  isBuildQuality,
  isPlanId,
  isValidPaygCredits,
  MEDIUM_BUILD_COST_USD,
  PLAN_IDS,
  PRO_PLAN,
  paygPriceCents,
  RENDER_COST_USD,
  RENDER_CREDITS,
  rendersFor,
  SHEET_COST_USD,
  SHEET_CREDITS,
  SUBSCRIPTION_PLANS,
} from './pricing';
import { findGlbUrl } from './replicate';
import { cutCells, sheetOutputUrl, sheetPrompt, VIEWS } from './sheet';
import { lockedPreview, watermark } from './watermark';

describe('build quality', () => {
  it('prices each quality at its cost plus the one margin, with Low unchanged', () => {
    expect(BUILD_QUALITY_CREDITS.low).toBe(RENDER_CREDITS);
    expect(BUILD_QUALITY_CREDITS.medium).toBe(creditsFor(MEDIUM_BUILD_COST_USD));
    expect(BUILD_QUALITY_CREDITS.high).toBe(creditsFor(HIGH_BUILD_COST_USD));
    expect(BUILD_QUALITY_CREDITS.low).toBeLessThan(BUILD_QUALITY_CREDITS.medium);
    expect(BUILD_QUALITY_CREDITS.medium).toBeLessThan(BUILD_QUALITY_CREDITS.high);
    // Each price covers its cost at a 70% margin.
    expect(BUILD_QUALITY_CREDITS.medium * CREDIT_USD * 0.3).toBeGreaterThanOrEqual(
      MEDIUM_BUILD_COST_USD - 1e-9,
    );
    expect(BUILD_QUALITY_CREDITS.high * CREDIT_USD * 0.3).toBeGreaterThanOrEqual(
      HIGH_BUILD_COST_USD - 1e-9,
    );
  });

  it('builds Low exactly as before and sends one photo to TRELLIS.2 for Medium and High', () => {
    const images = ['photo', 'cell-1', 'cell-2'];
    expect(buildRequestFor('low', images)).toEqual(buildRequest(images));
    expect(buildRequestFor('low', images).version).toBe(BUILD_MODEL.version);
    for (const quality of ['medium', 'high'] as const) {
      const request = buildRequestFor(quality, images);
      expect(request.version).toBe(BUILD_MODEL_2.version);
      expect(request.input).toMatchObject({ image: 'photo', generate_model: true });
      expect(request.input).not.toHaveProperty('images');
    }
    expect(buildRequestFor('high', images).input).toMatchObject({
      pipeline_type: '1536_cascade',
      texture_size: 4096,
    });
    expect(buildRequestFor('medium', images).input).toMatchObject({
      pipeline_type: '1024_cascade',
      texture_size: 2048,
    });
  });

  it('recognises only the three qualities', () => {
    expect(['low', 'medium', 'high'].every(isBuildQuality)).toBe(true);
    expect(isBuildQuality('ultra')).toBe(false);
    expect(isBuildQuality(undefined)).toBe(false);
  });
});

describe('pricing', () => {
  it('keeps a 70% margin over cost', () => {
    expect(creditsFor(0.3)).toBe(100);
    expect(creditsFor(0.24)).toBe(80);
    expect(RENDER_CREDITS).toBe(35);
    // revenue per render covers cost / (1 - margin)
    expect(RENDER_CREDITS * 0.01 * 0.3).toBeGreaterThanOrEqual(RENDER_COST_USD - 1e-9);
  });

  it('prices the angle sheet alone below the full render', () => {
    expect(SHEET_COST_USD).toBe(SHEET_MODEL.costUsd);
    expect(FINAL_SHEET_COST_USD).toBe(FINAL_SHEET_MODEL.costUsd);
    expect(SHEET_CREDITS).toBe(12);
    expect(SHEET_CREDITS).toBeLessThan(RENDER_CREDITS);
  });

  it('prices pay as you go at one cent per credit', () => {
    expect(paygPriceCents(1000)).toBe(1000);
    expect(paygPriceCents(2500)).toBe(2500);
    expect(isValidPaygCredits(499)).toBe(false);
    expect(isValidPaygCredits(500)).toBe(true);
    expect(isValidPaygCredits(100_000)).toBe(true);
    expect(isValidPaygCredits(100_001)).toBe(false);
    expect(isValidPaygCredits(1000.5)).toBe(false);
  });

  it('counts whole renders per credit amount', () => {
    expect(rendersFor(1000)).toBe(28);
    expect(rendersFor(PRO_PLAN.monthlyCredits)).toBe(157);
  });

  it('gives every monthly plan a cheaper credit than pay as you go, and a bigger plan a cheaper one', () => {
    expect(PLAN_IDS).toEqual(['creator', 'pro', 'scale']);
    const perCredit = PLAN_IDS.map(
      (id) => SUBSCRIPTION_PLANS[id].priceCents / 100 / SUBSCRIPTION_PLANS[id].monthlyCredits,
    );
    for (const price of perCredit) expect(price).toBeLessThan(CREDIT_USD);
    expect(perCredit).toEqual([...perCredit].sort((a, b) => b - a));
    expect(new Set(perCredit).size).toBe(perCredit.length);
  });

  it('only accepts known plan ids', () => {
    expect(['creator', 'pro', 'scale'].every(isPlanId)).toBe(true);
    expect(['enterprise', 'toString', '', null, 3].some(isPlanId)).toBe(false);
  });
});

describe('replicate output', () => {
  it('finds the GLB in nested TRELLIS output', () => {
    expect(findGlbUrl({ model_file: 'https://x/a.glb', color_video: 'https://x/v.mp4' })).toBe(
      'https://x/a.glb',
    );
    expect(findGlbUrl(['https://x/v.mp4', { mesh: 'https://x/m.glb?sig=1' }])).toBe(
      'https://x/m.glb?sig=1',
    );
    expect(findGlbUrl({ video: 'https://x/v.mp4' })).toBeNull();
  });

  it('reads the sheet URL from string or array output', () => {
    expect(sheetOutputUrl('https://x/s.png')).toBe('https://x/s.png');
    expect(sheetOutputUrl(['https://x/s.png'])).toBe('https://x/s.png');
    expect(sheetOutputUrl(null)).toBeNull();
  });

  it('prices the build by GPU seconds and keeps the photo first', () => {
    expect(buildCostUsd(60)).toBeCloseTo(0.084);
    expect(buildRequest(['p', 'c1']).input.images).toEqual(['p', 'c1']);
  });
});

describe('sheet', () => {
  it('appends the user note without replacing the turnaround prompt', () => {
    expect(sheetPrompt('')).not.toContain('Additional notes');
    const prompt = sheetPrompt('  teak outdoor bench ');
    expect(prompt).toContain('3x3 turnaround sheet');
    expect(prompt.endsWith('Additional notes about the object: teak outdoor bench')).toBe(true);
  });

  it('cuts nine inset cells from a square sheet', async () => {
    const sheet = await sharp({
      create: { width: 300, height: 300, channels: 3, background: '#ffffff' },
    })
      .png()
      .toBuffer();
    const cells = await cutCells(new Uint8Array(sheet));
    expect(cells).toHaveLength(VIEWS.length);
    const meta = await sharp(cells[0]).metadata();
    expect([meta.width, meta.height]).toEqual([84, 84]);
  });

  it('watermarks a downscaled preview', async () => {
    const sheet = await sharp({
      create: { width: 2048, height: 2048, channels: 3, background: '#ffffff' },
    })
      .png()
      .toBuffer();
    const preview = await watermark(new Uint8Array(sheet));
    const meta = await sharp(preview).metadata();
    expect(meta.format).toBe('webp');
    expect(meta.width).toBe(1024);
  });

  it('blurs the locked preview until a hard edge is gone', async () => {
    const block = await sharp({
      create: { width: 1000, height: 1000, channels: 3, background: '#000000' },
    })
      .png()
      .toBuffer();
    const sheet = await sharp({
      create: { width: 2048, height: 2048, channels: 3, background: '#ffffff' },
    })
      .composite([{ input: block, left: 500, top: 500 }])
      .png()
      .toBuffer();
    const locked = await lockedPreview(new Uint8Array(sheet));
    const { data, info } = await sharp(locked)
      .greyscale()
      .raw()
      .toBuffer({ resolveWithObject: true });
    expect(info.width).toBeLessThanOrEqual(480);
    // The original jumps from 255 to 0 between two neighbouring pixels; the blur spreads that out.
    let steepest = 0;
    for (let i = 1; i < data.length; i += 1) {
      if (i % info.width !== 0) steepest = Math.max(steepest, Math.abs(data[i] - data[i - 1]));
    }
    expect(steepest).toBeLessThan(20);
  });

  it('leaves the sheet it stamps untouched, so the stored master stays clean', async () => {
    const sheet = new Uint8Array(
      await sharp({
        create: { width: 1024, height: 1024, channels: 3, background: '#ffffff' },
      })
        .png()
        .toBuffer(),
    );
    const before = Buffer.from(sheet);
    const preview = await watermark(sheet);
    expect(Buffer.from(sheet).equals(before)).toBe(true);
    expect(Buffer.from(preview).equals(before)).toBe(false);
    // The master is still a plain white sheet: no mark in any pixel.
    const { data } = await sharp(sheet).raw().toBuffer({ resolveWithObject: true });
    expect(data.every((value) => value === 255)).toBe(true);
  });

  it('draws the brand mark over the preview, as shapes that need no fonts', async () => {
    const sheet = await sharp({
      create: { width: 1024, height: 1024, channels: 3, background: '#ffffff' },
    })
      .png()
      .toBuffer();
    const preview = await sharp(await watermark(new Uint8Array(sheet)))
      .raw()
      .toBuffer({
        resolveWithObject: true,
      });
    // A plain white sheet has no darker pixels; the mark puts some on it.
    const dark = [...preview.data].filter((value, index) => index % 3 === 0 && value < 235).length;
    expect(dark).toBeGreaterThan(5000);
    // The marks are sparse, so most of the image is still the photo.
    expect(dark).toBeLessThan((1024 * 1024) / 4);
  });

  it('stamps the mark in the middle of every one of the nine views', async () => {
    const sheet = await sharp({
      create: { width: 1024, height: 1024, channels: 3, background: '#ffffff' },
    })
      .png()
      .toBuffer();
    const { data, info } = await sharp(await watermark(new Uint8Array(sheet)))
      .raw()
      .toBuffer({ resolveWithObject: true });
    const red = (x: number, y: number) => data[(y * info.width + x) * info.channels] ?? 255;
    const cell = info.width / 3;
    // Every view carries the mark at its centre, so no single view can be cropped out clean.
    for (let row = 0; row < 3; row += 1) {
      for (let column = 0; column < 3; column += 1) {
        const x = Math.round(column * cell + cell / 2);
        const y = Math.round(row * cell + cell / 2);
        let darkest = 255;
        for (let dx = -20; dx <= 20; dx += 1) {
          for (let dy = -20; dy <= 20; dy += 1) darkest = Math.min(darkest, red(x + dx, y + dy));
        }
        expect(darkest).toBeLessThan(200);
      }
    }
    // The mark stays inside its view: the sheet's corners stay clean.
    for (const [x, y] of [
      [10, 10],
      [1010, 10],
      [10, 1010],
      [1010, 1010],
    ] as const) {
      expect(red(x, y)).toBeGreaterThan(245);
    }
  });
});
