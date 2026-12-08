import { db } from '@easyrender/db';
import sharp from 'sharp';
import { afterAll, describe, expect, it } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const run = describe.skipIf(!url);

const answering = (text: string) => ({
  messages: { create: async () => ({ content: [{ type: 'text', text }] }) as never },
});
const failing = {
  messages: {
    create: async () => {
      throw new Error('provider down');
    },
  },
};

run('photo screen (real database)', () => {
  const photo = () =>
    sharp({ create: { width: 64, height: 64, channels: 3, background: '#888' } })
      .jpeg()
      .toBuffer();
  const anon = () => ({ anonId: `anon_${Math.random().toString(36).slice(2)}` });

  afterAll(async () => {
    await db().$disconnect();
  });

  it('lets an ordinary photo through and records nothing', async () => {
    const { screenPhoto } = await import('./photo-screen');
    const actor = anon();
    await screenPhoto(actor, await photo(), answering('{"explicit": false}'));
    expect(await db().photoStrike.count({ where: { anonId: actor.anonId } })).toBe(0);
  });

  it('refuses an explicit photo, records a strike, then blocks the visitor after three', async () => {
    const { screenPhoto } = await import('./photo-screen');
    const actor = anon();
    const bytes = await photo();
    for (let i = 0; i < 3; i++) {
      await expect(
        screenPhoto(actor, bytes, answering('{"explicit": true}')),
      ).rejects.toMatchObject({
        code: 'adult_content',
        status: 422,
      });
    }
    expect(await db().photoStrike.count({ where: { anonId: actor.anonId } })).toBe(3);
    // Even an ordinary photo is refused now, and no more strikes pile up.
    await expect(screenPhoto(actor, bytes, answering('{"explicit": false}'))).rejects.toMatchObject(
      {
        code: 'upload_blocked',
        status: 403,
      },
    );
    expect(await db().photoStrike.count({ where: { anonId: actor.anonId } })).toBe(3);
  });

  it('lets the photo through when the check cannot run', async () => {
    const { screenPhoto } = await import('./photo-screen');
    const actor = anon();
    await screenPhoto(actor, await photo(), failing);
    await screenPhoto(actor, await photo(), answering('I cannot say.'));
    await screenPhoto(actor, await photo(), null);
    expect(await db().photoStrike.count({ where: { anonId: actor.anonId } })).toBe(0);
  });
});
