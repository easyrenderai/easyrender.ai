import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIAGRAMS } from '@/components/blog/diagrams';
import { LOCALES } from '@/i18n/config';
import { postTitle } from '@/lib/seo/pages';
import { BLOG_DIAGRAMS, parseImage } from './images';
import { readPosts, withoutCode } from './posts';

// The English guides, checked against the rules they are written to: the SEO limits, the tone
// guide (decisiones/tono-de-voz.md, section 5b) and decisiones/claims.md. A guide that breaks one
// fails here, before review, rather than after it is live.

const posts = readPosts('en');
const CORE_GUIDE = '/learn/how-to-make-a-3d-model';

const raw = (slug: string) =>
  readFileSync(join(process.cwd(), 'content', 'blog', 'en', `${slug}.md`), 'utf8');

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** Prose paragraphs of a body: not code, headings, lists, quotes, images, tables or rules. */
const paragraphs = (body: string) =>
  withoutCode(body)
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter((block) => block && !/^(#{2,4}\s|[-*]\s|\d+[.)]\s|>|!\[|\||-{3,})/.test(block));

describe.each(posts.map((post) => [post.slug, post] as const))('guide %s', (slug, post) => {
  it('fits a search result: title and <title> at most 60 characters, description at most 155', () => {
    expect(post.title.length).toBeLessThanOrEqual(60);
    expect(postTitle(post.title).length).toBeLessThanOrEqual(60);
    expect(post.description.length).toBeLessThanOrEqual(155);
  });

  it('records its target keyword and the date of the last change', () => {
    expect(post.keyword).toBeTruthy();
    expect(post.updated).toBeTruthy();
  });

  it('opens with a direct answer of 40 to 60 words', () => {
    const first = paragraphs(post.body)[0] as string;
    expect(words(first)).toBeGreaterThanOrEqual(40);
    expect(words(first)).toBeLessThanOrEqual(60);
  });

  it('keeps every paragraph to three sentences and 60 words', () => {
    for (const paragraph of paragraphs(post.body)) {
      expect(words(paragraph), paragraph).toBeLessThanOrEqual(60);
      const sentences = paragraph.split(/(?<=[.?!])\s+(?=[A-Z0-9"“])/).length;
      expect(sentences, paragraph).toBeLessThanOrEqual(3);
    }
  });

  it('ends with an FAQ of 3 to 5 questions, each answered in 40 to 60 words', () => {
    expect(post.faq.length).toBeGreaterThanOrEqual(3);
    expect(post.faq.length).toBeLessThanOrEqual(5);
    for (const item of post.faq) {
      expect(item.question.endsWith('?'), item.question).toBe(true);
      expect(words(item.answer), item.question).toBeGreaterThanOrEqual(40);
      expect(words(item.answer), item.question).toBeLessThanOrEqual(60);
    }
  });

  it('links to the core guide, and to the home at most once in the text', () => {
    if (post.path !== CORE_GUIDE) expect(post.body).toContain(`](${CORE_GUIDE})`);
    // The closing button is the end call to action; the text may hold one more, mid-post.
    expect(post.body.match(/\]\(\/(#[\w-]+)?\)/g)?.length ?? 0).toBeLessThanOrEqual(1);
    expect(post.cta).toBeTruthy();
  });

  it('only links to guides that exist', () => {
    const slugs = new Set(posts.map((entry) => entry.path));
    for (const [, href] of post.body.matchAll(/\]\((\/learn\/[^)#\s]+)/g)) {
      expect(slugs.has(href as string), href).toBe(true);
    }
  });

  it('only shows real images, with their size known', () => {
    for (const line of post.body.split('\n')) {
      const image = parseImage(line);
      if (image) {
        expect(image.size, image.src).not.toBeNull();
        expect(image.alt.length).toBeGreaterThan(10);
      }
    }
  });

  it('shows at least one real picture or 3D model, each with its alt text and a caption', () => {
    // Tone guide 5c: every guide carries a creative that explains something. A table alone does
    // not count, and a missing asset is an IMAGE PENDING note, never a stand-in picture.
    const media = post.body.split('\n').flatMap((line) => {
      const image = parseImage(line);
      return image?.size ? [image] : [];
    });
    expect(media.length).toBeGreaterThan(0);
    for (const item of media) expect(item.caption, item.src).toBeTruthy();
  });

  it('shows each picture, model and diagram once', () => {
    const sources = post.body.split('\n').flatMap((line) => {
      const media = parseImage(line);
      return media ? [media.src] : [];
    });
    expect(new Set(sources).size, sources.join('\n')).toBe(sources.length);
  });

  it('only draws diagrams that exist, with words in the guide’s language', () => {
    for (const line of post.body.split('\n')) {
      const media = parseImage(line);
      if (!media?.diagram) continue;
      const diagram = DIAGRAMS[media.diagram];
      expect(diagram, media.src).toBeDefined();
      expect(diagram?.locales, media.src).toContain(post.locale);
    }
  });

  it('has no typed price, no unfilled token and no plan that does not exist', () => {
    const source = raw(slug);
    expect(post.body).not.toMatch(/\{\{\w+\}\}/);
    expect(source).not.toMatch(/\$\s?\d|\d\s?\$|US\$/);
    expect(source).not.toMatch(/\bStarter\b/);
  });

  it('follows the tone guide: no em dashes, exclamations or stock AI phrases', () => {
    // Link targets are other people's page names, not our words.
    const body = post.body.replace(/\]\([^)\s]*/g, '](');
    const text = `${post.title}\n${post.description}\n${body}`;
    expect(text).not.toMatch(/—/);
    expect(post.body.replace(/`[^`]*`/g, '')).not.toMatch(/!(?!\[)/);
    expect(text).not.toMatch(
      /\b(delve|unlock|elevate|leverage|landscape|seamless(ly)?|game-changer|tapestry|revolutioni[sz]e|cutting-edge|crucial|robust|in today's|in summary|ultimately|it's not just)\b/i,
    );
  });

  it('respects claims.md: no real-world scale, no 3D printing offer, no embed promise', () => {
    const text = post.body.toLowerCase();
    // Real size is a claim only with the dimensions the owner adds: the locale check below.
    expect(text).not.toMatch(/\bwill it fit\?/);
    // A sentence about easyrender may only mention STL, printing or embedding to rule it out.
    for (const sentence of text.split(/(?<=[.?!])\s+/)) {
      if (/easy ?render/i.test(sentence) && /\b(stl|3d print|embed)/.test(sentence)) {
        expect(sentence).toMatch(/\bnot\b/);
      }
    }
  });
});

describe('across the guides', () => {
  it('puts each picture, 3D model and diagram in one guide only', () => {
    // No creative repeats across guides: not a photo, an angle sheet, a crop, a GLB or a diagram.
    // A second use of the same object needs its own file, a crop with an honest caption.
    const guidesBySrc = new Map<string, Set<string>>();
    for (const entry of posts) {
      for (const line of entry.body.split('\n')) {
        const media = parseImage(line);
        if (media)
          guidesBySrc.set(media.src, (guidesBySrc.get(media.src) ?? new Set()).add(entry.slug));
      }
    }
    const shared = [...guidesBySrc]
      .filter(([, guides]) => guides.size > 1)
      .map(([src, guides]) => `${src}: ${[...guides].sort().join(', ')}`);
    expect(shared).toEqual([]);
  });
});

describe('diagrams in every language', () => {
  const translated = LOCALES.flatMap((locale) => readPosts(locale));

  it('draws each diagram with words in the guide’s language', () => {
    for (const post of translated) {
      for (const line of post.body.split('\n')) {
        const media = parseImage(line);
        if (!media?.diagram) continue;
        const diagram = DIAGRAMS[media.diagram];
        expect(diagram, `${post.locale}/${media.src}`).toBeDefined();
        expect(diagram?.locales, `${post.locale}/${media.src}`).toContain(post.locale);
      }
    }
  });
});

describe('the diagram registry', () => {
  it('lists the same diagrams in images.ts and components/blog/diagrams', () => {
    expect([...BLOG_DIAGRAMS].sort()).toEqual(Object.keys(DIAGRAMS).sort());
  });

  it('treats an unknown diagram like an unknown image: no size, so it shows as text', () => {
    expect(parseImage('![A diagram that was never drawn](diagram:nope "x")')?.size).toBeNull();
    expect(parseImage('![The GLB anatomy](diagram:glb-anatomy "x")')?.diagram).toBe('glb-anatomy');
  });
});

// --- Claims and register in every language -------------------------------------------------------
//
// claims.md and the copy register hold in every language, so each one gets its own wording of the
// same promises we do not make: AR "coming soon" (AR is included), use without an account; and
// the formal "you" (copy-register memory: «tu» everywhere,
// never vous, Sie, Lei, usted or você). German and Italian formal pronouns are capitalised, so
// they count only inside a sentence, where `Sie` cannot be "they" starting it.

/** A word or phrase on its own: no letter right before or after it, accents included. */
const phrase = (source: string, flags = 'iu') =>
  new RegExp(`(?<!\\p{L})(?:${source})(?!\\p{L})`, flags);

/** Inside a sentence: after a lower-case letter, a comma, a semicolon or a bracket and a space. */
const midSentence = (source: string) =>
  new RegExp(`(?<=[\\p{Ll},;)] )(?:${source})(?!\\p{L})`, 'u');

const AR_WORDS = [
  /(?<!\p{L})AR(?!\p{L})/u,
  phrase(
    'augmented reality|realidad aumentada|erweiterte(?:n|r)? Realität|Augmented Reality|réalité augmentée|realtà aumentata|realidade aumentada|Quick Look|Scene Viewer',
  ),
];

type LocaleRules = {
  /** Promises claims.md forbids, worded for this language. */
  claims: RegExp[];
  /**
   * Real size. Allowed since 2-dec-2026 (Jorge), but only as what it is: the owner adds the real
   * width, depth or height (Size tab, or synced from the store) and the GLB, USDZ and AR use it.
   * So a real-size phrase must share its sentence with the dimensions (`sizeContext`).
   */
  size: RegExp;
  sizeContext: RegExp;
  /** "Coming soon", which only breaks a claim in a sentence about AR. */
  soon: RegExp;
  /** The formal "you". */
  formal: RegExp[];
};

const LOCALE_RULES: Record<(typeof LOCALES)[number], LocaleRules> = {
  en: {
    claims: [
      phrase('will it fit\\?'),
      phrase('no account|without (?:an |any )?account|no sign[- ]?up'),
    ],
    size: phrase('to scale|true[- ]to[- ]size|(?:real|true|actual)[- ]size'),
    sizeContext: /dimension|measurement|width|depth|height|size tab|\bcm\b/i,
    soon: phrase('coming soon|available soon|soon to come'),
    formal: [],
  },
  es: {
    claims: [phrase('sin cuenta|sin registro|sin registrarte')],
    size: phrase('a tamaño real|a escala real|en tamaño real|tamaño real'),
    sizeContext: /medida|dimensi|ancho|fondo|alto|altura|pestaña Tamaño|\bcm\b/i,
    soon: phrase('próximamente|muy pronto|en breve'),
    formal: [phrase('usted|ustedes')],
  },
  de: {
    claims: [phrase('ohne Konto|ohne Benutzerkonto|ohne Registrierung')],
    size: phrase(
      'in Originalgröße|in Originalgrösse|maßstabsgetreu|maßstabgetreu|in echter Größe|echte Größe|echten Größe',
    ),
    sizeContext: /Maß|Abmessung|Breite|Tiefe|Höhe|Größe-Tab|Tab „Größe“|\bcm\b/i,
    soon: phrase('demnächst|bald verfügbar|in Kürze'),
    formal: [midSentence('Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer|Ihres')],
  },
  fr: {
    claims: [phrase('sans compte|sans inscription')],
    size: phrase("à l['’]échelle|grandeur nature|en taille réelle|taille réelle"),
    sizeContext: /dimension|mesure|largeur|profondeur|hauteur|onglet|\bcm\b/i,
    soon: phrase('bientôt|prochainement'),
    formal: [phrase('vous|votre|vos')],
  },
  it: {
    claims: [phrase('senza (?:un )?account|senza registrazione')],
    size: phrase('a grandezza (?:reale|naturale)|in scala reale|in scala 1:1|dimensioni reali'),
    sizeContext: /misur|larghezza|profondità|altezza|scheda|\bcm\b/i,
    soon: phrase('prossimamente|in arrivo|a breve'),
    formal: [midSentence('Lei|Suo|Sua|Suoi|Sue')],
  },
  pt: {
    claims: [phrase('sem conta|sem registo')],
    size: phrase('em tamanho real|à escala real|tamanho real'),
    sizeContext: /medida|dimens|largura|profundidade|altura|separador|\bcm\b/i,
    soon: phrase('em breve|brevemente|para breve'),
    formal: [phrase('você|vocês|o senhor|a senhora')],
  },
};

/**
 * `locale/slug: words` hits that were already in a guide when these checks were added. Only
 * shrinks: rewrite the sentence, then remove its line.
 */
const KNOWN_CLAIM_HITS: readonly string[] = [
  // Checking a mask at 100 % zoom, not a claim about the model; reword as «a 100 %».
  'pt/fotografias-produto-fundo-branco: em tamanho real',
];

describe('claims and register in every language', () => {
  const visible = (post: { title: string; description: string; cta?: string; body: string }) =>
    [post.title, post.description, post.cta ?? '', post.body]
      .join('\n')
      // Link targets are URLs, not words the reader reads.
      .replace(/\]\([^)]*\)/g, ']');

  it('makes no forbidden promise and never uses the formal you, beyond the shrinking list', () => {
    const hits = new Set<string>();
    for (const locale of LOCALES) {
      const rules = LOCALE_RULES[locale];
      for (const post of readPosts(locale)) {
        const text = visible(post);
        for (const pattern of [...rules.claims, ...rules.formal]) {
          for (const match of text.matchAll(new RegExp(pattern.source, `${pattern.flags}g`))) {
            hits.add(`${locale}/${post.slug}: ${match[0]}`);
          }
        }
        for (const sentence of text.split(/(?<=[.?!])\s+|\n+/)) {
          const size = rules.size.exec(sentence);
          if (size && !rules.sizeContext.test(sentence)) {
            hits.add(`${locale}/${post.slug}: ${size[0]}`);
          }
          if (!AR_WORDS.some((word) => word.test(sentence))) continue;
          const match = rules.soon.exec(sentence);
          if (match) hits.add(`${locale}/${post.slug}: ${match[0]}`);
        }
      }
    }
    expect([...hits].sort()).toEqual([...KNOWN_CLAIM_HITS].sort());
  });

  it('catches each language’s wording, and leaves the informal you and plain uses alone', () => {
    const matches = (locale: (typeof LOCALES)[number], text: string) =>
      [...LOCALE_RULES[locale].claims, ...LOCALE_RULES[locale].formal].some((pattern) =>
        pattern.test(text),
      );
    expect(matches('es', 'Lo ves sin cuenta.')).toBe(true);
    const bareSize = (locale: (typeof LOCALES)[number], text: string) =>
      LOCALE_RULES[locale].size.test(text) && !LOCALE_RULES[locale].sizeContext.test(text);
    expect(bareSize('es', 'Lo ves a tamaño real.')).toBe(true);
    expect(bareSize('es', 'Añade sus medidas y lo ves a tamaño real.')).toBe(false);
    expect(bareSize('de', 'Das Modell steht in Originalgröße im Raum.')).toBe(true);
    expect(bareSize('en', 'Add its real width and AR shows it at real size.')).toBe(false);
    expect(matches('de', 'Dann laden Sie das Foto hoch.')).toBe(true);
    expect(matches('de', 'Sie unterscheiden sich im Format.')).toBe(false);
    expect(matches('fr', 'Vous voyez le meuble.')).toBe(true);
    expect(matches('it', 'Può caricare la Sua foto.')).toBe(true);
    expect(matches('it', 'Puoi caricare la tua foto.')).toBe(false);
    expect(matches('pt', 'Você vê o modelo.')).toBe(true);
    expect(matches('pt', 'Uma lista sem contactos.')).toBe(false);
    expect(LOCALE_RULES.fr.soon.test('La RA arrive bientôt.')).toBe(true);
  });
});
