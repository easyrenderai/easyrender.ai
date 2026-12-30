/** Longest text kept of an email someone sent us. */
export const MAX_RECEIVED_TEXT = 10_000;
// Read at most this much before cleaning it up, so a huge email costs nothing.
const MAX_INPUT = 200_000;

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
};
const decode = (text: string) =>
  text.replace(/&(?:#(\d{1,7})|#x([\da-f]{1,6})|([a-z]{2,4}));/gi, (match, dec, hex, name) => {
    if (name) return ENTITIES[name.toLowerCase()] ?? match;
    const code = dec ? Number(dec) : Number.parseInt(hex, 16);
    return code <= 0x10ffff ? String.fromCodePoint(code) : match;
  });

/**
 * The words of an HTML email, one pass over its tags. It is only ever shown as text, so this is
 * about reading well, not about making the HTML safe.
 */
function htmlToText(html: string): string {
  const [first, ...parts] = html.split('<');
  let text = first;
  let hiddenUntil: string | null = null;
  for (const part of parts) {
    if (!hiddenUntil) {
      if (part.startsWith('!--')) hiddenUntil = '-->';
      else {
        const hidden = /^(?:head|style|script|title)\b/i.exec(part)?.[0];
        if (hidden) hiddenUntil = `/${hidden.toLowerCase()}`;
      }
    }
    let end = part.indexOf('>');
    if (hiddenUntil === '-->') {
      end = part.indexOf('-->');
      if (end < 0) continue;
      end += 2;
    } else if (hiddenUntil && !part.toLowerCase().startsWith(hiddenUntil)) continue;
    else if (end < 0 || !/^[a-z/!?]/i.test(part)) {
      text += `<${part}`;
      continue;
    }
    hiddenUntil = null;
    if (/^(?:br|\/?(?:p|div|li|tr|h[1-6]|blockquote))\b/i.test(part)) text += '\u2028';
    text += part.slice(end + 1);
  }
  // A line break in the source is only a space; the tags above are the real ones.
  return decode(text)
    .split('\u2028')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

/** Drops the quoted original when it is the end of the email; a quote with text after it stays. */
function withoutTrailingQuote(text: string): string {
  const lines = text.split('\n');
  let end = lines.length;
  while (end > 0 && /^(?:>|\s*$)/.test(lines[end - 1])) end--;
  return end ? lines.slice(0, end).join('\n') : text;
}

/** Plain text of a received email, from its text part or else its HTML. Null when it has none. */
export function receivedText(text: unknown, html: unknown): string | null {
  const plain = typeof text === 'string' ? text.slice(0, MAX_INPUT) : '';
  const source =
    plain.trim() || typeof html !== 'string' ? plain : htmlToText(html.slice(0, MAX_INPUT));
  const clean = withoutTrailingQuote(source.replace(/\r\n?/g, '\n'))
    // Control characters: Postgres refuses a NUL.
    .replace(/[^\P{Cc}\n\t]/gu, '')
    .trim();
  return clean.slice(0, MAX_RECEIVED_TEXT).toWellFormed() || null;
}
