import { readFileSync } from 'node:fs';
import path from 'node:path';

// Google's <model-viewer>, the version this site uses, for the framed page in ../[id]. Read from the
// package at build time and served as a static file.
export const dynamic = 'force-static';

export const GET = () =>
  new Response(
    readFileSync(
      path.join(
        /*turbopackIgnore: true*/ process.cwd(),
        'node_modules/@google/model-viewer/dist/model-viewer.min.js',
      ),
    ),
    {
      headers: {
        'content-type': 'text/javascript; charset=utf-8',
        'cache-control': 'public, max-age=86400, stale-while-revalidate=604800',
      },
    },
  );
