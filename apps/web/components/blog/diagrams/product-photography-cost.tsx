import { intlLocale } from '@/i18n/config';
import { cn } from '@/lib/utils';
import { defineDiagram, Heading } from './kit';

// Guide: product-photography-cost.

type Currency = 'EUR' | 'GBP' | 'USD';
type Locales = 'en' | 'es' | 'de' | 'fr' | 'it' | 'pt';

const SIGN: Record<Currency, string> = { EUR: '€', GBP: '£', USD: 'USD' };

/** A price the way the guide writes it: €8.50 and USD 59 in English, 8,50 € and 59 USD elsewhere. */
function price(locale: string, value: number, currency: Currency, decimals: number): string {
  const number = new Intl.NumberFormat(intlLocale(locale), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
  const sign = SIGN[currency];
  if (locale !== 'en') return `${number}\u00a0${sign}`;
  return sign.length > 1 ? `${sign}\u00a0${number}` : `${sign}${number}`;
}

type CostCopy = { listed: string; steps: [string, string, string, string]; total: string };

const COST: Record<Locales, CostCopy> = {
  en: {
    listed: 'On the price list',
    steps: ['Two photos not used', 'Shipping both ways', 'Your own hours', 'Four photos repeated'],
    total: 'Per approved image',
  },
  es: {
    listed: 'En la tarifa',
    steps: ['Dos fotos sin usar', 'Envío de ida y vuelta', 'Tus horas', 'Cuatro fotos repetidas'],
    total: 'Por imagen aprobada',
  },
  de: {
    listed: 'Listenpreis',
    steps: [
      'Zwei ungenutzte Fotos',
      'Hin- und Rückversand',
      'Deine Stunden',
      'Vier wiederholte Fotos',
    ],
    total: 'Pro freigegebenem Bild',
  },
  fr: {
    listed: 'Prix affiché',
    steps: [
      'Deux photos non utilisées',
      'Transport aller-retour',
      'Tes heures',
      'Quatre photos refaites',
    ],
    total: 'Par image validée',
  },
  it: {
    listed: 'Prezzo di listino',
    steps: ['Due foto non usate', 'Spedizioni A/R', 'Le tue ore', 'Quattro foto rifatte'],
    total: 'Per immagine approvata',
  },
  pt: {
    listed: 'Na tabela de preços',
    steps: [
      'Duas fotos não usadas',
      'Envio de ida e volta',
      'As tuas horas',
      'Quatro fotos repetidas',
    ],
    total: 'Por imagem aprovada',
  },
};

/** The worked example of the guide, in euros before VAT. The bars are drawn from these amounts. */
const RATE = 14.9;
const ORDERED = 36;
const APPROVED = 34;
const STEPS = [
  (ORDERED * RATE) / APPROVED - RATE,
  (2 * 7.5 + 2 * 8.9) / APPROVED,
  (5 * 25) / APPROVED,
  (4 * RATE + 7.5 + 6.9) / APPROVED,
];
const REAL = STEPS.reduce((sum, step) => sum + step, RATE);

/** From the price on the list to the cost of an approved image, one floating bar for each cost. */
export const photoOrderCost = defineDiagram(COST, function PhotoOrderCost({ t, locale }) {
  const euros = (value: number) => price(locale, value, 'EUR', 2);
  const rows = [
    { label: t.listed, from: 0, to: RATE, value: euros(RATE), isEnd: true },
    ...STEPS.map((step, index) => {
      const from = STEPS.slice(0, index).reduce((sum, before) => sum + before, RATE);
      return {
        label: t.steps[index],
        from,
        to: from + step,
        value: `+\u00a0${euros(step)}`,
        isEnd: false,
      };
    }),
    { label: t.total, from: 0, to: REAL, value: euros(REAL), isEnd: true },
  ];
  const share = (value: number) => `${(value / REAL) * 100}%`;
  return (
    <ol className="mx-auto max-w-2xl">
      {rows.map((row, index) => {
        const isLast = index === rows.length - 1;
        return (
          <li
            key={row.label}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 sm:grid-cols-[10.5rem_minmax(0,1fr)_5rem]"
          >
            <span
              className={cn(
                'text-sm leading-snug max-sm:pt-2.5',
                row.isEnd ? 'font-medium' : 'text-muted-foreground',
              )}
            >
              {row.label}
            </span>
            <span
              className={cn(
                'text-right font-mono text-sm tabular-nums max-sm:pt-2.5 sm:order-last',
                row.isEnd && 'font-medium',
                isLast && 'text-base',
              )}
            >
              {row.value}
            </span>
            <div className="relative h-9 max-sm:col-span-2 max-sm:h-8" aria-hidden>
              {/* The listed price, carried down to the last bar. */}
              {index > 0 && (
                <span
                  className="absolute inset-y-0 border-l border-dashed border-muted-foreground/70 max-sm:-top-8"
                  style={{ left: share(RATE) }}
                />
              )}
              <span
                className={cn(
                  'absolute inset-y-1.5',
                  isLast ? 'rounded-l-sm' : 'rounded-sm',
                  row.isEnd ? 'bg-muted-foreground/50' : 'bg-foreground',
                )}
                style={{ left: share(row.from), width: share(isLast ? RATE : row.to - row.from) }}
              />
              {isLast && (
                <span
                  className="absolute inset-y-1.5 rounded-r-sm bg-foreground"
                  style={{ left: share(RATE), width: share(REAL - RATE) }}
                />
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
});

type TiersCopy = {
  size: string;
  each: string;
  places: [string, string, string];
  ours: string;
};

const TIERS: Record<Locales, TiersCopy> = {
  en: {
    size: 'Photos',
    each: 'Price per photo',
    places: ['United States', 'United Kingdom', 'Spain'],
    ours: 'The step of a 36-photo order',
  },
  es: {
    size: 'Fotos',
    each: 'Precio por foto',
    places: ['Estados Unidos', 'Reino Unido', 'España'],
    ours: 'El tramo de un pedido de 36 fotos',
  },
  de: {
    size: 'Fotos',
    each: 'Preis pro Foto',
    places: ['USA', 'Großbritannien', 'Spanien'],
    ours: 'Die Preisstufe für einen Auftrag mit 36 Fotos',
  },
  fr: {
    size: 'Photos',
    each: 'Prix par photo',
    places: ['États-Unis', 'Royaume-Uni', 'Espagne'],
    ours: 'Le palier d’une commande de 36 photos',
  },
  it: {
    size: 'Foto',
    each: 'Prezzo per foto',
    places: ['Stati Uniti', 'Regno Unito', 'Spagna'],
    ours: 'La fascia di un ordine da 36 foto',
  },
  pt: {
    size: 'Fotos',
    each: 'Preço por foto',
    places: ['Estados Unidos', 'Reino Unido', 'Espanha'],
    ours: 'O escalão de uma encomenda de 36 fotos',
  },
};

/** Published steps: [first photo, last photo, price]. No last photo means there is no upper limit. */
const LISTS: { studio: string; currency: Currency; steps: [number, number | null, number][] }[] = [
  {
    studio: 'ProductPhotography.com',
    currency: 'USD',
    steps: [
      [1, 9, 59],
      [10, 29, 49],
      [30, 49, 45],
      [50, 69, 39],
      [70, 99, 36],
      [100, null, 33],
    ],
  },
  {
    studio: 'Martin Edwards',
    currency: 'GBP',
    steps: [
      [1, 5, 35],
      [6, 10, 32],
      [11, 20, 28],
      [21, 30, 24],
      [31, 40, 20],
    ],
  },
  {
    studio: 'RN Fotógrafos',
    currency: 'EUR',
    steps: [
      [10, 25, 15],
      [26, 50, 10],
      [51, 100, 8.5],
      [101, 500, 6.5],
      [501, 1000, 4.5],
      [1001, null, 3.5],
    ],
  },
];

/** Three price lists that work in steps. Each panel has its own currency and its own scale. */
export const priceTiers = defineDiagram(TIERS, function PriceTiers({ t, locale }) {
  const count = new Intl.NumberFormat(intlLocale(locale));
  return (
    <div>
      <div className="grid gap-x-8 gap-y-7 md:grid-cols-3">
        {LISTS.map(({ studio, currency, steps }, index) => (
          <div key={studio}>
            <p className="text-sm leading-snug font-medium">{studio}</p>
            <p className="text-xs text-muted-foreground">{t.places[index]}</p>
            <div className="mt-3 flex justify-between gap-3 border-b pb-1.5">
              <Heading>{t.size}</Heading>
              <Heading>{t.each}</Heading>
            </div>
            <ol className="mt-1.5">
              {steps.map(([first, last, value]) => {
                const isOurs = first <= ORDERED && (last === null || last >= ORDERED);
                const decimals = value % 1 ? 2 : 0;
                return (
                  <li
                    key={first}
                    className={cn(
                      'grid grid-cols-[5.75rem_minmax(0,1fr)_3.75rem] items-center gap-x-2 py-1 text-xs tabular-nums',
                      isOurs && 'font-medium',
                    )}
                  >
                    <span>
                      {last === null
                        ? `${count.format(first)}+`
                        : `${count.format(first)}–${count.format(last)}`}
                    </span>
                    <span className="h-4" aria-hidden>
                      <span
                        className={cn(
                          'block h-full rounded-sm',
                          isOurs ? 'bg-foreground' : 'bg-muted-foreground/50',
                        )}
                        style={{ width: `${(value / steps[0][2]) * 100}%` }}
                      />
                    </span>
                    <span className="text-right">{price(locale, value, currency, decimals)}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
      <p className="mt-5 flex items-center gap-2 text-xs md:justify-center">
        <span className="h-3 w-5 shrink-0 rounded-sm bg-foreground" aria-hidden />
        {t.ours}
      </p>
    </div>
  );
});
