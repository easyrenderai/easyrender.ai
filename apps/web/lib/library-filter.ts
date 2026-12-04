const LIBRARY_FILTERS = ['all', 'needs', 'working', 'done', 'failed'] as const;
export type LibraryFilter = (typeof LIBRARY_FILTERS)[number];

export const isLibraryFilter = (value: string | undefined): value is LibraryFilter =>
  (LIBRARY_FILTERS as readonly string[]).includes(value ?? '');
