import { describe, expect, it } from 'vitest';
import { greetingName, outreachLocale, outreachSegment, pieceName } from './buyer-outreach';

describe('buyer outreach', () => {
  it('calls only a low rating a complaint, then tells paid-and-idle, unrated and happy apart', () => {
    expect(outreachSegment(2, 3)).toBe('unhappy');
    expect(outreachSegment(3, 1)).toBe('unhappy');
    expect(outreachSegment(null, 0)).toBe('noModel');
    expect(outreachSegment(null, 2)).toBe('noSignal');
    expect(outreachSegment(4, 2)).toBe('happy');
  });

  it('skips camera file names and shortens long prompts at a word', () => {
    expect(pieceName({ prompt: null, name: 'IMG_2034.JPG' })).toBeNull();
    expect(pieceName({ prompt: null, name: 'PXL_20261102_101010.jpg' })).toBeNull();
    expect(
      pieceName({ prompt: null, name: 'WhatsApp Image 2026-11-02 at 10.00.00.jpeg' }),
    ).toBeNull();
    expect(pieceName({ prompt: '  ', name: 'Sofa_Verde.webp' })).toBe('Sofa Verde');
    const long = pieceName({
      prompt: 'A modern oak dining chair with curved back and black steel legs for a showroom',
      name: null,
    });
    expect(long).toBe('A modern oak dining chair with curved back and black steel…');
  });

  it('writes in the app language, else the country language, else English', () => {
    const locales = ['en', 'es', 'de', 'fr', 'it', 'pt'];
    expect(outreachLocale('fr-FR', 'ES', locales)).toBe('fr');
    expect(outreachLocale(null, 'AR', locales)).toBe('es');
    expect(outreachLocale(null, 'br', locales)).toBe('pt');
    expect(outreachLocale('nl', 'NL', locales)).toBe('en');
    expect(outreachLocale(null, null, locales)).toBe('en');
  });

  it('greets by first name only when the name looks like one', () => {
    expect(greetingName('ana lópez')).toBe('Ana');
    expect(greetingName('jorge@example.test')).toBe('');
    expect(greetingName('user_123')).toBe('');
    expect(greetingName('  ')).toBe('');
  });
});
