import { expect, it } from 'vitest';
import { libraryKey } from './library-key';

const render = { id: 'r1', name: 'Oak table', status: 'ready' };

it('stays the same while the list is the same, so the Library keeps its state', () => {
  expect(libraryKey(undefined, [render])).toBe(libraryKey(undefined, [{ ...render }]));
});

it('changes when a render is renamed, built or deleted, so the Library reads the list again', () => {
  const key = libraryKey(undefined, [render, { ...render, id: 'r2' }]);
  expect(
    libraryKey(undefined, [
      { ...render, name: 'Walnut table' },
      { ...render, id: 'r2' },
    ]),
  ).not.toBe(key);
  expect(
    libraryKey(undefined, [
      { ...render, status: 'rendering' },
      { ...render, id: 'r2' },
    ]),
  ).not.toBe(key);
  expect(libraryKey(undefined, [render])).not.toBe(key);
});

it('starts over for a new filter', () => {
  expect(libraryKey('failed', [render])).not.toBe(libraryKey(undefined, [render]));
});
