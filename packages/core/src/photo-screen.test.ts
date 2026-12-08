import { describe, expect, it } from 'vitest';
import { parseScreenVerdict } from './photo-screen';

describe('parseScreenVerdict', () => {
  it('reads the verdict from a JSON answer, even with text around it', () => {
    expect(parseScreenVerdict('{"explicit": true}')).toBe(true);
    expect(parseScreenVerdict('Sure: {"explicit": false}')).toBe(false);
  });

  it('gives no verdict for anything else, so the photo is let through', () => {
    expect(parseScreenVerdict('I cannot help with that.')).toBeNull();
    expect(parseScreenVerdict('{"explicit": "yes"}')).toBe(false);
    expect(parseScreenVerdict('{"other": 1}')).toBeNull();
    expect(parseScreenVerdict('{not json}')).toBeNull();
  });
});
