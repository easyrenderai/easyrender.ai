// A statue, bust or figurine builds best at Medium (the sculpture bake-off, docs/benchmarks): Low
// draws a lumpy draft and High is for hero pieces. The picker opens on Medium for these, so the
// owner still chooses Low or High. The photo is not read here: the name and the note decide, in
// the six languages the site speaks, and a miss only leaves the usual default.
import type { BuildQuality } from './pricing';

const SCULPTURE_WORDS = [
  'statue',
  'statuette',
  'sculpture',
  'bust',
  'figurine',
  'estatua',
  'estatuilla',
  'escultura',
  'busto',
  'figurita',
  'skulptur',
  'büste',
  'buste',
  'statua',
  'statuetta',
  'scultura',
  'sculture',
  'estátua',
  'estatueta',
];

// Whole words with an optional plural, like the material profiles, so "bust" never matches "robust".
const SCULPTURE_PATTERN = new RegExp(
  `(^|[^\\p{L}])(${SCULPTURE_WORDS.join('|')})(e?s|n|en|i)?($|[^\\p{L}])`,
  'u',
);

export function isSculptureText(...texts: (string | null | undefined)[]): boolean {
  const haystack = texts.filter(Boolean).join(' ').toLowerCase();
  return haystack.length > 0 && SCULPTURE_PATTERN.test(haystack);
}

/** The quality the build picker opens on: Medium for a statue, Standard (Low) for everything else. */
export function defaultBuildQuality(
  ...texts: (string | null | undefined)[]
): Extract<BuildQuality, 'low' | 'medium'> {
  return isSculptureText(...texts) ? 'medium' : 'low';
}
