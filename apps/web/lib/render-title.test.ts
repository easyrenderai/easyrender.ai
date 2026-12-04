import { expect, it } from 'vitest';
import { renderTitle } from './render-title';

const LONG =
  'Rectangular dining table, 220 x 100 x 75 cm. Solid travertine top, a thick slab, on two roughly hewn travertine blocks.';

it('uses the name as it is', () => {
  expect(renderTitle({ name: '  Lounge chair ', prompt: LONG })).toBe('Lounge chair');
});

it('takes the first clause of a long prompt', () => {
  expect(renderTitle({ name: null, prompt: LONG })).toBe('Rectangular dining table');
});

it('caps a long clause at a few words', () => {
  expect(
    renderTitle({ name: null, prompt: 'a very long single sentence without any comma at all' }),
  ).toBe('a very long single sentence without');
});

it('keeps a short prompt whole and reports nothing when there is none', () => {
  expect(renderTitle({ name: '', prompt: 'Oak stool' })).toBe('Oak stool');
  expect(renderTitle({ name: null, prompt: '  ' })).toBe('');
  expect(renderTitle({ name: null, prompt: null })).toBe('');
});
