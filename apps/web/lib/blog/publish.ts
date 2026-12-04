import { ROUTABLE_LOCALES } from '@/i18n/config';
import { listPosts } from '@/lib/blog/posts';
import { ROUTES } from '@/lib/seo/routes';

/** How far back the daily run looks for guides that went live: one day plus slack for a late run. */
const WINDOW_MS = 26 * 60 * 60 * 1000;

/**
 * What the daily publish run refreshes. A guide's page is built ahead of time as a 404 while its
 * date is in the future, and the hourly revalidation only replaces it after someone asks for it, so
 * the first crawler after the publication date could still get the 404. On its day the run marks
 * the new guides, every other guide of that language (their links to the new one stop being plain
 * text), the hub, the sitemaps and llms.txt as stale, then asks for the new pages so they are built.
 */
export function publishRefresh(now: Date = new Date()): { stale: string[]; warm: string[] } {
  const since = now.getTime() - WINDOW_MS;
  const stale = new Set<string>();
  const warm = new Set<string>();
  for (const locale of ROUTABLE_LOCALES) {
    const posts = listPosts(locale, now);
    const fresh = posts.filter((post) => Date.parse(post.date) > since);
    if (fresh.length === 0) continue;
    const hub = ROUTES.blog.paths[locale];
    for (const post of posts) stale.add(post.path);
    stale.add(hub);
    stale.add(`/sitemap-${locale}.xml`);
    warm.add(hub);
    warm.add(`/sitemap-${locale}.xml`);
    for (const post of fresh) warm.add(post.path);
  }
  if (stale.size > 0) {
    for (const path of ['/sitemap.xml', '/llms.txt', '/llms-full.txt']) {
      stale.add(path);
      warm.add(path);
    }
  }
  return { stale: [...stale], warm: [...warm] };
}
