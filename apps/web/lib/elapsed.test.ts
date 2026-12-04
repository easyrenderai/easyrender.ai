import { describe, expect, it } from 'vitest';
import { formatElapsed } from './elapsed';

describe('formatElapsed', () => {
  it('reads minutes and seconds under an hour', () => {
    expect(formatElapsed(0)).toBe('0:00');
    expect(formatElapsed(9_400)).toBe('0:09');
    expect(formatElapsed(72_000)).toBe('1:12');
  });

  it('adds hours past an hour', () => {
    expect(formatElapsed(3_723_000)).toBe('1:02:03');
  });

  it('never shows a negative time when the browser clock is behind', () => {
    expect(formatElapsed(-5_000)).toBe('0:00');
  });
});
