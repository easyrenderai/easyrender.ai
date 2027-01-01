import {
  type ChargeCurrency,
  displayPricing,
  type PricingVariant,
  PUBLIC_PLAN_IDS,
} from '@easyrender/harness';
import { HTML_LANG, type Locale } from '@/i18n/config';
import { ROUTES } from './routes';
import { absoluteUrl, OG_IMAGE, OG_IMAGE_SIZE, SITE_NAME, SITE_URL } from './site';

// Structured data, built from what the site actually publishes. Nothing here may carry a rating,
// a user count, a price the pricing page does not show, or a real-world size: see
// decisiones/claims.md.

type Thing = Record<string, unknown>;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;

export function organization(): Thing {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    // Other products use the same name at easyrender.com and easyrender.app. The domain and one
    // sentence tell search and answer engines which Easy Render this is.
    alternateName: 'easyrender.ai',
    disambiguatingDescription:
      'Easy Render (easyrender.ai) turns a product photo into a 3D model and AR. Not affiliated with easyrender.com or easyrender.app.',
    url: SITE_URL,
    logo: absoluteUrl('/icon.svg'),
    // Our own public pages, the ones the README links.
    sameAs: [
      'https://github.com/easyrenderai',
      'https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.easyrenderai/easyrender',
      'https://clawhub.ai/jorgerl02/skills/easyrender-image-to-3d',
    ],
  };
}

export function website(locale: Locale): Thing {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    alternateName: 'easyrender.ai',
    url: SITE_URL,
    inLanguage: HTML_LANG[locale],
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/**
 * The product itself. Offers are the two the pricing page publishes: credits by the unit, and
 * the Pro subscription. Both read from the harness, so a price change cannot drift from code.
 */
export function softwareApplication(
  locale: Locale,
  description: string,
  variant: PricingVariant = 'control',
  currency: ChargeCurrency = 'usd',
): Thing {
  const { creditPrice, payg: PAYG, plans: SUBSCRIPTION_PLANS } = displayPricing(variant, currency);
  return {
    '@type': 'SoftwareApplication',
    '@id': SOFTWARE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Web',
    inLanguage: HTML_LANG[locale],
    description,
    publisher: { '@id': ORGANIZATION_ID },
    offers: [
      {
        '@type': 'Offer',
        name: 'Pay as you go',
        price: (PAYG.min * creditPrice).toFixed(2),
        priceCurrency: currency.toUpperCase(),
        description: `${PAYG.min} credits.`,
        url: absoluteUrl(ROUTES.pricing.paths[locale]),
      },
      ...PUBLIC_PLAN_IDS.map((id) => ({
        '@type': 'Offer',
        name: SUBSCRIPTION_PLANS[id].label,
        price: (SUBSCRIPTION_PLANS[id].priceCents / 100).toFixed(2),
        priceCurrency: currency.toUpperCase(),
        description: `${SUBSCRIPTION_PLANS[id].monthlyCredits} credits every month.`,
        url: absoluteUrl(ROUTES.pricing.paths[locale]),
      })),
    ],
  };
}

/**
 * The page itself, so the graph says which page in which language the FAQ and the product belong
 * to. Each locale's home is its own WebPage under the one WebSite.
 */
export function webPage(locale: Locale, path: string, name: string, description: string): Thing {
  const url = absoluteUrl(path);
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: HTML_LANG[locale],
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': SOFTWARE_ID },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function faqPage(items: { question: string; answer: string }[], id?: string): Thing {
  return {
    '@type': 'FAQPage',
    ...(id ? { '@id': id } : {}),
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumbList(items: { name: string; path: string }[]): Thing {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type ArticleAuthor = { name: string; type: 'Person' | 'Organization'; url?: string };
type ArticleImage = { src: string; width: number; height: number };

/** What a guide and a comparison share: everything but the dates and the byline. */
function articleNode(
  type: 'Article' | 'BlogPosting',
  page: {
    locale: Locale;
    title: string;
    description: string;
    path: string;
    keyword?: string;
    image?: ArticleImage;
  },
): Thing {
  const url = absoluteUrl(page.path);
  const image = page.image ?? { src: OG_IMAGE, ...OG_IMAGE_SIZE };
  return {
    '@type': type,
    '@id': `${url}#article`,
    url,
    headline: page.title,
    description: page.description,
    inLanguage: HTML_LANG[page.locale],
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@id': WEBSITE_ID },
    image: {
      '@type': 'ImageObject',
      url: absoluteUrl(image.src),
      width: image.width,
      height: image.height,
    },
    ...(page.keyword ? { keywords: page.keyword } : {}),
    publisher: { '@id': ORGANIZATION_ID },
  };
}

function authorNode(author: ArticleAuthor): Thing {
  return {
    '@type': author.type,
    name: author.name,
    url: author.url
      ? /^https?:/.test(author.url)
        ? author.url
        : absoluteUrl(author.url)
      : SITE_URL,
    ...(author.type === 'Organization' ? { parentOrganization: { '@id': ORGANIZATION_ID } } : {}),
  };
}

/**
 * A guide. BlogPosting, signed by its author: a named Person only when one has been agreed,
 * otherwise the easyrender team as an Organization. dateModified is never earlier than
 * datePublished, even for a post that was edited before its publication day.
 */
export function article(post: {
  locale: Locale;
  title: string;
  description: string;
  date: string;
  updated?: string;
  path: string;
  keyword?: string;
  author?: ArticleAuthor;
  image?: ArticleImage;
}): Thing {
  return {
    ...articleNode('BlogPosting', post),
    datePublished: post.date,
    dateModified: post.updated && post.updated > post.date ? post.updated : post.date,
    author: authorNode(post.author ?? { name: 'Easy Render team', type: 'Organization' }),
  };
}

/**
 * A comparison. An Article with the author and the last change its file states, the same two the
 * page shows in its byline. A file that names no author, or no date, says nothing about it here.
 */
export function comparison(page: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  keyword?: string;
  updated?: string;
  author?: ArticleAuthor;
  image?: ArticleImage;
}): Thing {
  return {
    ...articleNode('Article', page),
    ...(page.updated ? { dateModified: page.updated } : {}),
    ...(page.author ? { author: authorNode(page.author) } : {}),
  };
}

/**
 * Emits one @graph for the page. A single script keeps the nodes cross-referenced by @id, which
 * is what lets the Article point at the Organization instead of repeating it.
 */
export function JsonLd({ graph }: { graph: Thing[] }) {
  const payload = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD has to be script content, and this is JSON.stringify of our own data
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: payload }} />
  );
}
