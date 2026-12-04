// Reads DATABASE_URL out of the text of an env file, the way dotenv does: an optional `export`
// prefix, single or double quotes, and trailing comments are understood. Returns '' when the
// file does not set it. The value is returned to the caller and never logged here.
export function parseDatabaseUrl(text) {
  let url = '';
  for (const line of text.split(/\r?\n/)) {
    const match = /^\s*(?:export\s+)?DATABASE_URL\s*=\s*(.*)$/.exec(line);
    if (!match) continue;
    const raw = match[1].trim();
    const quote = raw[0] === '"' || raw[0] === "'" ? raw[0] : null;
    if (quote) {
      const end = raw.indexOf(quote, 1);
      url = end === -1 ? raw.slice(1) : raw.slice(1, end);
    } else {
      url = raw.replace(/\s+#.*$/, '').trim();
    }
  }
  return url;
}
