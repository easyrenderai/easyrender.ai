import { createTranslator } from 'next-intl';
import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/i18n/config';
import de from '@/messages/de.json';
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import fr from '@/messages/fr.json';
import itMessages from '@/messages/it.json';
import pt from '@/messages/pt.json';

// Every app language answers for the same keys with the same ICU arguments.
// Marketing emails are limited to the two selectable subscription languages.
// Account and project service emails follow the six interface languages.

const MESSAGES = { en, es, de, fr, it: itMessages, pt };
const EMAIL_LOCALES: ReadonlySet<string> = new Set(['en', 'es']);
const EMAIL_ONLY_NAMESPACES = new Set(['MailingEmails', 'MailingSystem', 'MailingUI']);

type Tree = { [key: string]: string | Tree };

function flatten(tree: Tree, prefix = ''): Map<string, string> {
  const out = new Map<string, string>();
  for (const [key, value] of Object.entries(tree)) {
    if (typeof value === 'string') out.set(`${prefix}${key}`, value);
    else for (const [k, v] of flatten(value, `${prefix}${key}.`)) out.set(k, v);
  }
  return out;
}

const argumentsOf = (value: string) => [...value.matchAll(/\{(\w+)/g)].map((m) => m[1]).sort();

describe('QA home metadata and navigation', () => {
  it.each(LOCALES)('%s uses the brand consistently on the home', (locale) => {
    const messages = MESSAGES[locale];
    expect(messages.Home.meta.title).toMatch(/^Easy Render \| /);
    expect(messages.Metadata).toEqual(messages.Home.meta);
  });

  it('uses the requested English title and tagline', () => {
    expect(en.Home.meta.title).toBe('Easy Render | Photo to 3D');
    expect(en.Home.meta.description).toBe(
      'Turn a product photo into a 3D model for your store, your renders or your game. Free preview, no card needed. Download as GLB and USDZ.',
    );
  });

  it.each(['es', 'de', 'fr', 'it', 'pt'] as const)('%s translates navigation', (locale) => {
    const messages = MESSAGES[locale];
    expect(messages.Header.nav.hub).not.toBe(en.Header.nav.hub);
    expect(messages.Footer.links.hub).toBe(messages.Header.nav.hub);
    expect(messages.Footer.links.gallery).not.toBe(en.Footer.links.gallery);
    expect(messages.Footer.links.apiKeys).not.toBe(en.Footer.links.apiKeys);
  });
});

// The admin follows the language switch, so every admin string is translated: a value that is the
// same as the English one is only allowed for a product name, a symbol or a word the language
// spells the same. A new admin key that was left in English fails here, in the language that
// still has it.
const ADMIN_NAMESPACES = [
  'AdminAnalytics',
  'AdminCustomers',
  'AdminEmails',
  'AdminGift',
  'AdminInventory',
  'FirstModelAdmin',
  'AuthService.adminAccess',
];
const SPELLED_THE_SAME = new Set([
  'AdminAnalytics.labels.attribution',
  'AdminAnalytics.labels.auto',
  'AdminAnalytics.labels.postgres',
  'AdminAnalytics.labels.stripe',
  'AdminAnalytics.labels.posthog',
  'AdminAnalytics.labels.plan',
  'AdminAnalytics.labels.units',
  'AdminAnalytics.labels.date',
  'AdminAnalytics.labels.type',
  'AdminAnalytics.labels.at',
  'AdminAnalytics.labels.id',
  'AdminAnalytics.labels.name',
  'AdminAnalytics.labels.signal',
  'AdminAnalytics.labels.direct',
  'AdminAnalytics.labels.source',
  'AdminAnalytics.labels.renders',
  'AdminAnalytics.labels.domain',
  'AdminAnalytics.labels.payg',
  'AdminAnalytics.labels.shopify',
  'AdminAnalytics.labels.creator',
  'AdminAnalytics.labels.pro',
  'AdminAnalytics.labels.scale',
  'AdminAnalytics.labels.no',
  'AdminAnalytics.labels.reconciliation',
  'AdminAnalytics.labels.database',
  'AdminAnalytics.labels.error',
  'AdminAnalytics.labels.activationPercent',
  'AdminAnalytics.labels.api',
  'AdminAnalytics.labels.mcp',
  'AdminAnalytics.labels.web',
  'AdminAnalytics.labels.impressions',
  'AdminAnalytics.labels.dropTablet',
  'AdminGift.eyebrow',
  'AdminGift.date',
  'AdminGift.movement',
  'FirstModelAdmin.status',
  'AdminInventory.downloadGlb',
  'AdminInventory.pagination',
  'AdminInventory.renderCount',
  'AdminEmails.emailPurpose',
  'AdminEmails.emailTotal',
  'AdminCustomers.name',
  'AdminCustomers.plan',
  'AdminCustomers.credits',
  'AdminCustomers.renders',
  'AdminCustomers.pagination',
  'AdminCustomers.segmentColumn',
  'AdminCustomers.segment.lead',
  'AdminCustomers.contact',
  'AdminCustomers.contactTitle',
]);
const isAdminKey = (key: string) =>
  ADMIN_NAMESPACES.some((namespace) => key === namespace || key.startsWith(`${namespace}.`));

describe('the admin follows the language switch', () => {
  const reference = [...flatten(en)].filter(([key]) => isAdminKey(key));

  it.each(['es', 'de', 'fr', 'it', 'pt'] as const)(
    '%s translates every admin string it does not spell like English',
    (locale) => {
      const messages = flatten(MESSAGES[locale]);
      const untranslated = reference
        .filter(([key, value]) => messages.get(key) === value && !SPELLED_THE_SAME.has(key))
        .map(([key]) => key);
      expect(untranslated).toEqual([]);
    },
  );

  it.each(['en', 'de', 'fr', 'it', 'pt'] as const)(
    '%s keeps Spanish out of the gift credits page',
    (locale) => {
      expect(JSON.stringify(MESSAGES[locale].AdminGift)).not.toMatch(
        /[ñ¿¡]|administración|\bcréditos?\b.*\bcantidad\b|Introduce|Buscar/i,
      );
    },
  );
});

describe('the message files', () => {
  const reference = flatten(en);

  it('exist for every language', () => {
    expect(Object.keys(MESSAGES).sort()).toEqual([...LOCALES].sort());
  });

  // A translation may leave an argument out (Spanish does not need every number), but it may
  // never use one the code does not pass: that string would throw at render time.
  it.each(LOCALES)(
    '%s has exactly its supported English keys, and no unknown ICU argument',
    (locale) => {
      const messages = flatten(MESSAGES[locale]);
      const scopedReference = new Map(
        [...reference].filter(
          ([key]) => EMAIL_LOCALES.has(locale) || !EMAIL_ONLY_NAMESPACES.has(key.split('.')[0]),
        ),
      );
      expect([...messages.keys()].sort()).toEqual([...scopedReference.keys()].sort());
      for (const [key, value] of scopedReference) {
        const allowed = argumentsOf(value);
        for (const name of argumentsOf(messages.get(key) ?? '')) {
          expect(allowed, `${locale}: ${key} uses {${name}}`).toContain(name);
        }
      }
    },
  );

  it.each(['de', 'fr', 'it', 'pt'] as const)(
    '%s writes no credit amount by hand on the home',
    (locale) => {
      const home = JSON.stringify([
        MESSAGES[locale].Landing,
        MESSAGES[locale].Home,
        MESSAGES[locale].AgentDemo,
        MESSAGES[locale].Studio,
      ]);
      expect(home).not.toMatch(/\d[\d.,\s]*\s*(Credits|crédits|crediti|créditos)/i);
      expect(home).not.toMatch(/[$€]\s?\d|\d\s?(\$|€|USD)/);
    },
  );

  it.each(LOCALES)('%s keeps MCP copy and metadata free of amounts and plans', (locale) => {
    const messages = MESSAGES[locale];
    const copy = JSON.stringify([
      messages.McpLanding,
      messages.IntegrationLanding.costs.mcp,
      messages.IntegrationLanding.result,
      messages.AgentDemo,
    ]);
    expect(copy).not.toMatch(
      /[$€]|\d[\d.,\s]*\s*(credits|créditos|crédits|crediti)|\{credits\}|5,500|Go Pro|Buy credits|monthly plans/i,
    );
    expect(messages.McpLanding.meta.description).not.toMatch(/credit|crédit|[$€]|plan/i);
  });

  // Comparing with en.json misses a text whose English was rewritten later: the old English stays in
  // the other languages. Words that only exist in English find both kinds. The legal pages are
  // published in English and Spanish only, and Shopify shows the block name in English everywhere.
  it.each(['es', 'de', 'fr', 'it', 'pt'] as const)('%s has no text left in English', (locale) => {
    const leftInEnglish = [...flatten(MESSAGES[locale])]
      .filter(([key]) => !key.startsWith('Legal.'))
      .filter(([, value]) =>
        /\b(the|your|you|with|this|from|and|are|when|which)\b/i.test(
          value.replace(/View in your room|Pay as you go/g, ''),
        ),
      )
      .map(([key]) => key);
    expect(leftInEnglish).toEqual([]);
  });

  it('keeps French punctuation on the line of its word', () => {
    const breakable = [...flatten(fr)].filter(([, value]) => /« | [;?!»]| :(\s|$)/.test(value));
    expect(breakable.map(([key]) => key)).toEqual([]);
  });

  it('keeps pt in European Portuguese', () => {
    const text = JSON.stringify(pt);
    expect(text).not.toMatch(/\bvocê\b|\bcelular\b|\bbaixar\b|\bcadastr/i);
  });

  it.each(LOCALES)('%s names MRRAMOS INMUEBLES SL with its CIF and fiscal address', (locale) => {
    const t = createTranslator({ locale, messages: MESSAGES[locale], namespace: 'Legal' });
    expect(t('operator.name')).toContain('MRRAMOS INMUEBLES SL');
    expect(t('operator.taxId')).toBe('CIF/NIF: B75763383');
    expect(t('operator.address')).toBe(
      locale === 'es'
        ? 'Domicilio social / fiscal: C/ San Miguel 13, Bajo 4, 11001 Cádiz (España)'
        : 'Registered address / domicilio fiscal: C/ San Miguel 13, Bajo 4, 11001 Cádiz (Spain)',
    );
    expect(t('operator.contact')).toBe(
      locale === 'es'
        ? 'Correo de contacto: info@easyrender.ai'
        : 'Contact email: info@easyrender.ai',
    );
    expect(t('terms.intro')).toContain(
      locale === 'es' ? 'operado por MRRAMOS INMUEBLES SL' : 'operated by MRRAMOS INMUEBLES SL',
    );
    expect(t('terms.sections.law.body')).toContain(
      locale === 'es' ? 'se rigen por el Derecho español' : 'governed by Spanish law',
    );
    expect(t('terms.sections.law.body')).toContain(
      locale === 'es' ? 'tribunales de España' : 'courts of Spain',
    );
    expect(t('privacy.sections.rights.body')).toContain(
      'Agencia Española de Protección de Datos (AEPD)',
    );
    const legal = JSON.stringify(MESSAGES[locale].Legal);
    expect(legal).not.toMatch(/Smithii|smithii\.io|Ras Al Khaimah|\bUAE\b|\bPDPL\b|\(ICO\)/);
    expect(legal).not.toMatch(/CIF_MRRAMOS|DOMICILIO_MRRAMOS|registered office/i);
  });
});
