import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { type Locale, ROUTABLE_LOCALES } from '@/i18n/config';
import { postTitle } from '@/lib/seo/pages';
import { isPublished, ROUTES } from '@/lib/seo/routes';
import { parseImage } from './images';
import { tocOf } from './markdown';
import { readPosts, TOPICS } from './posts';

// The floor every guide meets, in every language, published or scheduled. These came out of the
// 30-nov-2026 review: guides from 19-nov on were around 650 words, linked "Related guide", sent the
// reader to other sites for the answer, captioned their picture "Editorial illustration made in
// Blender.", repeated one closing sentence, never linked a product page, and one published an
// internal CI run. A guide that falls below any of these fails here, before it goes out.

const MIN_WORDS = 1000;
const TITLE_MAX = 60;
const DESCRIPTION = { min: 120, max: 155 };

/** Link words that tell the reader and a search engine nothing about the page behind them. */
const GENERIC_ANCHORS = new Set(
  [
    'related guide',
    'this guide',
    'guide',
    'here',
    'click here',
    'read more',
    'learn more',
    'link',
    'guía relacionada',
    'esta guía',
    'guía',
    'aquí',
    'haz clic aquí',
    'leer más',
    'más información',
    'enlace',
    'verwandter ratgeber',
    'dieser ratgeber',
    'ratgeber',
    'hier',
    'mehr erfahren',
    'weiterlesen',
    'guide associé',
    'ce guide',
    'ici',
    'cliquez ici',
    'en savoir plus',
    'lire la suite',
    'guida correlata',
    'questa guida',
    'guida',
    'qui',
    'clicca qui',
    'scopri di più',
    'leggi di più',
    'guia relacionado',
    'este guia',
    'guia',
    'aqui',
    'clique aqui',
    'saiba mais',
    'ler mais',
  ].map((anchor) => anchor.toLowerCase()),
);

/** Captions that only say a picture is a drawing. A caption says what the picture shows. */
const BARE_CAPTION =
  /^(editorial illustration made in blender|ilustración editorial hecha en blender|redaktionelle illustration, in blender erstellt|illustration éditoriale réalisée dans blender|illustrazione editoriale realizzata in blender|ilustração editorial feita no blender)\.?$/i;

/** How a test run, an internal check or a missing asset shows up in copy. */
const INTERNAL = [
  /IMAGE PENDING/,
  /github\.com\/[^)\s]+\/(actions|runs|pull)\b/,
  /\bsimulated\b/i,
  /\bsimulad[oa]s?\b/i,
  /\bstill needed\b/i,
  /\bfalta probar\b/i,
];

const PRODUCT_KEYS = [
  'pricing',
  'mcp',
  'api',
  'imageTo3d',
  'ecommerce',
  'viewer',
  'converter',
  'models',
  'compare',
] as const;

const raw = (locale: Locale, slug: string) =>
  readFileSync(join(process.cwd(), 'content', 'blog', locale, `${slug}.md`), 'utf8');

/** The words a reader reads: no code, no pictures, no link addresses. */
const proseWords = (body: string) =>
  body
    .replace(/```[\s\S]*?```/g, ' ')
    .split('\n')
    .filter((line) => !parseImage(line))
    .join('\n')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

/** Prose outside code, link addresses and URLs, where the brand is written as words. */
const prose = (body: string) =>
  body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/\]\([^)\s]*/g, '](')
    .replace(/https?:\/\/\S+/g, ' ');

const links = (body: string) =>
  [...body.matchAll(/(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map((match) => ({
    text: (match[1] as string).trim(),
    href: (match[2] as string).split('#')[0] as string,
  }));

for (const locale of ROUTABLE_LOCALES) {
  const posts = readPosts(locale);
  const guidePaths = new Set(posts.map((post) => post.path));
  const productPaths = new Set<string>();
  for (const key of PRODUCT_KEYS) {
    if (isPublished(key, locale)) productPaths.add(ROUTES[key].paths[locale]);
  }
  const ctaCount = new Map<string, number>();
  for (const post of posts) if (post.cta) ctaCount.set(post.cta, (ctaCount.get(post.cta) ?? 0) + 1);

  describe.each(posts.map((post) => [`${locale}/${post.slug}`, post] as const))(
    'guide %s',
    (_, post) => {
      it('has a topic', () => {
        expect(TOPICS).toContain(post.topic);
      });

      it(`is a full guide: at least ${MIN_WORDS} words of prose`, () => {
        expect(proseWords(post.body)).toBeGreaterThanOrEqual(MIN_WORDS);
      });

      it(`fits a search result: title at most ${TITLE_MAX}, description ${DESCRIPTION.min} to ${DESCRIPTION.max}`, () => {
        expect(post.title.length).toBeLessThanOrEqual(TITLE_MAX);
        expect(postTitle(post.title).length).toBeLessThanOrEqual(TITLE_MAX);
        expect(post.description.length).toBeGreaterThanOrEqual(DESCRIPTION.min);
        expect(post.description.length).toBeLessThanOrEqual(DESCRIPTION.max);
      });

      it('links to two other guides and one product page, with words that name them', () => {
        const all = links(post.body);
        const guides = new Set(
          all
            .filter((link) => guidePaths.has(link.href) && link.href !== post.path)
            .map((link) => link.href),
        );
        expect(guides.size, 'links to other guides').toBeGreaterThanOrEqual(2);
        expect(
          all.some((link) => productPaths.has(link.href)),
          'link to a product page',
        ).toBe(true);
        for (const link of all) {
          expect(GENERIC_ANCHORS.has(link.text.toLowerCase()), `anchor "${link.text}"`).toBe(false);
          expect(/^https?:\/\//.test(link.text), `bare URL anchor "${link.text}"`).toBe(false);
        }
      });

      it('only links to sections of its own page that exist', () => {
        const ids = new Set(tocOf(post.body).map((entry) => entry.id));
        for (const [, id] of post.body.matchAll(/\]\(#([^)\s]+)\)/g))
          expect(ids.has(id as string), `#${id}`).toBe(true);
      });

      it('only links to guides of its language that exist', () => {
        const prefix = `${ROUTES.blog.paths[locale]}/`;
        for (const link of links(post.body)) {
          if (link.href.startsWith(prefix)) expect(guidePaths.has(link.href), link.href).toBe(true);
        }
      });

      it('shows at least one real picture, and every illustration caption says what it shows', () => {
        const media = post.body.split('\n').flatMap((line) => {
          const image = parseImage(line);
          return image?.size ? [image] : [];
        });
        expect(media.length).toBeGreaterThan(0);
        for (const item of media) {
          expect(item.caption, item.src).toBeTruthy();
          expect(BARE_CAPTION.test(item.caption ?? ''), `caption of ${item.src}`).toBe(false);
        }
      });

      it('closes with its own sentence, not one shared with another guide', () => {
        expect(post.cta).toBeTruthy();
        expect(ctaCount.get(post.cta ?? '')).toBe(1);
      });

      it('publishes no internal notes, test runs or missing assets', () => {
        const source = raw(locale, post.slug);
        for (const pattern of INTERNAL) expect(source, String(pattern)).not.toMatch(pattern);
      });

      it('writes the brand as Easy Render', () => {
        const text = prose(post.body);
        expect(text).not.toMatch(/EasyRender/);
        expect(text).not.toMatch(/(?<![\w./@-])easyrender(?![\w./-])/i);
      });
    },
  );
}
