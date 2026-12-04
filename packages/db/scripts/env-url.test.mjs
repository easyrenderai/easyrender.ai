import { describe, expect, it } from 'vitest';
import { parseDatabaseUrl } from './env-url.mjs';

const URL_VALUE = 'postgres://user:pa#ss@host.test:5432/app?sslmode=require';

describe('parseDatabaseUrl', () => {
  it.each([
    ['a plain assignment', `DATABASE_URL=${URL_VALUE}`],
    ['an export prefix', `export DATABASE_URL=${URL_VALUE}`],
    ['spaces around the equals sign', `DATABASE_URL = ${URL_VALUE}`],
    ['double quotes', `DATABASE_URL="${URL_VALUE}"`],
    ['single quotes', `DATABASE_URL='${URL_VALUE}'`],
    ['a comment after a quoted value', `DATABASE_URL="${URL_VALUE}" # production`],
    ['CRLF line endings', `# env\r\nDATABASE_URL=${URL_VALUE}\r\n`],
  ])('reads the URL with %s', (_name, text) => {
    expect(parseDatabaseUrl(text)).toBe(URL_VALUE);
  });

  it('drops a trailing comment on an unquoted value', () => {
    expect(parseDatabaseUrl('DATABASE_URL=postgres://host.test/app # local')).toBe(
      'postgres://host.test/app',
    );
  });

  it('ignores commented lines and similarly named keys, and the last assignment wins', () => {
    const text = [
      '# DATABASE_URL=postgres://commented.test/app',
      'DATABASE_URL_UNPOOLED=postgres://other.test/app',
      'DATABASE_URL=postgres://first.test/app',
      'DATABASE_URL=postgres://second.test/app',
    ].join('\n');
    expect(parseDatabaseUrl(text)).toBe('postgres://second.test/app');
  });

  it('returns an empty string when the file does not set it', () => {
    expect(parseDatabaseUrl('OTHER=1\n')).toBe('');
  });
});
