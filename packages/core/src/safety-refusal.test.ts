import { describe, expect, it } from 'vitest';
import { isSafetyRefusal } from './safety-refusal';

describe('isSafetyRefusal', () => {
  it.each([
    'The input or output was flagged as sensitive. Please try again. (E005)',
    'Image generation blocked by safety filters',
    'finishReason: IMAGE_SAFETY',
    'Prediction failed: PROHIBITED_CONTENT',
    new Error('Replicate: sensitive content detected'),
  ])('recognises a provider refusal (%s)', (error) => {
    expect(isSafetyRefusal(error)).toBe(true);
  });

  it.each([
    'CUDA out of memory',
    'sheet rejected (sheet_repeated_views): same angle twice',
    'angle sheet timed out',
    'Replicate POST: 500 - boom',
    new Error('never started'),
  ])('leaves operational failures alone (%s)', (error) => {
    expect(isSafetyRefusal(error)).toBe(false);
  });
});
