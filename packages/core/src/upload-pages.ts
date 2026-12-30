/**
 * The two pages that hold the photo uploader. An upload event carries the page as its `source`, and
 * the drop-off report counts a visit to either one as having reached the uploader. Browser safe.
 */
export const UPLOAD_SOURCES = ['try', 'image_to_3d'] as const;
export type UploadSource = (typeof UPLOAD_SOURCES)[number];

/** The public image-to-3D page in each language. The web route registry has the same list, tested there. */
export const IMAGE_TO_3D_PATHS: readonly string[] = [
  '/image-to-3d',
  '/es/imagen-a-3d',
  '/de/bild-zu-3d-modell',
  '/fr/image-en-3d',
  '/it/da-immagine-a-3d',
  '/pt/imagem-para-3d',
];

export const UPLOAD_PAGE_PATHS: readonly string[] = ['/try', ...IMAGE_TO_3D_PATHS];
