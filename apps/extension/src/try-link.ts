// Where a click in the extension lands: the web app's /try page, with the picked photo's address
// when the site can fetch it. The page shows the photo and starts the free preview only when the
// shopper clicks, so the extension itself never sends anything anywhere.

export const SITE_URL = 'https://easyrender.ai';

// The same limits as /try (apps/web/lib/shared-image.ts) and the server's fetch: a public HTTPS
// address on the default port, without credentials, at most 2048 characters. Anything else (a
// data: or blob: image, plain http) opens /try without a photo, to upload by hand.
const MAX_URL_LENGTH = 2048;

export function fetchableImage(srcUrl: string | undefined): string | null {
  if (!srcUrl || srcUrl.length > MAX_URL_LENGTH) return null;
  let url: URL;
  try {
    url = new URL(srcUrl);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.username || url.password || (url.port && url.port !== '443'))
    return null;
  return url.href;
}

// The site's languages (apps/web/i18n/config.ts). /try opens in the browser's language when it is
// one of them, and in the visitor's saved choice or English otherwise.
const LANGUAGES = ['en', 'es', 'de', 'fr', 'it', 'pt'];

export function siteLanguage(uiLanguage: string | undefined): string | null {
  const language = uiLanguage?.toLowerCase().split(/[-_]/)[0] ?? '';
  return LANGUAGES.includes(language) ? language : null;
}

export function tryLink(srcUrl?: string, site: string = SITE_URL, uiLanguage?: string): string {
  const link = new URL('/try', site);
  const image = fetchableImage(srcUrl);
  if (image) link.searchParams.set('image', image);
  const language = siteLanguage(uiLanguage);
  if (language) link.searchParams.set('locale', language);
  link.searchParams.set('utm_source', 'chrome_extension');
  link.searchParams.set('utm_medium', 'extension');
  link.searchParams.set('utm_campaign', image ? 'image_menu' : 'toolbar');
  return link.href;
}
