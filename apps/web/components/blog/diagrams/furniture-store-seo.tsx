import { ArrowDown, ArrowRight, ArrowUp, Ban, Check, House, LayoutGrid, Trees } from 'lucide-react';
import type { ReactNode } from 'react';
import { intlLocale } from '@/i18n/config';
import { cn } from '@/lib/utils';
import { defineDiagram } from './kit';

// Guide: furniture-store-seo.

type Page = { title: string; note: string };
type MapCopy = {
  inGoogle: string;
  home: Page;
  type: Page;
  material: Page;
  product: Page;
  main: string;
  finishes: [string, string];
  points: string;
  barrier: Page;
  filters: string;
  names: string[];
};

const MAP: { en: MapCopy } & Partial<Record<string, MapCopy>> = {
  en: {
    inGoogle: 'In Google',
    home: { title: 'Home', note: 'Links to every type of furniture' },
    type: { title: 'Type', note: 'Chests of drawers' },
    material: {
      title: 'Type and material',
      note: 'Walnut chests of drawers, only if people search for them',
    },
    product: { title: 'Product', note: 'One page with a selector for the finish' },
    main: 'Main address (canonical)',
    finishes: ['Walnut', 'Oak'],
    points: 'Each finish has its own address and tells Google that the main one is above',
    barrier: { title: 'Google stays out', note: 'Buyers can filter, but these are not pages' },
    filters: 'Filters',
    names: ['Colour', 'Width', 'Style', 'Price', 'Sort order'],
  },
  es: {
    inGoogle: 'En Google',
    home: { title: 'Portada', note: 'Enlaza con todos los tipos de mueble' },
    type: { title: 'Tipo', note: 'Cómodas' },
    material: {
      title: 'Tipo y material',
      note: 'Cómodas de nogal, solo si la gente las busca',
    },
    product: { title: 'Producto', note: 'Una sola ficha con un selector de acabado' },
    main: 'Dirección principal (canonical)',
    finishes: ['Nogal', 'Roble'],
    points: 'Cada acabado tiene su dirección y le dice a Google que la principal es la de arriba',
    barrier: { title: 'Google no entra', note: 'El cliente puede filtrar, pero no son páginas' },
    filters: 'Filtros',
    names: ['Color', 'Ancho', 'Estilo', 'Precio', 'Orden'],
  },
  de: {
    inGoogle: 'Bei Google',
    home: { title: 'Startseite', note: 'Verlinkt alle Möbelarten' },
    type: { title: 'Möbelart', note: 'Kommoden' },
    material: {
      title: 'Möbelart und Material',
      note: 'Kommoden aus Nussbaum, nur wenn danach gesucht wird',
    },
    product: { title: 'Produkt', note: 'Eine Seite mit Auswahl der Ausführung' },
    main: 'Hauptadresse (canonical)',
    finishes: ['Nussbaum', 'Eiche'],
    points:
      'Jede Ausführung hat ihre eigene Adresse und nennt Google die Hauptadresse, die oben steht',
    barrier: {
      title: 'Google bleibt draußen',
      note: 'Kunden können filtern, aber daraus werden keine Seiten',
    },
    filters: 'Filter',
    names: ['Farbe', 'Breite', 'Stil', 'Preis', 'Sortierung'],
  },
  fr: {
    inGoogle: 'Dans Google',
    home: { title: 'Accueil', note: 'Renvoie vers tous les types de meubles' },
    type: { title: 'Type', note: 'Commodes' },
    material: {
      title: 'Type et matière',
      note: 'Commodes en noyer, seulement si on les cherche',
    },
    product: { title: 'Produit', note: 'Une seule page avec un sélecteur de finition' },
    main: 'Adresse principale (canonique)',
    finishes: ['Noyer', 'Chêne'],
    points: 'Chaque finition a son adresse et désigne à Google celle du dessus comme principale',
    barrier: {
      title: 'Google n’entre pas',
      note: 'Le client peut filtrer, mais ce ne sont pas des pages',
    },
    filters: 'Filtres',
    names: ['Couleur', 'Largeur', 'Style', 'Prix', 'Tri'],
  },
  it: {
    inGoogle: 'Su Google',
    home: { title: 'Home', note: 'Porta a tutti i tipi di mobile' },
    type: { title: 'Tipo', note: 'Cassettiere' },
    material: {
      title: 'Tipo e materiale',
      note: 'Cassettiere in noce, solo se la gente le cerca',
    },
    product: { title: 'Prodotto', note: 'Una sola pagina con un selettore per la finitura' },
    main: 'Indirizzo principale (canonical)',
    finishes: ['Noce', 'Rovere'],
    points: 'Ogni finitura ha il suo indirizzo e dice a Google che il principale è qui sopra',
    barrier: {
      title: 'Google resta fuori',
      note: 'I clienti possono filtrare, ma queste non sono pagine',
    },
    filters: 'Filtri',
    names: ['Colore', 'Larghezza', 'Stile', 'Prezzo', 'Ordinamento'],
  },
  pt: {
    inGoogle: 'No Google',
    home: { title: 'Página inicial', note: 'Com links para todos os tipos de móvel' },
    type: { title: 'Tipo', note: 'Cómodas' },
    material: {
      title: 'Tipo e material',
      note: 'Cómodas de nogueira, só se as pessoas as procurarem',
    },
    product: { title: 'Produto', note: 'Uma só página com um seletor de acabamento' },
    main: 'Endereço principal (canonical)',
    finishes: ['Nogueira', 'Carvalho'],
    points: 'Cada acabamento tem o seu endereço e diz ao Google que o principal é o de cima',
    barrier: {
      title: 'O Google não entra',
      note: 'O cliente pode filtrar, mas isto não são páginas',
    },
    filters: 'Filtros',
    names: ['Cor', 'Largura', 'Estilo', 'Preço', 'Ordenação'],
  },
};

/** A made-up shop, the same addresses in every language. */
const PATHS = {
  home: 'example.com',
  type: '/chests',
  material: '/chests/walnut',
  product: '/chests/alder-tall-chest',
  // The guide's robots.txt example blocks this prefix. The finishes below do not carry it.
  filter: '/chests?filter_width=60&…',
  finishes: ['?material=walnut', '?material=oak'],
};

function Address({ children }: { children: string }) {
  return <p className="mt-1.5 font-mono text-xs text-muted-foreground">{children}</p>;
}

function PageCard({
  icon,
  page,
  path,
  mark,
  className,
}: {
  icon: ReactNode;
  page: Page;
  path: string;
  mark: string;
  className?: string;
}) {
  return (
    <div className={cn('rounded-md border border-foreground/60 bg-background p-3', className)}>
      <PageTitle icon={icon} mark={mark}>
        {page.title}
      </PageTitle>
      <p className="mt-0.5 text-xs leading-snug text-pretty">{page.note}</p>
      <Address>{path}</Address>
    </div>
  );
}

function PageTitle({
  icon,
  mark,
  children,
}: {
  icon: ReactNode;
  mark: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-2">
      <p className="flex min-w-0 items-center gap-2 text-sm font-medium leading-snug">
        {icon}
        <span className="min-w-0">{children}</span>
      </p>
      <p className="flex shrink-0 items-center gap-1 rounded-full bg-foreground py-0.5 pr-2 pl-1.5 text-xs font-medium text-background">
        <Check className="size-3" strokeWidth={3} aria-hidden />
        {mark}
      </p>
    </div>
  );
}

/** The same chest in a dark or a light wood. */
function Chest({ isDark = false }: { isDark?: boolean }) {
  return (
    <svg viewBox="0 0 26 32" className="h-9 w-7 shrink-0" aria-hidden>
      <g
        className={cn(
          'stroke-foreground',
          isDark ? 'fill-muted-foreground/40' : 'fill-foreground/80',
        )}
        strokeWidth="1.2"
      >
        <path d="M5 28v3M21 28v3" />
        <rect x="2" y="1.5" width="22" height="27" rx="1" />
      </g>
      <g className={isDark ? 'stroke-foreground' : 'stroke-background'} strokeWidth="1.2">
        <path d="M4 8.2h18M4 15h18M4 21.8h18" />
        <path d="M11.5 5h3M11.5 11.6h3M11.5 18.4h3M11.5 25.2h3" />
      </g>
    </svg>
  );
}

function Down({ className }: { className?: string }) {
  return (
    <ArrowDown className={cn('mx-auto size-4 text-muted-foreground', className)} aria-hidden />
  );
}

/** Which addresses of a furniture shop Google should list, and which one each finish names. */
export const furnitureUrlMap = defineDiagram(MAP, function FurnitureUrlMap({ t }) {
  const icon = 'size-4 shrink-0 text-muted-foreground';
  return (
    <div className="grid gap-1.5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] md:gap-x-0">
      <PageCard
        icon={<House className={icon} aria-hidden />}
        page={t.home}
        path={PATHS.home}
        mark={t.inGoogle}
      />
      <Down className="md:col-start-1" />
      <PageCard
        icon={<LayoutGrid className={icon} aria-hidden />}
        page={t.type}
        path={PATHS.type}
        mark={t.inGoogle}
        className="md:col-start-1"
      />
      <Down className="md:col-start-1" />
      <PageCard
        icon={<Trees className={icon} aria-hidden />}
        page={t.material}
        path={PATHS.material}
        mark={t.inGoogle}
        className="md:col-start-1"
      />
      <Down className="md:col-start-1" />
      <div className="rounded-md border-2 border-foreground bg-background p-3 md:col-span-2">
        <PageTitle icon={<Chest isDark />} mark={t.inGoogle}>
          {t.product.title}
          <span className="mt-0.5 block text-xs font-normal text-pretty">{t.product.note}</span>
        </PageTitle>
        <div className="mt-3 rounded border border-foreground bg-muted px-3 py-2 text-center">
          <p className="text-xs font-medium">{t.main}</p>
          <p className="mt-0.5 font-mono text-xs">{PATHS.product}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-2 sm:gap-x-4">
          {t.finishes.map((finish, index) => (
            <div key={finish}>
              <ArrowUp className="mx-auto my-1.5 size-4" aria-hidden />
              <div className="flex items-center gap-2 rounded border border-dashed border-muted-foreground px-2 py-2 max-sm:flex-col max-sm:text-center sm:gap-3 sm:px-3">
                <Chest isDark={index === 0} />
                <p className="min-w-0 text-sm leading-snug font-medium">
                  {finish}
                  <span className="block font-mono text-xs font-normal text-muted-foreground">
                    {PATHS.finishes[index]}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-center text-xs leading-snug text-balance">{t.points}</p>
      </div>
      {/* The filters hang from the type page. The bar stands between them and Google. */}
      <div className="flex max-md:mt-7 max-md:flex-col md:col-start-2 md:row-span-3 md:row-start-3">
        <ArrowRight
          className="mx-2 mt-8 size-4 shrink-0 text-muted-foreground max-md:hidden"
          aria-hidden
        />
        <div className="relative shrink-0 rounded-full bg-foreground max-md:h-1.5 md:w-1.5">
          <span className="absolute top-1/2 left-1/2 flex size-8 -translate-1/2 items-center justify-center rounded-full border-2 border-foreground bg-card">
            <Ban className="size-4" aria-hidden />
          </span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 max-md:pt-6 max-md:text-center md:pl-7">
          <div>
            <p className="text-sm leading-snug font-medium">{t.barrier.title}</p>
            <p className="mt-0.5 text-xs leading-snug text-balance text-muted-foreground">
              {t.barrier.note}
            </p>
          </div>
          <div className="rounded-md border border-dashed border-muted-foreground/70 p-3">
            <p className="text-xs text-muted-foreground">{t.filters}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5 max-md:justify-center">
              {t.names.map((name) => (
                <li
                  key={name}
                  className="rounded border border-dashed border-muted-foreground/70 px-2 py-0.5 text-xs text-muted-foreground"
                >
                  {name}
                </li>
              ))}
            </ul>
            <p className="mt-2 font-mono text-xs text-muted-foreground">{PATHS.filter}</p>
          </div>
        </div>
      </div>
    </div>
  );
});

type CountCopy = {
  rule: string;
  value: string;
  none: string;
  soFar: string;
  names: string[];
  total: string;
  sorted: (orders: string) => string;
};

/** How many values each filter of the example has: material, colour, width, style and price. */
const FILTER_VALUES = [6, 8, 5, 6, 5];
const SORT_ORDERS = 4;

const COUNT: { en: CountCopy } & Partial<Record<string, CountCopy>> = {
  en: {
    rule: 'In each filter the buyer picks one value or none',
    value: 'One value',
    none: 'None',
    soFar: 'Running total',
    names: ['Material', 'Colour', 'Width', 'Style', 'Price'],
    total: 'addresses for a single category',
    sorted: (orders) => `addresses if you also add ${orders} ways to sort`,
  },
  es: {
    rule: 'En cada filtro el cliente elige un valor o ninguno',
    value: 'Un valor',
    none: 'Ninguno',
    soFar: 'Total acumulado',
    names: ['Material', 'Color', 'Ancho', 'Estilo', 'Precio'],
    total: 'direcciones para una sola categoría',
    sorted: (orders) => `direcciones si añades ${orders} formas de ordenar`,
  },
  de: {
    rule: 'In jedem Filter wählt der Kunde einen Wert oder keinen',
    value: 'Ein Wert',
    none: 'Keiner',
    soFar: 'Zwischenstand',
    names: ['Material', 'Farbe', 'Breite', 'Stil', 'Preis'],
    total: 'Adressen für eine einzige Kategorie',
    sorted: (orders) => `Adressen, wenn ${orders} Sortierungen dazukommen`,
  },
  fr: {
    rule: 'Dans chaque filtre, le client choisit une valeur ou aucune',
    value: 'Une valeur',
    none: 'Aucune',
    soFar: 'Total cumulé',
    names: ['Matière', 'Couleur', 'Largeur', 'Style', 'Prix'],
    total: 'adresses pour une seule catégorie',
    sorted: (orders) => `adresses si tu ajoutes ${orders} façons de trier`,
  },
  it: {
    rule: 'In ogni filtro il cliente sceglie un valore o nessuno',
    value: 'Un valore',
    none: 'Nessuno',
    soFar: 'Totale progressivo',
    names: ['Materiale', 'Colore', 'Larghezza', 'Stile', 'Prezzo'],
    total: 'indirizzi per una sola categoria',
    sorted: (orders) => `indirizzi se aggiungi ${orders} modi di ordinare`,
  },
  pt: {
    rule: 'Em cada filtro, o cliente escolhe um valor ou nenhum',
    value: 'Um valor',
    none: 'Nenhum',
    soFar: 'Total acumulado',
    names: ['Material', 'Cor', 'Largura', 'Estilo', 'Preço'],
    total: 'endereços para uma só categoria',
    sorted: (orders) => `endereços se juntares ${orders} formas de ordenar`,
  },
};

function Choice({ isNone = false }: { isNone?: boolean }) {
  return (
    <span
      className={cn(
        'inline-block size-3.5 shrink-0 rounded-[3px] border',
        isNone ? 'border-dashed border-foreground' : 'border-foreground bg-foreground/80',
      )}
    />
  );
}

/** Five filters on one category page, multiplied one by one into the number of addresses. */
export const filterUrlCount = defineDiagram(COUNT, function FilterUrlCount({ t, locale }) {
  // Portuguese groups with a full space, which the mono font draws as wide as a digit.
  const show = (value: number) =>
    value.toLocaleString(intlLocale(locale)).replace(/\u00a0/g, '\u202f');
  let running = 1;
  const rows = FILTER_VALUES.map((values, index) => {
    running *= values + 1;
    return { name: t.names[index] ?? '', values, choices: values + 1, running };
  });
  const total = running;
  return (
    <div>
      <p className="text-sm leading-snug font-medium text-balance">{t.rule}</p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <p className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Choice />
            {t.value}
          </span>
          <span className="flex items-center gap-1.5">
            <Choice isNone />
            {t.none}
          </span>
        </p>
        <p className="ml-auto">{t.soFar}</p>
      </div>
      <ol className="mt-3 divide-y border-y">
        {rows.map((row) => (
          <li
            key={row.name}
            className="grid grid-cols-[minmax(0,1fr)_3rem_5rem] items-center gap-x-2 gap-y-2 py-2.5 sm:grid-cols-[6.5rem_minmax(0,1fr)_3rem_6rem]"
          >
            <span className="text-sm font-medium">{row.name}</span>
            <span className="flex gap-1.5 max-sm:order-last max-sm:col-span-3" aria-hidden>
              {Array.from({ length: row.values }, (_, step) => step).map((step) => (
                <Choice key={step} />
              ))}
              <Choice isNone />
            </span>
            <span className="text-right font-mono text-sm tabular-nums">× {row.choices}</span>
            <span className="text-right font-mono text-sm tabular-nums text-muted-foreground">
              {show(row.running)}
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-3">
        <p className="rounded-md bg-foreground px-3 py-2.5 text-background">
          <span className="block font-mono text-2xl font-medium tabular-nums">{show(total)}</span>
          <span className="block text-xs leading-snug text-balance">{t.total}</span>
        </p>
        <p className="rounded-md border border-foreground/60 px-3 py-2.5">
          <span className="block font-mono text-2xl font-medium tabular-nums">
            {show(total * SORT_ORDERS)}
          </span>
          <span className="block text-xs leading-snug text-balance">
            {t.sorted(show(SORT_ORDERS))}
          </span>
        </p>
      </div>
    </div>
  );
});
