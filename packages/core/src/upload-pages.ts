/**
 * The pages that hold the photo uploader. An upload event carries the page as its `source`, and the
 * drop-off report compares the pages by it. Browser safe.
 */
export const UPLOAD_SOURCES = ['home', 'try', 'image_to_3d'] as const;
export type UploadSource = (typeof UPLOAD_SOURCES)[number];

/** The home in each language. The web route registry has the same list, tested there. */
export const HOME_PATHS: readonly string[] = ['/', '/es', '/de', '/fr', '/it', '/pt'];

/** The public image-to-3D page in each language. The web route registry has the same list, tested there. */
export const IMAGE_TO_3D_PATHS: readonly string[] = [
  '/image-to-3d',
  '/es/imagen-a-3d',
  '/de/bild-zu-3d-modell',
  '/fr/image-en-3d',
  '/it/da-immagine-a-3d',
  '/pt/imagem-para-3d',
];

/** Where each uploader is, by the `source` its events carry. */
export const UPLOADER_PATHS: Readonly<Record<UploadSource, readonly string[]>> = {
  home: HOME_PATHS,
  try: ['/try'],
  image_to_3d: IMAGE_TO_3D_PATHS,
};

/**
 * The pages people open to upload a photo: opening one counts as having reached the uploader. The
 * home is left out on purpose. Most people land there, so counting a visit to it would make
 * "reached the uploader" the same as "landed". Its uploader counts when somebody uses it.
 */
export const UPLOAD_PAGE_PATHS: readonly string[] = [
  ...UPLOADER_PATHS.try,
  ...UPLOADER_PATHS.image_to_3d,
];
