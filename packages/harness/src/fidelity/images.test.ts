import { describe, expect, it } from 'vitest';
import { statistics } from './images';

// What `statistics` returned when it used reduce: the loops must give the very same numbers, since
// the material pass compares them with fixed thresholds.
function reference(values: number[]) {
  const mean = values.reduce((a, b) => a + b, 0) / Math.max(1, values.length);
  const std = Math.sqrt(
    values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / Math.max(1, values.length),
  );
  return {
    mean,
    std,
    min: values.length ? values.reduce((a, b) => Math.min(a, b), Infinity) : 0,
    max: values.length ? values.reduce((a, b) => Math.max(a, b), -Infinity) : 0,
  };
}

describe('statistics', () => {
  it('matches the reduce version on many values', () => {
    let seed = 7;
    const values = Array.from({ length: 50_000 }, () => {
      seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
      return seed / 4294967295;
    });
    expect(statistics(values)).toEqual(reference(values));
  });

  it('answers zeros for no values', () => {
    expect(statistics([])).toEqual({ mean: 0, std: 0, min: 0, max: 0 });
  });
});
