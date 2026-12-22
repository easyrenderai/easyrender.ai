// @ts-check
// Plain .mjs so `prisma generate` runs without resolving workspace tsconfig files.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'prisma/config';
import { parseDatabaseUrl } from './scripts/env-url.mjs';

const pkgDir = dirname(fileURLToPath(import.meta.url));
const rdsCaPath = resolve(pkgDir, 'certs/rds-eu-west-1-bundle.pem');

function withRdsCa(rawUrl) {
  if (!rawUrl) return '';
  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname.endsWith('.rds.amazonaws.com') && !parsed.searchParams.has('sslrootcert')) {
      parsed.searchParams.set('sslmode', 'verify-full');
      parsed.searchParams.set('sslrootcert', rdsCaPath);
      return parsed.toString();
    }
  } catch {
    // Keep invalid or template URLs unchanged so Prisma reports the real error.
  }
  return rawUrl;
}

// Prisma 7 does not load env files, so read DATABASE_URL from the app or repo env files here.
// Schema pushes prefer a direct (unpooled) connection when provided.
function databaseUrl() {
  if (process.env.DATABASE_URL_UNPOOLED) return withRdsCa(process.env.DATABASE_URL_UNPOOLED);
  if (process.env.DATABASE_URL) return withRdsCa(process.env.DATABASE_URL);
  const root = resolve(pkgDir, '../..');
  for (const file of ['apps/web/.env.local', '.env.local', '.env']) {
    const path = resolve(root, file);
    if (!existsSync(path)) continue;
    const url = parseDatabaseUrl(readFileSync(path, 'utf8'));
    if (url) return withRdsCa(url);
  }
  return '';
}

export default defineConfig({
  schema: './prisma/schema.prisma',
  datasource: { url: databaseUrl() },
});
