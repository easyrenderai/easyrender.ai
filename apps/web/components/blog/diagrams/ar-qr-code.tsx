import {
  ArrowDown,
  ArrowRight,
  Box,
  FileText,
  Link2,
  type LucideIcon,
  Scissors,
  Smartphone,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { defineDiagram } from './kit';

// Guide: ar-qr-code.

// A made-up code, 17 squares wide: three corner markers and filler. It has none of the timing or
// format squares of a real one, so no phone reads it.
const CODE = 17;
const MARKER = 5;
/** The square the anatomy drawing points at, with nothing round it or between it and the edge. */
const LONE = { x: 14, y: 8 };

function isMarkerSquare(x: number, y: number) {
  const corner = [
    [0, 0],
    [CODE - MARKER, 0],
    [0, CODE - MARKER],
  ].find(([left = 0, top = 0]) => {
    return x >= left && x < left + MARKER && y >= top && y < top + MARKER;
  });
  if (!corner) return null;
  const [dx, dy] = [x - (corner[0] ?? 0), y - (corner[1] ?? 0)];
  const isRing = dx === 0 || dy === 0 || dx === MARKER - 1 || dy === MARKER - 1;
  return isRing || (dx === 2 && dy === 2);
}

function isDark(x: number, y: number) {
  const marker = isMarkerSquare(x, y);
  if (marker !== null) return marker;
  const isBesideMarker =
    (x <= MARKER && (y <= MARKER || y >= CODE - MARKER - 1)) ||
    (x >= CODE - MARKER - 1 && y <= MARKER);
  if (isBesideMarker) return false;
  if (x >= LONE.x - 1 && Math.abs(y - LONE.y) <= 1) return x === LONE.x && y === LONE.y;
  return (x * x * 3 + y * y * 5 + x * y * 7 + x + y * 2) % 11 < 5;
}

const CODE_PATH = Array.from({ length: CODE * CODE }, (_, index) => {
  const [x, y] = [index % CODE, Math.floor(index / CODE)];
  return isDark(x, y) ? `M${x} ${y}h1v1h-1z` : '';
}).join('');

type Part = { title: string; note: string };

const ANATOMY: { en: Part[] } & Partial<Record<string, Part[]>> = {
  en: [
    { title: 'One square · module', note: 'The smallest piece of the code' },
    { title: 'White border', note: 'Four squares wide on every side' },
    { title: 'Cut line', note: 'Outside the white border, never through it' },
  ],
  es: [
    { title: 'Un cuadrado · módulo', note: 'La pieza más pequeña del código' },
    { title: 'Margen blanco', note: 'Cuatro cuadrados de ancho por cada lado' },
    { title: 'Línea de corte', note: 'Por fuera del margen blanco, nunca por dentro' },
  ],
  de: [
    { title: 'Ein Quadrat · Modul', note: 'Der kleinste Baustein des Codes' },
    { title: 'Weißer Rand', note: 'Auf jeder Seite vier Quadrate breit' },
    { title: 'Schnittlinie', note: 'Außerhalb des weißen Rands, nie darin' },
  ],
  fr: [
    { title: 'Un carré · module', note: 'Le plus petit élément du code' },
    { title: 'Marge blanche', note: 'Large de quatre carrés de chaque côté' },
    { title: 'Trait de coupe', note: 'À l’extérieur de la marge blanche, jamais dedans' },
  ],
  it: [
    { title: 'Un quadrato · modulo', note: 'L’elemento più piccolo del codice' },
    { title: 'Bordo bianco', note: 'Largo quattro quadrati su ogni lato' },
    { title: 'Linea di taglio', note: 'Fuori dal bordo bianco, mai dentro' },
  ],
  pt: [
    { title: 'Um quadrado · módulo', note: 'A parte mais pequena do código' },
    { title: 'Margem branca', note: 'Quatro quadrados de largura em cada lado' },
    { title: 'Linha de corte', note: 'Por fora da margem branca, nunca por dentro' },
  ],
};

// The label in drawing units: one square of the code is 8 units.
const U = 8;
const EDGE = 26; // from the drawing's edge to the cut line
const GAP = 10; // from the cut line to the white border
const BORDER = 4 * U;
const LABEL = CODE * U + 2 * BORDER + 2 * GAP;
const CODE_AT = EDGE + GAP + BORDER;
const MIDDLE = CODE_AT + (CODE * U) / 2 - U / 2;
const BADGE_X = EDGE + LABEL + 46;

/** The four squares of white on one side, outlined so that they can be counted. */
function FourSquares({ x, y, isColumn = false }: { x: number; y: number; isColumn?: boolean }) {
  return [0, 1, 2, 3].map((step) => (
    <rect
      key={step}
      x={x + (isColumn ? 0 : step * U)}
      y={y + (isColumn ? step * U : 0)}
      width={U}
      height={U}
      className="fill-none stroke-background"
      strokeWidth="1.2"
    />
  ));
}

function Badge({ y, children }: { y: number; children: number }) {
  return (
    <>
      <circle cx={BADGE_X} cy={y} r="11" className="fill-foreground" />
      <text
        x={BADGE_X}
        y={y + 4.8}
        textAnchor="middle"
        fontSize="14"
        className="fill-background font-mono font-medium"
      >
        {children}
      </text>
    </>
  );
}

/** A printed label drawn flat: one square, the white border counted in squares, and the cut. */
export const qrPrintAnatomy = defineDiagram(ANATOMY, function QrPrintAnatomy({ t }) {
  const lone = { x: CODE_AT + (LONE.x + 0.5) * U, y: CODE_AT + (LONE.y + 0.5) * U };
  const right = CODE_AT + CODE * U;
  const squaresY = CODE_AT + 13 * U;
  const cutY = EDGE + LABEL - 12;
  return (
    <div className="grid items-center gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-8">
      <svg
        viewBox={`0 0 ${BADGE_X + 14} ${LABEL + 2 * EDGE}`}
        className="mx-auto block h-auto w-full max-w-sm"
        aria-hidden
      >
        {/* The sheet that is cut away, the label, and the dashed line between them. */}
        <rect
          x="4"
          y="4"
          width={LABEL + 2 * EDGE - 8}
          height={LABEL + 2 * EDGE - 8}
          rx="3"
          className="fill-muted stroke-border"
        />
        <rect x={EDGE} y={EDGE} width={LABEL} height={LABEL} className="fill-foreground" />
        <rect
          x={EDGE - 3}
          y={EDGE - 3}
          width={LABEL + 6}
          height={LABEL + 6}
          className="fill-none stroke-foreground"
          strokeWidth="1.6"
          strokeDasharray="7 5"
        />
        <Scissors x={EDGE + 10} y={EDGE - 20} width={15} height={15} className="text-foreground" />
        <path
          d={CODE_PATH}
          transform={`translate(${CODE_AT} ${CODE_AT}) scale(${U})`}
          className="fill-background"
          shapeRendering="crispEdges"
        />
        <FourSquares x={EDGE + GAP} y={MIDDLE} />
        <FourSquares x={right} y={squaresY} />
        <FourSquares x={MIDDLE} y={EDGE + GAP} isColumn />
        <FourSquares x={MIDDLE} y={right} isColumn />
        {/* Pointers: dark over the white paper, light once they leave it. */}
        <circle
          cx={lone.x}
          cy={lone.y}
          r="9"
          className="fill-none stroke-background"
          strokeWidth="1.6"
        />
        <g className="stroke-background" strokeWidth="1.6">
          <path d={`M${lone.x + 9} ${lone.y} H${EDGE + LABEL}`} />
          <path d={`M${right + BORDER} ${squaresY + U / 2} H${EDGE + LABEL}`} />
        </g>
        <g className="stroke-foreground" strokeWidth="1.6">
          <path d={`M${EDGE + LABEL} ${lone.y} H${BADGE_X}`} />
          <path d={`M${EDGE + LABEL} ${squaresY + U / 2} H${BADGE_X}`} />
          <path d={`M${EDGE + LABEL + 3} ${cutY} H${BADGE_X}`} />
        </g>
        <Badge y={lone.y}>{1}</Badge>
        <Badge y={squaresY + U / 2}>{2}</Badge>
        <Badge y={cutY}>{3}</Badge>
      </svg>
      <ol className="divide-y">
        {t.map((part, index) => (
          <li key={part.title} className="flex gap-3 py-3 first:pt-0 last:pb-0">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs font-medium text-background">
              {index + 1}
            </span>
            <span className="min-w-0 leading-snug">
              <span className="block text-sm font-medium">{part.title}</span>
              <span className="mt-0.5 block text-xs text-pretty text-muted-foreground">
                {part.note}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
});

type PathCopy = {
  code: Part;
  address: Part;
  page: string;
  later: string;
  opens: string;
  without: Part;
};

const PATH: { en: PathCopy } & Partial<Record<string, PathCopy>> = {
  en: {
    code: { title: 'Printed code', note: 'Can’t change' },
    address: {
      title: 'Your short address',
      note: 'It’s yours, so you can change where it goes without printing again',
    },
    page: 'Product page',
    later: 'Another\u00a0page, later',
    opens: 'Opens AR',
    without: { title: 'No AR', note: 'Shows the 3D on the page' },
  },
  es: {
    code: { title: 'Código impreso', note: 'Ya no cambia' },
    address: {
      title: 'Tu dirección corta',
      note: 'Es tuya, así que puedes cambiar adónde lleva sin volver a imprimir',
    },
    page: 'Ficha de producto',
    later: 'Otra página, más adelante',
    opens: 'Abre la RA',
    without: { title: 'Sin RA', note: 'Muestra el modelo en la página' },
  },
  de: {
    code: { title: 'Gedruckter Code', note: 'Nicht mehr änderbar' },
    address: {
      title: 'Deine kurze Adresse',
      note: 'Sie gehört dir, also kannst du das Ziel ändern, ohne neu zu drucken',
    },
    page: 'Produktseite',
    later: 'Später eine andere Seite',
    opens: 'Öffnet AR',
    without: { title: 'Ohne AR', note: 'Zeigt das 3D-Modell auf der Seite' },
  },
  fr: {
    code: { title: 'Code imprimé', note: 'Ne change plus' },
    address: {
      title: 'Ton adresse courte',
      note: 'Elle est à toi, tu peux donc changer sa destination sans réimprimer',
    },
    page: 'Page produit',
    later: 'Une autre\u00a0page, plus\u00a0tard',
    opens: 'Ouvre la RA',
    without: { title: 'Sans RA', note: 'Affiche le modèle 3D sur la page' },
  },
  it: {
    code: { title: 'Codice stampato', note: 'Non cambia più' },
    address: {
      title: 'Il tuo indirizzo breve',
      note: 'È tuo, quindi puoi cambiare dove porta senza ristampare',
    },
    page: 'Scheda prodotto',
    later: 'Un’altra pagina, più avanti',
    opens: 'Apre l’AR',
    without: { title: 'Senza AR', note: 'Mostra il 3D nella pagina' },
  },
  pt: {
    code: { title: 'Código impresso', note: 'Já não muda' },
    address: {
      title: 'O teu endereço curto',
      note: 'É teu, por isso podes mudar o destino sem voltar a imprimir',
    },
    page: 'Página do produto',
    later: 'Outra página, mais tarde',
    opens: 'Abre a RA',
    without: { title: 'Sem RA', note: 'Mostra o 3D na página' },
  },
};

function Step({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center text-muted-foreground', className)}>
      <ArrowDown className="size-4 md:hidden" aria-hidden />
      <ArrowRight className="hidden size-4 md:block" aria-hidden />
    </div>
  );
}

/** From paper to phone. The address in the middle is the part that the shop can still move. */
export const qrLinkPath = defineDiagram(PATH, function QrLinkPath({ t }) {
  const outcomes: { icon: LucideIcon; title: string; note: string }[] = [
    { icon: Smartphone, title: 'iPhone', note: t.opens },
    { icon: Smartphone, title: 'Android', note: t.opens },
    { icon: Box, title: t.without.title, note: t.without.note },
  ];
  return (
    <div className="grid gap-1.5 md:grid-cols-[minmax(0,0.8fr)_1.25rem_minmax(0,1.25fr)_1.25rem_minmax(0,1fr)_1.25rem_minmax(0,1.05fr)] md:items-center md:gap-1">
      <div className="flex items-center gap-3 rounded-md bg-foreground/90 p-2.5 text-background md:flex-col md:py-4 md:text-center">
        <svg viewBox="-1 -1 19 19" className="size-14 shrink-0 md:size-20" aria-hidden>
          <path d={CODE_PATH} className="fill-background" shapeRendering="crispEdges" />
        </svg>
        <p className="min-w-0 leading-snug">
          <span className="block text-sm font-medium text-balance">{t.code.title}</span>
          <span className="block text-xs">{t.code.note}</span>
        </p>
      </div>
      <Step />
      <div className="rounded-md border-2 border-foreground bg-background p-3">
        <p className="flex items-center gap-2 text-sm font-medium leading-snug">
          <Link2 className="size-4 shrink-0" aria-hidden />
          <span className="min-w-0 text-balance">{t.address.title}</span>
        </p>
        <p className="mt-2 rounded border bg-muted px-2 py-1 font-mono text-xs whitespace-nowrap md:px-1 lg:px-2">
          example.com/p/T-014
        </p>
        <p className="mt-2 text-xs leading-snug text-pretty">{t.address.note}</p>
      </div>
      <Step className="max-md:w-1/2" />
      {/* Where the address goes today, and where the same print could go another day. */}
      <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
        <p className="flex items-center gap-2 rounded-md border border-foreground/60 bg-background px-3 py-2.5 text-sm font-medium leading-snug">
          <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <span className="min-w-0 text-balance">{t.page}</span>
        </p>
        <p className="flex items-center gap-2 rounded-md border border-dashed border-muted-foreground px-3 py-2.5 text-xs leading-snug text-muted-foreground">
          <FileText className="size-4 shrink-0" aria-hidden />
          <span className="min-w-0 text-balance">{t.later}</span>
        </p>
      </div>
      <Step className="max-md:w-1/2" />
      <ul className="divide-y rounded-md border bg-background">
        {outcomes.map(({ icon: Icon, title, note }) => (
          <li key={title} className="flex items-center gap-2.5 px-3 py-2">
            <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <p className="min-w-0 leading-snug max-md:flex max-md:flex-1 max-md:items-baseline max-md:justify-between max-md:gap-3">
              <span className="block text-sm font-medium">{title}</span>
              <span className="block text-xs text-balance max-md:text-right">{note}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
});
