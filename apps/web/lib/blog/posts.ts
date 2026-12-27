import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { CREDIT_USD, PAYG, PRO_PLAN, RENDER_CREDITS } from '@easyrender/harness';
import { LOCALES, type Locale, ROUTABLE_LOCALES } from '@/i18n/config';
import { ROUTES } from '@/lib/seo/routes';
import { isFaqHeading } from './faq';
import { parseContentDate, parseFrontMatter } from './frontmatter';

// Posts are content files: content/blog/{locale}/{slug}.md, one file per language per post.
//
//   ---
//   group: glb-vs-usdz          ties the six translations together for hreflang
//   title: GLB or USDZ?
//   description: One sentence for the search result and the card.
//   date: 2026-11-23            publishes at 00:00 UTC that day (Jorge, 11-nov-2026); a future date stays invisible
//   updated: 2026-11-30         optional, the date of the last real change
//   keyword: glb to usdz        optional, the target query, for the record
//   author: easyrender team     optional, defaults to the team; week 1 guides name Jorge Rodríguez (person, 11-nov-2026)
//   authorType: organization    optional, `person` only for a real, agreed author
//   authorUrl: /about           optional
//   cta: One sentence above the closing button.   optional
//   ---
//
// Prices are never typed into a post: write {{renderCredits}}, {{renderPrice}}, {{creditPrice}},
// {{paygMinCredits}}, {{paygMinPrice}}, {{proPrice}} or {{proCredits}} and the loader fills them
// in from @easyrender/harness, so a price change reaches every guide on the next deploy.
//
// An HTML comment (`<!-- IMAGE PENDING: ... -->`) is a note for the editor. It is stripped before
// the post is rendered, listed in llms-full.txt or turned into structured data.
//
// `date` is what makes one-post-a-day work: a week of posts can be committed at once and each
// one appears on its day, in the index, in the sitemap and at its own URL, with no deploy. The
// pages are server rendered, so the gate is applied per request.

export type BlogAuthor = {
  name: string;
  type: 'Person' | 'Organization';
  /** Absolute or site-relative. */
  url?: string;
};

export type FaqItem = { question: string; answer: string };

/** What a guide helps with. "Keep reading" reads it. */
export const TOPICS = ['photography', 'making', 'formats', 'stores', 'automation'] as const;
type Topic = (typeof TOPICS)[number];
const isTopic = (value: unknown): value is Topic => TOPICS.includes(value as Topic);

export type BlogPost = {
  locale: Locale;
  slug: string;
  group: string;
  /** Missing only in a malformed file; `guide-limits.test.ts` requires it on every guide. */
  topic?: Topic;
  title: string;
  description: string;
  /** Publication instant, ISO 8601. */
  date: string;
  /** Last real change, ISO 8601. Can be earlier than `date` for a post written ahead. */
  updated?: string;
  keyword?: string;
  author: BlogAuthor;
  /** The closing call to action sentence, shown above the button. */
  cta?: string;
  body: string;
  /** The questions under the FAQ heading, as plain text, for the FAQPage. */
  faq: FaqItem[];
  /** Site-relative URL. */
  path: string;
};

/** A file that names no author still defaults to the team, as an Organization. Week 1 guides name Jorge Rodríguez as a Person (11-nov-2026). */
export const DEFAULT_AUTHOR: BlogAuthor = { name: 'Easy Render team', type: 'Organization' };

/** dateModified and lastmod: never earlier than the publication date. */
export const modifiedDate = (post: Pick<BlogPost, 'date' | 'updated'>): string =>
  post.updated && post.updated > post.date ? post.updated : post.date;

// Whole dollars without cents ($49, $5), anything else to the cent ($0.80, $0.01).
const usd = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    ...(Number.isInteger(value) ? { maximumFractionDigits: 0 } : {}),
  }).format(value);

const PRICE_TOKENS: Record<string, string> = {
  renderCredits: String(RENDER_CREDITS),
  renderPrice: usd(RENDER_CREDITS * CREDIT_USD),
  creditPrice: usd(CREDIT_USD),
  paygMinCredits: PAYG.min.toLocaleString('en-US'),
  paygMinPrice: usd(PAYG.min * CREDIT_USD),
  proPrice: usd(PRO_PLAN.priceCents / 100),
  proCredits: PRO_PLAN.monthlyCredits.toLocaleString('en-US'),
};

/** Fills the price tokens from the harness. An unknown token is left as typed, so review sees it. */
export const fillPrices = (text: string): string =>
  text.replace(/\{\{(\w+)\}\}/g, (match, name: string) => PRICE_TOKENS[name] ?? match);

/** Removes every match, and again until none is left: a removal can join two halves into a new one. */
export const removeAll = (text: string, pattern: RegExp): string => {
  let previous: string;
  let result = text;
  do {
    previous = result;
    result = result.replace(pattern, '');
  } while (result !== previous);
  return result;
};

export const stripComments = (text: string): string =>
  removeAll(text, /<!--[\s\S]*?-->/g)
    .replace(/\n{3,}/g, '\n\n')
    .trim();

/** A body without its fenced code: nobody reads a snippet word by word. */
export const withoutCode = (body: string): string =>
  body.replace(/^```\S+[^\n]*\n[\s\S]*?\n```$/gm, '');

/** Markdown inline syntax reduced to its words. */
export const plainText = (markdown: string): string =>
  markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

// An adult reads running prose at roughly 200-250 words a minute; 230 is the usual middle value.
const WORDS_PER_MINUTE = 230;

/**
 * Minutes to read a post body, rounded up, never under one. Computed from the words themselves
 * (no code, figures, captions or table pipes counted), so it is never typed into a post by hand.
 */
export function readingMinutes(body: string): number {
  const prose = withoutCode(body)
    .split('\n')
    .filter((line) => !/^\s*!\[/.test(line))
    .join(' ');
  // Markers such as `|`, `##` or `-` hold no letter, so they are not counted as words.
  const words = plainText(prose)
    .split(' ')
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/** The `### question` and its answer paragraphs under the FAQ heading of a post body. */
export function faqFromBody(body: string): FaqItem[] {
  const items: FaqItem[] = [];
  let isInFaq = false;
  let current: { question: string; lines: string[] } | null = null;
  const flush = () => {
    if (current) {
      const answer = plainText(current.lines.join(' '));
      if (answer) items.push({ question: plainText(current.question), answer });
    }
    current = null;
  };
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    const h2 = /^##\s+(.*)$/.exec(line);
    if (h2) {
      flush();
      isInFaq = isFaqHeading(h2[1] as string);
      continue;
    }
    if (!isInFaq) continue;
    const h3 = /^###\s+(.*)$/.exec(line);
    if (h3) {
      flush();
      current = { question: h3[1] as string, lines: [] };
      continue;
    }
    if (current && line) current.lines.push(line);
  }
  flush();
  return items;
}

const AUTHOR_TYPES: Record<string, BlogAuthor['type']> = {
  organization: 'Organization',
  person: 'Person',
};

const CONTENT_ROOT = join(process.cwd(), 'content', 'blog');

/** Where a post lives, given its locale and slug. */
export const postPath = (locale: Locale, slug: string): string =>
  `${ROUTES.blog.paths[locale]}/${encodeURIComponent(slug)}`;

/**
 * Turns one content file into a post. Returns the reason instead of throwing so that a single
 * malformed file cannot take the whole blog down; readPosts logs it and moves on.
 */
export function parsePost(
  locale: Locale,
  slug: string,
  source: string,
): { post: BlogPost } | { error: string } {
  const { data, body } = parseFrontMatter(source);
  for (const field of ['group', 'title', 'description', 'date'] as const) {
    if (!data[field]) return { error: `missing ${field}` };
  }
  const date = parseContentDate(data.date as string);
  if (!date) return { error: `invalid date "${data.date}"` };
  const updated = data.updated ? parseContentDate(data.updated) : null;
  if (data.updated && !updated) return { error: `invalid updated "${data.updated}"` };
  const text = fillPrices(stripComments(body));
  if (!text) return { error: 'empty body' };
  const authorType = AUTHOR_TYPES[(data.authorType ?? 'organization').toLowerCase()];
  if (!authorType) return { error: `invalid authorType "${data.authorType}"` };
  const author: BlogAuthor = data.author
    ? {
        name: data.author,
        type: authorType,
        ...(data.authorUrl
          ? { url: data.authorUrl }
          : data.author === 'Jorge Rodríguez' && authorType === 'Person'
            ? { url: ROUTES.author.paths[locale] }
            : {}),
      }
    : DEFAULT_AUTHOR;

  return {
    post: {
      locale,
      slug,
      group: data.group as string,
      ...(isTopic(data.topic) ? { topic: data.topic } : {}),
      title: fillPrices(data.title as string),
      description: fillPrices(data.description as string),
      date,
      ...(updated ? { updated } : {}),
      ...(data.keyword ? { keyword: data.keyword } : {}),
      author,
      ...(data.cta ? { cta: fillPrices(data.cta) } : {}),
      body: text,
      faq: faqFromBody(text),
      path: postPath(locale, slug),
    },
  };
}

// Content only changes on deploy, and the publication gate is applied per request, so the parsed
// files are cached per folder. In production (and in tests) the cache is trusted as is. Under
// `next dev` the files are being edited, so each read checks the folder's file names, sizes and
// modification times and parses again only when one of them changed: an edit shows on the next
// request, and a page that reads the posts many times (the sitemap) does not parse them each time.
const cache = new Map<string, { signature: string; posts: BlogPost[] }>();
const isDevelopment = () => process.env.NODE_ENV === 'development';

function folderSignature(folder: string, files: readonly string[]): string {
  return files
    .map((file) => {
      try {
        const stat = statSync(join(folder, file));
        return `${file}:${stat.size}:${stat.mtimeMs}`;
      } catch {
        return `${file}:gone`;
      }
    })
    .join('|');
}

function listMarkdown(folder: string): string[] {
  try {
    return readdirSync(folder)
      .filter((file) => file.endsWith('.md'))
      .sort();
  } catch {
    return [];
  }
}

function parseFolder(locale: Locale, root: string, files: readonly string[]): BlogPost[] {
  const posts: BlogPost[] = [];
  for (const file of files) {
    const slug = file.slice(0, -3);
    const result = parsePost(locale, slug, readFileSync(join(root, locale, file), 'utf8'));
    if ('error' in result) {
      console.warn(`blog: skipping ${locale}/${file}: ${result.error}`);
      continue;
    }
    posts.push(result.post);
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

/** Every post written for a locale, published or not, newest first. */
export function readPosts(locale: Locale, root: string = CONTENT_ROOT): BlogPost[] {
  const folder = join(root, locale);
  const cached = cache.get(folder);
  if (cached && !isDevelopment()) return cached.posts;
  const files = listMarkdown(folder);
  const signature = isDevelopment() ? folderSignature(folder, files) : '';
  if (cached && cached.signature === signature) return cached.posts;
  const posts = parseFolder(locale, root, files);
  cache.set(folder, { signature, posts });
  return posts;
}

const isRoutable = (locale: Locale) => (ROUTABLE_LOCALES as readonly Locale[]).includes(locale);

// A post is live only where the guides section itself is published: a routable locale (its home
// is open) does not open its blog. Without this gate a German post merged before /de/ratgeber is
// published would be listed in sitemap-de.xml and in hreflang while its URL answers 404.
export const isPublishedPost = (post: BlogPost, now: Date): boolean =>
  isRoutable(post.locale) &&
  isPublishedIndex(post.locale) &&
  Date.parse(post.date) <= now.getTime();

/** The posts a locale shows today, newest first. */
export function listPosts(locale: Locale, now: Date = new Date()): BlogPost[] {
  return readPosts(locale).filter((post) => isPublishedPost(post, now));
}

/**
 * For links inside a guide: a link to another guide of the same hub is live only once that guide
 * is published. Every other site link is left alone.
 */
export function isLiveBlogLink(locale: Locale, now: Date = new Date()): (href: string) => boolean {
  const hub = `${ROUTES.blog.paths[locale]}/`;
  const live = new Set(listPosts(locale, now).map((post) => post.path));
  return (href) => {
    const path = href.split('#')[0] as string;
    return !path.startsWith(hub) || live.has(path);
  };
}

/** One published post, or null: a future-dated or unknown slug is a 404. */
export function getPost(locale: Locale, slug: string, now: Date = new Date()): BlogPost | null {
  return listPosts(locale, now).find((post) => post.slug === slug) ?? null;
}

/**
 * Other guides of the same language to read next, never the post itself: the guides on the same
 * topic first, and among those the ones the text does not link yet, so the list adds links instead
 * of repeating them. Each guide starts from the one published just before it and goes round, so
 * the links spread over the older guides and do not all land on the newest.
 */
export function relatedPosts(post: BlogPost, limit = 3, now: Date = new Date()): BlogPost[] {
  const posts = listPosts(post.locale, now);
  const position = posts.findIndex((other) => other.slug === post.slug);
  const rank = (other: BlogPost) =>
    (post.topic && other.topic === post.topic ? 0 : 2) +
    (post.body.includes(`](${other.path})`) ? 1 : 0);
  return [...posts.slice(position + 1), ...posts.slice(0, Math.max(position, 0))]
    .map((other, index) => ({ other, index }))
    .sort((a, b) => rank(a.other) - rank(b.other) || a.index - b.index)
    .slice(0, limit)
    .map(({ other }) => other);
}

/**
 * The published guides of one language with the given groups, in the order given: for the product
 * pages, which each name the guides that answer their buyer's next question.
 */
export function postsByGroups(
  locale: Locale,
  groups: readonly string[],
  now: Date = new Date(),
): BlogPost[] {
  const posts = listPosts(locale, now);
  return groups.flatMap((group) => posts.find((post) => post.group === group) ?? []);
}

// A hub with one or two guides is a thin page, so it stays out of the index until it has
// something to be an index of (arch doc, section 1: "index con >= 3 guias").
export const MIN_INDEXABLE_POSTS = 3;

export const isBlogIndexIndexable = (locale: Locale, now: Date = new Date()): boolean =>
  listPosts(locale, now).length >= MIN_INDEXABLE_POSTS;

type LiveIndex = {
  at: number;
  sources: readonly BlogPost[][];
  byGroup: Map<string, Partial<Record<Locale, string>>>;
};
let liveIndex: LiveIndex | null = null;

/**
 * Group to live path per language, built once per `now` (and per content read) instead of once
 * per post: the sitemap asks for every post's alternates, which was a full listPosts pass in six
 * languages for each of them. The newest published post of a group wins, as listPosts orders.
 */
function livePathsByGroup(now: Date): Map<string, Partial<Record<Locale, string>>> {
  const sources = LOCALES.map((locale) => readPosts(locale));
  if (
    liveIndex?.at === now.getTime() &&
    sources.every((posts, index) => posts === liveIndex?.sources[index])
  ) {
    return liveIndex.byGroup;
  }
  const byGroup = new Map<string, Partial<Record<Locale, string>>>();
  LOCALES.forEach((locale, index) => {
    for (const post of sources[index] as BlogPost[]) {
      if (!isPublishedPost(post, now)) continue;
      const paths = byGroup.get(post.group) ?? {};
      if (paths[locale]) continue;
      paths[locale] = post.path;
      byGroup.set(post.group, paths);
    }
  });
  liveIndex = { at: now.getTime(), sources, byGroup };
  return byGroup;
}

/**
 * The live URL of a post in each language, so its hreflang block only lists translations that
 * are actually published today.
 */
export function postLivePaths(
  group: string,
  now: Date = new Date(),
): Partial<Record<Locale, string>> {
  return { ...livePathsByGroup(now).get(group) };
}

/**
 * The guides hubs that are in the index today, keyed by locale. A hub stays noindex until it has
 * MIN_INDEXABLE_POSTS guides, and hreflang must never point at a noindex page, so the hreflang
 * block of a hub (in the head and in the sitemap) is built from this list only.
 */
export function indexableBlogIndexPaths(now: Date = new Date()): Partial<Record<Locale, string>> {
  const paths: Partial<Record<Locale, string>> = {};
  for (const locale of LOCALES) {
    if (isRoutable(locale) && isPublishedIndex(locale) && isBlogIndexIndexable(locale, now)) {
      paths[locale] = ROUTES.blog.paths[locale];
    }
  }
  return paths;
}

const isPublishedIndex = (locale: Locale): boolean =>
  (ROUTES.blog.published as readonly Locale[]).includes(locale);
