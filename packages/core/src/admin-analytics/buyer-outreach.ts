// Who to write to first: someone who said a model was bad, then someone who paid and has nothing.
export const OUTREACH_SEGMENTS = ['unhappy', 'noModel', 'noSignal', 'happy'] as const;
export type OutreachSegment = (typeof OUTREACH_SEGMENTS)[number];
// A rating at or below this is a complaint. Failures and redraws are not: a failed job refunds
// itself and a redraw can end in a model the owner likes.
const UNHAPPY_RATING = 3;
const PIECE_LENGTH = 60;

/** Which email fits a paying customer, from their worst model rating and the models they built. */
export function outreachSegment(worstRating: number | null, models: number): OutreachSegment {
  if (worstRating !== null && worstRating <= UNHAPPY_RATING) return 'unhappy';
  if (models === 0) return 'noModel';
  return worstRating === null ? 'noSignal' : 'happy';
}

// The language to write in when the buyer never picked one in the app, by signup country.
const COUNTRY_LOCALE: Record<string, string> = {
  ...Object.fromEntries(
    'ES MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY PR GQ'
      .split(' ')
      .map((code) => [code, 'es']),
  ),
  ...Object.fromEntries('DE AT CH LI'.split(' ').map((code) => [code, 'de'])),
  ...Object.fromEntries('FR BE LU MC'.split(' ').map((code) => [code, 'fr'])),
  ...Object.fromEntries('IT SM VA'.split(' ').map((code) => [code, 'it'])),
  ...Object.fromEntries('PT BR AO MZ'.split(' ').map((code) => [code, 'pt'])),
};

/** The buyer's own app language, else their country's, else English. */
export function outreachLocale(
  locale: string | null,
  country: string | null,
  locales: readonly string[],
): string {
  const own = locale?.slice(0, 2).toLowerCase();
  if (own && locales.includes(own)) return own;
  const byCountry = country ? COUNTRY_LOCALE[country.toUpperCase()] : undefined;
  return byCountry && locales.includes(byCountry) ? byCountry : 'en';
}

/** The first name to greet with, or nothing when the account name is an address or a handle. */
export function greetingName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? '';
  if (!first || /[@\d_]/.test(first) || first.length < 2) return '';
  return first.charAt(0).toLocaleUpperCase() + first.slice(1);
}

/** A short name for the piece: the prompt, or the file name without camera numbering. */
export function pieceName(render: { prompt: string | null; name: string | null }): string | null {
  const raw =
    render.prompt?.trim() ||
    render.name
      ?.trim()
      .replace(/\.[a-z0-9]{2,5}$/i, '')
      .replace(/[_-]+/g, ' ')
      .trim();
  if (!raw) return null;
  // Camera and screenshot names say nothing about the piece.
  if (/^(img|dsc|dscn|pxl|photo|image|foto)?[\s\d.:-]*$/i.test(raw)) return null;
  if (/^(whatsapp image|screenshot|captura de pantalla)\b/i.test(raw)) return null;
  if (raw.length <= PIECE_LENGTH) return raw;
  const cut = raw.slice(0, PIECE_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 20 ? cut.lastIndexOf(' ') : PIECE_LENGTH)}…`;
}
