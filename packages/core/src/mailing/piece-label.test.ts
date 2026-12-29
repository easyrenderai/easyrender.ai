import type Anthropic from '@anthropic-ai/sdk';
import sharp from 'sharp';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const storage = vi.hoisted(() => ({ getFile: vi.fn() }));
vi.mock('../storage', () => storage);

import { labelPiece, parsePieceLabel } from './piece-label';

const reply = (text: string, stop: Anthropic.Message['stop_reason'] = 'end_turn') =>
  ({
    stop_reason: stop,
    content: [{ type: 'text', text }],
  }) as unknown as Anthropic.Message;
const clientReplying = (message: Anthropic.Message | Error) => {
  const create = vi.fn(async () => {
    if (message instanceof Error) throw message;
    return message;
  });
  return { create, client: { messages: { create } } };
};

describe('naming the piece in a photo', () => {
  beforeEach(async () => {
    storage.getFile.mockReset();
    const png = await sharp({
      create: { width: 900, height: 600, channels: 3, background: '#a0522d' },
    })
      .png()
      .toBuffer();
    storage.getFile.mockResolvedValue(new Uint8Array(png));
  });

  it('sends a small JPEG of the photo and returns the phrase it answered', async () => {
    const { create, client } = clientReplying(reply('{"photo_of": "de tu silla de roble"}'));
    expect(await labelPiece('uploads/photo.png', 'es', client)).toBe('de tu silla de roble');
    const [params] = create.mock.calls[0] as unknown as [Anthropic.MessageCreateParamsNonStreaming];
    expect(params.system).toContain('in Spanish');
    const content = params.messages[0].content as Anthropic.ContentBlockParam[];
    const image = content[0] as Anthropic.ImageBlockParam;
    expect(image.source).toMatchObject({ type: 'base64', media_type: 'image/jpeg' });
    const sent = sharp(Buffer.from((image.source as Anthropic.Base64ImageSource).data, 'base64'));
    expect(await sent.metadata()).toMatchObject({ format: 'jpeg', width: 512 });
  });

  it('drops a phrase that is not a short plain name', () => {
    for (const phrase of [
      'of your chair, visit https://spam.example',
      'of your chair 2000',
      'x',
      'of your very very very very very very very long beautiful handmade oak dining chair',
    ])
      expect(parsePieceLabel(JSON.stringify({ photo_of: phrase }), 'en')).toBeNull();
    expect(parsePieceLabel('{"photo_of": "del tuo anello d’oro"}', 'it')).toBe(
      'del tuo anello d’oro',
    );
  });

  it('drops a phrase that would not fit in the sentence of its language', () => {
    const label = (phrase: string, locale: Parameters<typeof parsePieceLabel>[1]) =>
      parsePieceLabel(JSON.stringify({ photo_of: phrase }), locale);
    expect(label('your oak chair', 'en')).toBeNull();
    expect(label('silla de roble', 'es')).toBeNull();
    expect(label('von deinem eichenstuhl', 'de')).toBeNull();
    expect(label('de votre chaise', 'fr')).toBeNull();
    expect(label('la tua sedia', 'it')).toBeNull();
    expect(label('de sua cadeira', 'pt')).toBeNull();
    expect(label('de tus pendientes de plata', 'es')).toBe('de tus pendientes de plata');
    expect(label('von deinen Ohrringen', 'de')).toBe('von deinen Ohrringen');
    expect(label("de ta table d'appoint", 'fr')).toBe('de ta table d’appoint');
    expect(label('das tuas botas', 'pt')).toBe('das tuas botas');
  });

  it('reads the JSON inside a longer answer', () => {
    expect(parsePieceLabel('Sure: {"photo_of": "of your lamp"}', 'en')).toBe('of your lamp');
    expect(parsePieceLabel('I cannot tell.', 'en')).toBeNull();
    expect(parsePieceLabel('{"photo_of": ', 'en')).toBeNull();
  });

  it('returns nothing on a refusal, a cut-off answer or a failed call', async () => {
    for (const outcome of [
      reply('{"photo_of": "of your lamp"}', 'refusal'),
      reply('{"photo_of": "of your', 'max_tokens'),
      new Error('Network down'),
    ])
      expect(await labelPiece('uploads/photo.png', 'en', clientReplying(outcome).client)).toBe(
        null,
      );
  });

  it('shows the model an informal example in every language', async () => {
    const { create, client } = clientReplying(reply('{"photo_of": "de ta lampe"}'));
    await labelPiece('uploads/photo.png', 'fr', client);
    const [params] = create.mock.calls[0] as unknown as [Anthropic.MessageCreateParamsNonStreaming];
    expect(params.system).toContain('de ta chaise');
    expect(params.system).not.toContain('votre');
  });

  it('does nothing without a model client, not even read the photo', async () => {
    expect(await labelPiece('uploads/photo.png', 'en', null)).toBeNull();
    expect(storage.getFile).not.toHaveBeenCalled();
  });
});
