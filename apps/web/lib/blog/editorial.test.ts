import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { ArticlePromo } from '@/components/blog/article-promo';
import { ComparisonChoices } from '@/components/compare/comparison-choices';
import { LOCALES } from '@/i18n/config';
import { readComparePages } from '@/lib/compare/pages';
import { parseBlocks } from './markdown';

vi.mock('next/navigation', () => ({ usePathname: () => '/blog/guide' }));
vi.mock('next-intl', () => ({ useLocale: () => 'en' }));

describe.each(LOCALES)('editorial decisions in %s', (locale) => {
  it('offers a localized generic photo-to-3D CTA with a lightweight video and static fallback', async () => {
    const messages = (await import(`../../messages/${locale}.json`)).default;
    const html = renderToStaticMarkup(
      createElement(ArticlePromo, { copy: messages.Blog.post.promo }),
    );
    expect(html).toContain('href="/try"');
    expect(html).toContain('room-reveal.jpg');
    expect(html).toContain(messages.Blog.post.promo.title);
    expect(html).toContain(messages.Blog.post.promo.solution);
    expect(html).toContain('width="600" height="400"');
    expect(html).toContain('preload="none"');
    expect(html).toContain('playsInline');
    expect(html).toContain(messages.Blog.post.promo.disclosure);
    expect(html).toContain('<video');
    expect(html).not.toContain('src="/blog/promo/room-reveal.mp4"');
  });
  it('makes choices and limitations readable without interaction', async () => {
    const messages = (await import(`../../messages/${locale}.json`)).default;
    const html = renderToStaticMarkup(
      createElement(ComparisonChoices, { copy: messages.Blog.comparisons.choices }),
    );
    expect(html.match(/<li/g)).toHaveLength(3);
    expect(html).toContain('Easy Render');
    expect(html).toContain('Rodin');
    expect(html).toContain('Sloyd');
  });
  it('gives alternative articles selective emphasis and a decision takeaway', () => {
    const pages = readComparePages(locale).filter((p) =>
      ['compare-meshy', 'compare-tripo'].includes(p.group),
    );
    for (const page of pages) {
      expect(parseBlocks(page.body).filter((b) => b.kind === 'quote').length).toBeGreaterThan(0);
      expect((page.body.match(/\*\*[^*]+\*\*/g) ?? []).length).toBeGreaterThanOrEqual(5);
    }
  });
});
