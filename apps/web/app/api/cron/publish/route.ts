import { revalidatePath } from 'next/cache';
import { publishRefresh } from '@/lib/blog/publish';
import { absoluteUrl } from '@/lib/seo/site';
import { handle } from '@/lib/http';

export const maxDuration = 60;

// Once a day, just after 00:00 UTC when scheduled guides go live: see lib/blog/publish.ts.
export const GET = (request: Request) =>
  handle(async () => {
    const secret = process.env.CRON_SECRET;
    if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`)
      return new Response(null, { status: 401 });
    const { stale, warm } = publishRefresh();
    for (const path of stale) revalidatePath(path);
    const statuses = await Promise.all(
      warm.map(async (path) => {
        try {
          const response = await fetch(absoluteUrl(path), { cache: 'no-store' });
          return { path, status: response.status };
        } catch {
          return { path, status: 0 };
        }
      }),
    );
    return Response.json({ stale: stale.length, warmed: statuses });
  });
