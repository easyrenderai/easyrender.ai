/**
 * Asks the browser not to translate the page. The app is already in the visitor's language (6 are
 * built), and Chrome's translation wraps every text node in <font> elements, which makes React
 * throw NotFoundError from insertBefore and removeChild the next time that text changes (the
 * render page's credit counters, the sign-up form). React 19 moves a rendered <meta> into <head>.
 */
export function NoBrowserTranslate() {
  return <meta name="google" content="notranslate" />;
}
