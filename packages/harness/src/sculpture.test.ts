import { describe, expect, it } from 'vitest';
import { defaultBuildQuality, isSculptureText } from './sculpture';

describe('isSculptureText', () => {
  it('knows a statue, bust or figurine in the six languages', () => {
    for (const text of [
      'Marble statue of David',
      'Bronze bust',
      'Garden figurines',
      'Estatua de David',
      'Escultura de bronce',
      'Busto romano',
      'Skulpturen aus Holz',
      'Büste von Goethe',
      'Statuen',
      'Buste en plâtre',
      'Statua di Venere',
      'Scultura in marmo',
      'Estátua de bronze',
    ])
      expect(isSculptureText(text), text).toBe(true);
  });

  it('reads the name and the note together and ignores missing text', () => {
    expect(isSculptureText('Piece 1', null, 'a small bronze statue')).toBe(true);
    expect(isSculptureText(null, undefined, '')).toBe(false);
  });

  it('leaves products alone, including words that only contain one', () => {
    for (const text of [
      'Oak armchair',
      'Robust steel shelf',
      'Bustle skirt stand',
      'Ashtray',
      'Coffee table',
    ])
      expect(isSculptureText(text), text).toBe(false);
  });
});

describe('defaultBuildQuality', () => {
  it('opens a statue on Medium and anything else on Low', () => {
    expect(defaultBuildQuality('Bronze statue', null)).toBe('medium');
    expect(defaultBuildQuality('Oak armchair', 'warm light')).toBe('low');
    expect(defaultBuildQuality(null, null)).toBe('low');
  });
});
