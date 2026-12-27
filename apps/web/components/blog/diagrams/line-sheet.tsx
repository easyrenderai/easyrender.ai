import {
  Euro,
  FileInput,
  FileOutput,
  Forklift,
  Image,
  Package,
  PackageOpen,
  QrCode,
  Ruler,
  Tag as TagIcon,
  Truck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { defineDiagram, Node, Tag } from './kit';

// Guide: line-sheet.

/** One product card of a line sheet, with the question each of its six zones settles. */
export const lineSheetAnatomy = defineDiagram(
  {
    en: {
      photo: { title: 'Photo', note: 'Which piece and which finish this card sells' },
      zones: [
        { title: 'Name, SKU and finish', note: 'What to write on the order, with no mix-ups' },
        { title: 'Assembled size', note: 'How much room the piece takes up on display' },
        { title: 'Packed size and cartons', note: 'What freight costs and what has to be stored' },
        {
          title: 'Prices, minimum and lead time',
          note: 'What the shop pays, how many units it takes and when they are ready',
        },
        { title: 'QR code', note: 'How the piece looks from every side, in 3D and AR' },
      ],
    },
    es: {
      photo: { title: 'Foto', note: 'Qué pieza y qué acabado vende esta ficha' },
      zones: [
        { title: 'Nombre, SKU y acabado', note: 'Qué escribir en el pedido, sin confusiones' },
        { title: 'Medida montada', note: 'Cuánto sitio ocupa la pieza en la exposición' },
        {
          title: 'Medida embalada y bultos',
          note: 'Cuánto cuestan los portes y qué hay que almacenar',
        },
        {
          title: 'Precios, mínimo y plazo',
          note: 'Cuánto paga la tienda, cuántas unidades pide como mínimo y cuándo están listas',
        },
        { title: 'Código QR', note: 'Cómo es la pieza por todos los lados, en 3D y RA' },
      ],
    },
    de: {
      photo: { title: 'Foto', note: 'Welches Stück in welcher Ausführung hier verkauft wird' },
      zones: [
        {
          title: 'Name, SKU und Ausführung',
          note: 'Was in der Bestellung steht, ohne Verwechslung',
        },
        { title: 'Maße aufgebaut', note: 'Wie viel Platz das Stück in der Ausstellung braucht' },
        {
          title: 'Packmaß und Packstücke',
          note: 'Was die Fracht kostet und wie viel Lagerplatz nötig ist',
        },
        {
          title: 'Preise, Mindestmenge, Lieferzeit',
          note: 'Was der Händler zahlt, wie viel er abnimmt und wann die Ware fertig ist',
        },
        { title: 'QR-Code', note: 'Wie das Stück von allen Seiten aussieht, in 3D und AR' },
      ],
    },
    fr: {
      photo: { title: 'Photo', note: 'La pièce et la finition que vend cette fiche' },
      zones: [
        { title: 'Nom, SKU et finition', note: 'Ce qu’il faut écrire sur la commande' },
        { title: 'Dimensions du produit monté', note: 'La place que prend la pièce en exposition' },
        {
          title: 'Dimensions et nombre de colis',
          note: 'Ce que coûte le transport et ce qu’il faut stocker',
        },
        {
          title: 'Prix, minimum et délai',
          note: 'Ce que paie le revendeur, combien il en prend et quand c’est prêt',
        },
        { title: 'QR code', note: 'L’aspect de la pièce sous tous les angles, en 3D et en RA' },
      ],
    },
    it: {
      photo: { title: 'Foto', note: 'Quale pezzo e quale finitura vende questa scheda' },
      zones: [
        { title: 'Nome, SKU e finitura', note: 'Che cosa scrivere nell’ordine, senza equivoci' },
        { title: 'Misure da montato', note: 'Quanto spazio occupa il pezzo in esposizione' },
        {
          title: 'Misure d’imballo e colli',
          note: 'Quanto costa il trasporto e che cosa va in magazzino',
        },
        {
          title: 'Prezzi, minimo e tempi',
          note: 'Quanto paga il negozio, quanti pezzi ordina come minimo e quando sono pronti',
        },
        { title: 'Codice QR', note: 'Com’è il pezzo da ogni lato, in 3D e realtà aumentata' },
      ],
    },
    pt: {
      photo: { title: 'Fotografia', note: 'Que peça e que acabamento se vendem nesta ficha' },
      zones: [
        { title: 'Nome, SKU e acabamento', note: 'O que escrever na encomenda, sem enganos' },
        { title: 'Medidas da peça montada', note: 'Quanto espaço ocupa na exposição da loja' },
        {
          title: 'Medidas da embalagem e volumes',
          note: 'Quanto custam os portes e o que é preciso armazenar',
        },
        {
          title: 'Preços, mínimo e prazo',
          note: 'Quanto paga a loja, quantas unidades encomenda e quando estão prontas',
        },
        { title: 'Código QR', note: 'A peça vista de todos os lados, em 3D e RA' },
      ],
    },
  },
  function LineSheetAnatomy({ t }) {
    const icons = [TagIcon, Ruler, Package, Euro, QrCode];
    return (
      <div className="mx-auto max-w-xl space-y-2 rounded-lg border border-foreground/60 p-3">
        <div className="flex min-h-40 flex-col items-center justify-center gap-1 rounded-md bg-muted px-4 py-6 text-center">
          <Image className="mb-1 size-8 text-muted-foreground" strokeWidth={1.25} aria-hidden />
          <p className="text-sm font-medium">{t.photo.title}</p>
          <p className="text-xs leading-snug text-muted-foreground">{t.photo.note}</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {t.zones.map((zone, index) => (
            <Node
              key={zone.title}
              icon={icons[index]}
              title={zone.title}
              note={zone.note}
              className={cn(index === 0 && 'sm:col-span-2')}
            />
          ))}
        </div>
      </div>
    );
  },
);

/**
 * Who does each step under each rule: true for the maker, false for the shop. FCA is drawn at the
 * maker's own premises, where the maker loads the shop's carrier.
 */
const DELIVERY_RULES = [
  { rule: 'EXW', isMakers: [true, false, false, false, false, false] },
  { rule: 'FCA', isMakers: [true, true, true, false, false, false] },
  { rule: 'DAP', isMakers: [true, true, true, true, false, false] },
  { rule: 'DDP', isMakers: [true, true, true, true, true, false] },
];

/** How far the maker carries the goods under EXW, FCA, DAP and DDP, with export and import apart. */
export const deliveryTermsHandover = defineDiagram(
  {
    en: {
      maker: 'Maker',
      shop: 'Shop',
      steps: [
        'Packed and ready',
        'Loading',
        'Export clearance',
        'Transport',
        'Import clearance',
        'Unloading',
      ],
      rules: [
        'The shop collects and handles export',
        'Handed to the shop’s carrier, cleared for export',
        'Delivered to the shop, which clears import',
        'Delivered to the shop with import cleared',
      ],
      note: 'With no customs border between maker and shop, skip both clearance steps.',
    },
    es: {
      maker: 'Fabricante',
      shop: 'Tienda',
      steps: [
        'Embalado y listo',
        'Carga',
        'Despacho de exportación',
        'Transporte',
        'Despacho de importación',
        'Descarga',
      ],
      rules: [
        'La tienda recoge y se ocupa de la exportación',
        'Entregado al transportista de la tienda, con la exportación despachada',
        'Entregado en la tienda, que despacha la importación',
        'Entregado en la tienda, con la importación despachada',
      ],
      note: 'Si no hay aduana entre fabricante y tienda, sáltate los dos despachos.',
    },
    de: {
      maker: 'Hersteller',
      shop: 'Händler',
      steps: [
        'Verpackt und bereit',
        'Verladen',
        'Ausfuhrabfertigung',
        'Transport',
        'Einfuhrabfertigung',
        'Entladen',
      ],
      rules: [
        'Der Händler holt ab und kümmert sich um die Ausfuhr',
        'Übergabe an die Spedition des Händlers, Ausfuhr erledigt',
        'Lieferung zum Händler, der die Einfuhr abwickelt',
        'Lieferung zum Händler, Einfuhr erledigt',
      ],
      note: 'Ohne Zollgrenze zwischen Hersteller und Händler entfallen beide Abfertigungen.',
    },
    fr: {
      maker: 'Fabricant',
      shop: 'Revendeur',
      steps: [
        'Emballé et prêt',
        'Chargement',
        'Dédouanement export',
        'Transport',
        'Dédouanement import',
        'Déchargement',
      ],
      rules: [
        'Le revendeur enlève la marchandise et s’occupe de l’export',
        'Remis au transporteur du revendeur, dédouané à l’export',
        'Livré au revendeur, qui s’occupe du dédouanement import',
        'Livré au revendeur, dédouané à l’import',
      ],
      note: 'Sans douane entre fabricant et revendeur, ignore les deux étapes de dédouanement.',
    },
    it: {
      maker: 'Produttore',
      shop: 'Negozio',
      steps: [
        'Imballato e pronto',
        'Carico',
        'Dogana di esportazione',
        'Trasporto',
        'Dogana di importazione',
        'Scarico',
      ],
      rules: [
        'Il negozio ritira e si occupa dell’esportazione',
        'Affidato al vettore del negozio, già sdoganato per l’esportazione',
        'Consegnato al negozio, che si occupa dell’importazione',
        'Consegnato al negozio, già sdoganato per l’importazione',
      ],
      note: 'Se tra produttore e negozio non c’è dogana, salta i due passaggi doganali.',
    },
    pt: {
      maker: 'Fabricante',
      shop: 'Loja',
      steps: [
        'Embalado e pronto',
        'Carga',
        'Despacho de exportação',
        'Transporte',
        'Despacho de importação',
        'Descarga',
      ],
      rules: [
        'A loja recolhe a mercadoria e trata da exportação',
        'Entregue à transportadora da loja, com a exportação despachada',
        'Entregue na loja, que trata da importação',
        'Entregue na loja, com a importação despachada',
      ],
      note: 'Se não houver alfândega entre o fabricante e a loja, ignora os dois despachos.',
    },
  },
  function DeliveryTermsHandover({ t }) {
    const icons = [Package, Forklift, FileOutput, Truck, FileInput, PackageOpen];
    return (
      <div className="space-y-3">
        {DELIVERY_RULES.map(({ rule, isMakers }, ruleIndex) => (
          <div key={rule} className="rounded-md border p-3">
            <div className="flex items-center gap-2">
              <Tag className="font-medium text-foreground">{rule}</Tag>
              <p className="min-w-0 text-sm font-medium leading-snug">{t.rules[ruleIndex]}</p>
            </div>
            <ol className="mt-2.5 grid gap-1 md:grid-cols-6 md:gap-1.5">
              {t.steps.map((step, index) => {
                const Icon = icons[index] ?? Truck;
                const isMaker = isMakers[index];
                return (
                  <li
                    key={step}
                    className={cn(
                      'flex items-center justify-between gap-3 rounded-md border px-2.5 py-1.5 text-xs leading-snug md:flex-col md:items-start md:gap-2 md:px-2 md:py-2',
                      isMaker
                        ? 'border-foreground bg-foreground text-background'
                        : 'border-dashed text-muted-foreground',
                    )}
                  >
                    <span className="flex min-w-0 items-start gap-2 md:flex-col md:gap-1.5">
                      <Icon className="size-4 shrink-0" aria-hidden />
                      <span className="min-w-0 hyphens-auto wrap-anywhere">{step}</span>
                    </span>
                    <span className="shrink-0 font-medium">{isMaker ? t.maker : t.shop}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
        <p className="text-xs text-muted-foreground">{t.note}</p>
      </div>
    );
  },
);
