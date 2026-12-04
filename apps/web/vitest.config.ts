import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Unit tests for the pure parts: the route registry, the sitemaps and the content loader. No
// Next.js runtime, no database, no network.
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  // Content/sitemap suites parse the six-language corpus. Bound parallel disk/CPU work when
  // preflight also runs the core and harness suites. The first test in a file pays for importing
  // that corpus, which passes 5 s on a loaded CI runner and failed CI and Release with timeouts
  // (never an assertion), so the timeout is 20 s.
  test: {
    environment: 'node',
    include: ['lib/**/*.test.ts', 'app/**/*.test.ts'],
    maxWorkers: 2,
    testTimeout: 20_000,
  },
});
