import {
  Armchair,
  CalendarCheck,
  Check,
  Glasses,
  ListChecks,
  type LucideIcon,
  MessageCircleQuestion,
  Minus,
  Package,
  PaintRoller,
  Play,
  QrCode,
  RotateCcw,
  Scale,
  ScanLine,
  Store,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { defineDiagram } from './kit';

// Guide: augmented-reality-in-retail.

type Kind = { title: string; needs: string; verdict: string };
type TypesCopy = { less: string; more: string; copy: string; rest: string; kinds: Kind[] };

const KIND_ICONS: LucideIcon[] = [Armchair, Store, QrCode, PaintRoller, Glasses, ScanLine];
/** The first three are the ones a small store can copy. */
const COPYABLE = 3;
const REST_ICONS: LucideIcon[] = [X, Minus, X];

const TYPES: { en: TypesCopy } & Partial<Record<string, TypesCopy>> = {
  en: {
    less: 'Least work',
    more: 'Most work',
    copy: 'A small store can copy these',
    rest: 'These need a team or someone else’s tool',
    kinds: [
      {
        title: 'See the piece in the room',
        needs: 'A GLB and a USDZ per product, and a page',
        verdict: 'Yes, start here',
      },
      {
        title: 'AR inside Amazon or Shopify',
        needs: 'A model that meets their rules, and an account or a compatible theme',
        verdict: 'Yes, if you already sell there',
      },
      {
        title: 'QR code that opens AR',
        needs: 'Everything in the first type, plus a printed code',
        verdict: 'Yes',
      },
      {
        title: 'New colour on the wall',
        needs: 'Surface detection and an accurate colour chart',
        verdict: 'Not as your own build',
      },
      {
        title: 'Virtual try-on',
        needs: 'Face or foot tracking, and a model per size',
        verdict: 'Only with a marketplace’s tool',
      },
      {
        title: 'Room planner',
        needs: 'The whole catalogue in 3D, an app and room scanning',
        verdict: 'No',
      },
    ],
  },
  es: {
    less: 'Menos trabajo',
    more: 'Más trabajo',
    copy: 'Una tienda pequeña puede copiarlos',
    rest: 'Exigen un equipo o la herramienta de otra empresa',
    kinds: [
      {
        title: 'Ver la pieza en casa',
        needs: 'Un GLB y un USDZ por producto, y una página',
        verdict: 'Sí, empieza por aquí',
      },
      {
        title: 'RA dentro de Amazon o Shopify',
        needs: 'Un modelo que cumpla sus requisitos, y una cuenta o un tema compatible',
        verdict: 'Sí, si ya vendes allí',
      },
      {
        title: 'Código QR que abre la RA',
        needs: 'Lo del primer tipo, más un código impreso',
        verdict: 'Sí',
      },
      {
        title: 'Otro color en la pared',
        needs: 'Detección de superficies y una carta de colores fiel',
        verdict: 'No por tu cuenta',
      },
      {
        title: 'Probador virtual',
        needs: 'Seguimiento de la cara o los pies, y un modelo por talla',
        verdict: 'Solo con la herramienta de un marketplace',
      },
      {
        title: 'Planificador de habitaciones',
        needs: 'Todo el catálogo en 3D, una app y escaneo de habitaciones',
        verdict: 'No',
      },
    ],
  },
  de: {
    less: 'Am wenigsten Arbeit',
    more: 'Am meisten Arbeit',
    copy: 'Das kann ein kleiner Shop nachmachen',
    rest: 'Dafür brauchst du ein Team oder ein fremdes Tool',
    kinds: [
      {
        title: 'Produkt im Raum',
        needs: 'Pro Produkt eine GLB- und eine USDZ-Datei, dazu eine Seite',
        verdict: 'Ja, fang hier an',
      },
      {
        title: 'AR bei Amazon oder Shopify',
        needs: 'Ein Modell nach deren Vorgaben und ein Konto oder passendes Theme',
        verdict: 'Ja, wenn du dort schon verkaufst',
      },
      {
        title: 'QR-Code, der AR öffnet',
        needs: 'Alles von der ersten Art, dazu ein gedruckter Code',
        verdict: 'Ja',
      },
      {
        title: 'Farbe an der Wand',
        needs: 'Software, die Wände erkennt, und eine verlässliche Farbkarte',
        verdict: 'Nicht als Eigenentwicklung',
      },
      {
        title: 'Virtuelle Anprobe',
        needs: 'Gesichts- oder Fußerkennung und ein Modell pro Größe',
        verdict: 'Nur mit dem Tool eines Marktplatzes',
      },
      {
        title: 'Raumplaner',
        needs: 'Das ganze Sortiment in 3D, eine App und ein Raumscan',
        verdict: 'Nein',
      },
    ],
  },
  fr: {
    less: 'Le moins de travail',
    more: 'Le plus de travail',
    copy: 'Une petite boutique peut les copier',
    rest: 'Il faut une équipe ou un outil tiers',
    kinds: [
      {
        title: 'Voir le produit chez soi',
        needs: 'Un GLB et un USDZ par produit, et une page',
        verdict: 'Oui, commence ici',
      },
      {
        title: 'La RA sur Amazon ou Shopify',
        needs: 'Un modèle conforme à leurs règles, et un compte ou un thème compatible',
        verdict: 'Oui, si tu y vends déjà',
      },
      {
        title: 'QR code qui ouvre la RA',
        needs: 'Tout ce que demande le premier type, plus un code imprimé',
        verdict: 'Oui',
      },
      {
        title: 'Une autre couleur au mur',
        needs: 'La détection des surfaces et un nuancier fidèle',
        verdict: 'Pas en développement maison',
      },
      {
        title: 'Essayage virtuel',
        needs: 'Le suivi du visage ou des pieds, et un modèle par taille',
        verdict: 'Seulement avec l’outil d’une marketplace',
      },
      {
        title: 'Planificateur de pièce',
        needs: 'Tout le catalogue en 3D, une application et un scan de la pièce',
        verdict: 'Non',
      },
    ],
  },
  it: {
    less: 'Meno lavoro',
    more: 'Più lavoro',
    copy: 'Un piccolo negozio può copiarli',
    rest: 'Serve un team o lo strumento di qualcun altro',
    kinds: [
      {
        title: 'Vedere il pezzo nella stanza',
        needs: 'Un GLB e un USDZ per prodotto, e una pagina',
        verdict: 'Sì, parti da qui',
      },
      {
        title: 'AR dentro Amazon o Shopify',
        needs: 'Un modello che rispetti i loro requisiti, e un account o un tema compatibile',
        verdict: 'Sì, se vendi già lì',
      },
      {
        title: 'Codice QR che apre l’AR',
        needs: 'Quello che serve per il primo tipo, più un codice stampato',
        verdict: 'Sì',
      },
      {
        title: 'Un altro colore sulla parete',
        needs: 'Il rilevamento delle superfici e una cartella colori fedele',
        verdict: 'No, se devi svilupparlo tu',
      },
      {
        title: 'Prova virtuale',
        needs: 'Il tracciamento del viso o dei piedi, e un modello per taglia',
        verdict: 'Solo con lo strumento di un marketplace',
      },
      {
        title: 'Progettazione della stanza',
        needs: 'Tutto il catalogo in 3D, un’app e la scansione della stanza',
        verdict: 'No',
      },
    ],
  },
  pt: {
    less: 'Menos trabalho',
    more: 'Mais trabalho',
    copy: 'Uma loja pequena pode copiá-los',
    rest: 'Exigem uma equipa ou uma ferramenta de terceiros',
    kinds: [
      {
        title: 'Ver a peça em casa',
        needs: 'Um GLB e um USDZ por produto, e uma página',
        verdict: 'Sim, começa por aqui',
      },
      {
        title: 'RA dentro da Amazon ou da Shopify',
        needs: 'Um modelo que cumpra os requisitos, e uma conta ou um tema compatível',
        verdict: 'Sim, se já vendes lá',
      },
      {
        title: 'Código QR que abre a RA',
        needs: 'Tudo o que pede o primeiro tipo, mais um código impresso',
        verdict: 'Sim',
      },
      {
        title: 'Outra cor na parede',
        needs: 'Deteção de superfícies e um catálogo de cores fiel',
        verdict: 'Não como desenvolvimento próprio',
      },
      {
        title: 'Provador virtual',
        needs: 'Seguimento do rosto ou dos pés, e um modelo por tamanho',
        verdict: 'Só com a ferramenta de um marketplace',
      },
      {
        title: 'Planeador de divisões',
        needs: 'O catálogo inteiro em 3D, uma aplicação e a digitalização da divisão',
        verdict: 'Não',
      },
    ],
  },
};

function KindRow({ kind, index }: { kind: Kind; index: number }) {
  const isCopyable = index < COPYABLE;
  const Icon = KIND_ICONS[index] ?? Armchair;
  const Mark = isCopyable ? Check : (REST_ICONS[index - COPYABLE] ?? X);
  return (
    <li className="flex gap-3 px-3 py-3">
      <Icon
        className={cn('mt-0.5 size-5 shrink-0', !isCopyable && 'text-muted-foreground')}
        aria-hidden
      />
      <div className="min-w-0 flex-1 leading-snug md:grid md:grid-cols-[minmax(0,1fr)_12.5rem] md:items-center md:gap-4">
        <div>
          <p className="text-sm font-medium text-balance">{kind.title}</p>
          <p className="mt-0.5 text-xs text-balance text-muted-foreground">{kind.needs}</p>
        </div>
        <p
          className={cn(
            'flex items-start gap-1.5 text-xs max-md:mt-1.5',
            isCopyable ? 'font-medium' : 'text-muted-foreground',
          )}
        >
          <Mark className="mt-px size-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
          <span className="min-w-0 text-balance">{kind.verdict}</span>
        </p>
      </div>
    </li>
  );
}

/** Six kinds of AR in stores, from least to most work, with the three a small store can copy. */
export const retailArTypes = defineDiagram(TYPES, function RetailArTypes({ t }) {
  return (
    <div className="grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-3 gap-y-2 md:grid-cols-[1.75rem_minmax(0,1fr)] md:gap-x-5">
      <p className="col-span-2 text-xs text-muted-foreground">{t.less}</p>
      {/* The wedge widens with the work. */}
      <svg viewBox="0 0 10 100" preserveAspectRatio="none" className="size-full" aria-hidden>
        <path d="M0 0H1.2L10 100H0Z" className="fill-muted-foreground/50" />
      </svg>
      <div className="grid gap-4">
        <section className="overflow-hidden rounded-md border-2 border-foreground bg-background">
          <p className="flex items-center gap-2 bg-foreground px-3 py-1.5 text-sm font-medium leading-snug text-background">
            <Check className="size-4 shrink-0" strokeWidth={2.5} aria-hidden />
            <span className="min-w-0 text-balance">{t.copy}</span>
          </p>
          <ol className="divide-y">
            {t.kinds.slice(0, COPYABLE).map((kind, index) => (
              <KindRow key={kind.title} kind={kind} index={index} />
            ))}
          </ol>
        </section>
        <section className="rounded-md border border-dashed border-muted-foreground/60">
          <p className="border-b border-dashed border-muted-foreground/60 px-3 py-1.5 text-sm leading-snug text-balance text-muted-foreground">
            {t.rest}
          </p>
          <ol className="divide-y" start={COPYABLE + 1}>
            {t.kinds.slice(COPYABLE).map((kind, index) => (
              <KindRow key={kind.title} kind={kind} index={index + COPYABLE} />
            ))}
          </ol>
        </section>
      </div>
      <p className="col-span-2 text-xs text-muted-foreground">{t.more}</p>
    </div>
  );
});

type LoopCopy = { steps: { title: string; note: string }[]; back: string };

const LOOP: { en: LoopCopy } & Partial<Record<string, LoopCopy>> = {
  en: {
    steps: [
      { title: 'Question', note: 'Write down the doubt customers ask you about' },
      { title: 'Products', note: 'A few with enough visits, and a similar group without AR' },
      { title: 'Pilot', note: 'Leave prices, photos and text as they are' },
      { title: 'Measure', note: 'AR opens, and questions about size or look' },
      { title: 'Decide', note: 'With the rule you wrote before you started' },
      {
        title: 'Review',
        note: 'Every month and after a theme change, on an iPhone and an Android',
      },
    ],
    back: 'Start again with the next question',
  },
  es: {
    steps: [
      { title: 'Duda', note: 'Escribe la duda que más te preguntan' },
      { title: 'Productos', note: 'Unos pocos con visitas suficientes y un grupo parecido sin RA' },
      { title: 'Piloto', note: 'No toques precios, fotos ni textos' },
      {
        title: 'Medición',
        note: 'Aperturas de RA y preguntas sobre tamaño o aspecto',
      },
      { title: 'Decisión', note: 'Con la regla que escribiste antes de empezar' },
      { title: 'Revisión', note: 'Cada mes y tras cambiar el tema, en un iPhone y un Android' },
    ],
    back: 'Vuelve a empezar con la siguiente duda',
  },
  de: {
    steps: [
      { title: 'Frage', note: 'Schreib auf, wonach Kunden dich oft fragen' },
      { title: 'Produkte', note: 'Einige mit genug Besuchen und eine ähnliche Gruppe ohne AR' },
      { title: 'Test', note: 'Lass Preise, Fotos und Texte, wie sie sind' },
      { title: 'Messen', note: 'AR-Aufrufe und Fragen zu Größe oder Aussehen' },
      { title: 'Entscheiden', note: 'Mit der Regel, die du vor dem Start notiert hast' },
      {
        title: 'Prüfen',
        note: 'Jeden Monat und nach jeder Theme-Änderung, auf iPhone und Android',
      },
    ],
    back: 'Weiter mit der nächsten Frage',
  },
  fr: {
    steps: [
      { title: 'Question', note: 'Écris le doute qui revient chez tes clients' },
      {
        title: 'Produits',
        note: 'Quelques-uns avec assez de visites, et un groupe proche sans RA',
      },
      { title: 'Test', note: 'Ne touche ni aux prix, ni aux photos, ni aux textes' },
      {
        title: 'Mesure',
        note: 'Ouvertures de la RA et questions sur la taille ou l’aspect',
      },
      { title: 'Décision', note: 'Avec la règle que tu as écrite avant de commencer' },
      {
        title: 'Contrôle',
        note: 'Chaque mois et après un changement de thème, sur iPhone et Android',
      },
    ],
    back: 'Recommence avec la question suivante',
  },
  it: {
    steps: [
      { title: 'Domanda', note: 'Scrivi il dubbio che senti più spesso dai clienti' },
      { title: 'Prodotti', note: 'Alcuni con abbastanza visite e un gruppo simile senza AR' },
      { title: 'Prova pilota', note: 'Non toccare prezzi, foto e testi' },
      {
        title: 'Misura',
        note: 'Aperture dell’AR e domande su misure o aspetto',
      },
      { title: 'Decisione', note: 'Con la regola che hai scritto prima di iniziare' },
      { title: 'Controllo', note: 'Ogni mese e dopo un cambio di tema, su iPhone e Android' },
    ],
    back: 'Ricomincia con la prossima domanda',
  },
  pt: {
    steps: [
      { title: 'Dúvida', note: 'Escreve a dúvida que os clientes mais repetem' },
      { title: 'Produtos', note: 'Alguns com visitas suficientes e um grupo parecido sem RA' },
      { title: 'Piloto', note: 'Não mexas em preços, fotografias nem textos' },
      {
        title: 'Medição',
        note: 'Aberturas da RA e perguntas sobre tamanho ou aspeto',
      },
      { title: 'Decisão', note: 'Com a regra que escreveste antes de começar' },
      { title: 'Revisão', note: 'Todos os meses e ao mudar de tema, num iPhone e num Android' },
    ],
    back: 'Recomeça com a dúvida seguinte',
  },
};

const RIGHT = 'md:top-1/2 md:left-full md:-translate-y-1/2';
const LEFT = 'md:top-1/2 md:right-full md:-translate-y-1/2 md:rotate-180';
/** Where each step sits from `md`, and where its arrow leaves: along the top, then back below. */
const PLACES: { icon: LucideIcon; cell: string; arrow: string }[] = [
  { icon: MessageCircleQuestion, cell: 'md:col-start-1 md:row-start-1', arrow: RIGHT },
  { icon: Package, cell: 'md:col-start-2 md:row-start-1', arrow: RIGHT },
  {
    icon: Play,
    cell: 'md:col-start-3 md:row-start-1',
    arrow: 'md:top-full md:left-1/2 md:mt-3 md:-translate-x-1/2 md:rotate-90',
  },
  { icon: ListChecks, cell: 'md:col-start-3 md:row-start-2', arrow: LEFT },
  { icon: Scale, cell: 'md:col-start-2 md:row-start-2', arrow: LEFT },
  {
    icon: CalendarCheck,
    cell: 'md:col-start-1 md:row-start-2',
    arrow: 'max-md:hidden md:bottom-full md:left-6 md:mb-3 md:-rotate-90',
  },
];

function LoopArrow({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 40 16"
      className={cn(
        'fill-none stroke-foreground max-md:mx-auto max-md:my-2.5 max-md:h-3 max-md:w-7.5 max-md:rotate-90 md:absolute md:h-4 md:w-10',
        className,
      )}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 8H34M28 3l6 5-6 5" />
    </svg>
  );
}

/** A small test of AR in a store. Six steps that end where they began. */
export const arPilotLoop = defineDiagram(LOOP, function ArPilotLoop({ t }) {
  return (
    <ol className="grid md:grid-cols-3 md:gap-10">
      {t.steps.map((step, index) => {
        const { icon: Icon, cell, arrow } = PLACES[index] ?? { icon: Play, cell: '', arrow: '' };
        const isLast = index === t.steps.length - 1;
        return (
          <li key={step.title} className={cn('relative flex flex-col', cell)}>
            <div
              className={cn(
                'flex-1 rounded-md border bg-background px-3 py-2.5',
                index === 0 && 'border-foreground',
              )}
            >
              <p className="flex items-center gap-2 text-sm font-medium leading-snug">
                <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <span className="min-w-0 flex-1">{step.title}</span>
                <span className="font-mono text-xs font-normal text-muted-foreground">
                  {index + 1}
                </span>
              </p>
              <p className="mt-1 text-xs leading-snug text-pretty text-muted-foreground">
                {step.note}
              </p>
            </div>
            <LoopArrow className={arrow} />
            {isLast && (
              <p className="flex items-center gap-2 text-xs leading-snug font-medium max-md:mt-3 md:absolute md:bottom-full md:left-14 md:h-10 md:w-52">
                <RotateCcw className="size-4 shrink-0 md:hidden" aria-hidden />
                <span className="min-w-0 text-balance">{t.back}</span>
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
});
