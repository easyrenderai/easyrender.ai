import { afterEach, expect, it, vi } from 'vitest';
import { creditShortfall, savedSelection, saveSelection } from './shopify-credits';

afterEach(() => vi.unstubAllGlobals());

const packs = [{ credits: 500 }, { credits: 100 }, { credits: 2000 }];
const quote = (input: { selected?: number; waiting?: number; balance?: number }) =>
  creditShortfall({ selected: 0, waiting: 0, balance: 0, creditsPerModel: 50, packs, ...input });

it('names the smallest pack that covers what is missing', () => {
  expect(quote({ selected: 2 })).toEqual({ missing: 100, pack: packs[1] });
  expect(quote({ selected: 3 })).toEqual({ missing: 150, pack: packs[0] });
  expect(quote({ selected: 3, balance: 60 })).toEqual({ missing: 90, pack: packs[1] });
  // No pack covers it alone: the largest one gets closest.
  expect(quote({ selected: 100 })).toEqual({ missing: 5000, pack: packs[2] });
});

it('asks for nothing when the balance covers it', () => {
  expect(quote({ selected: 2, balance: 100 })).toEqual({ missing: 0, pack: null });
  expect(quote({})).toEqual({ missing: 0, pack: null });
});

it('counts products already sent, which are paid from the same balance', () => {
  expect(quote({ selected: 1, waiting: 2, balance: 100 })).toEqual({ missing: 50, pack: packs[1] });
  // Sent with no credits at all: they wait until a pack is bought, so the pack is still named.
  expect(quote({ waiting: 1 })).toEqual({ missing: 50, pack: packs[1] });
});

it('keeps the ticked products while the merchant pays on another page', () => {
  const stored = new Map<string, string>();
  vi.stubGlobal('window', {
    sessionStorage: {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => stored.set(key, value),
      removeItem: (key: string) => stored.delete(key),
    },
  });
  saveSelection(['1', '2']);
  expect([...savedSelection()]).toEqual(['1', '2']);
  saveSelection([]);
  expect(savedSelection().size).toBe(0);
});

it('works without storage, which a browser can block inside a frame', () => {
  vi.stubGlobal('window', {
    get sessionStorage() {
      throw new Error('SecurityError');
    },
  });
  expect(() => saveSelection(['1'])).not.toThrow();
  expect(savedSelection().size).toBe(0);
});
