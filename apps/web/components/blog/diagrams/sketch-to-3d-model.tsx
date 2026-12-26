import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { defineDiagram, Tag } from './kit';

// Guide: sketch-to-3d-model.

type Route = { title: string; tools: string; need: string; get: string };
type Copy = {
  start: string;
  exact: string;
  model: string;
  yes: string;
  no: string;
  need: string;
  get: string;
  cad: Route;
  trace: Route;
  ai: Route;
};

const COPY: Record<'en' | 'es' | 'de' | 'fr' | 'it' | 'pt', Copy> = {
  en: {
    start: 'Your drawing',
    exact: 'Will someone build from this file, or must every measurement be exact?',
    model: 'Can you model in 3D, or do you want to learn?',
    yes: 'Yes',
    no: 'No',
    need: 'You need',
    get: 'You get',
    cad: {
      title: 'Draw it in CAD',
      tools: 'Fusion, FreeCAD',
      need: 'The written measurements, typed one by one',
      get: 'Exactly the dimensions you typed',
    },
    trace: {
      title: 'Trace it',
      tools: 'Blender, SketchUp',
      need: 'Straight front and side views',
      get: 'A clean model that you control',
    },
    ai: {
      title: 'Use AI',
      tools: 'Easy Render',
      need: 'A three-quarter view',
      get: 'A textured model to show or see in your room',
    },
  },
  es: {
    start: 'Tu dibujo',
    exact: '¿Alguien va a fabricar con este archivo o necesitas medidas exactas?',
    model: '¿Sabes modelar en 3D o quieres aprender?',
    yes: 'Sí',
    no: 'No',
    need: 'Necesitas',
    get: 'Consigues',
    cad: {
      title: 'Dibújalo en CAD',
      tools: 'Fusion, FreeCAD',
      need: 'Las medidas del dibujo, escritas una a una',
      get: 'Justo las medidas que has escrito',
    },
    trace: {
      title: 'Cálcalo',
      tools: 'Blender, SketchUp',
      need: 'Dibujos de frente y de lado, sin perspectiva',
      get: 'Un modelo limpio que controlas tú',
    },
    ai: {
      title: 'Usa IA',
      tools: 'Easy Render',
      need: 'Una vista de tres cuartos',
      get: 'Un modelo con texturas para enseñar o ver en casa',
    },
  },
  de: {
    start: 'Deine Zeichnung',
    exact: 'Baut jemand nach dieser Datei, oder muss jedes Maß exakt stimmen?',
    model: 'Kannst du in 3D modellieren, oder willst du es lernen?',
    yes: 'Ja',
    no: 'Nein',
    need: 'Du brauchst',
    get: 'Du bekommst',
    cad: {
      title: 'In CAD zeichnen',
      tools: 'Fusion, FreeCAD',
      need: 'Die Maße aus der Zeichnung, einzeln eingetippt',
      get: 'Genau die Maße, die du eingetippt hast',
    },
    trace: {
      title: 'Nachzeichnen',
      tools: 'Blender, SketchUp',
      need: 'Gerade Vorder- und Seitenansicht',
      get: 'Ein sauberes Modell, das du im Griff hast',
    },
    ai: {
      title: 'KI nutzen',
      tools: 'Easy Render',
      need: 'Eine Dreiviertelansicht',
      get: 'Ein Modell mit Texturen, zum Zeigen oder zum Ansehen im Raum',
    },
  },
  fr: {
    start: 'Ton dessin',
    exact:
      'Quelqu’un va-t-il fabriquer à partir de ce fichier, ou chaque cote doit-elle être exacte ?',
    model: 'Sais-tu modéliser en 3D, ou veux-tu apprendre ?',
    yes: 'Oui',
    no: 'Non',
    need: 'Il te faut',
    get: 'Tu obtiens',
    cad: {
      title: 'Dessine en CAO',
      tools: 'Fusion, FreeCAD',
      need: 'Les cotes écrites, saisies une par une',
      get: 'Exactement les cotes que tu as saisies',
    },
    trace: {
      title: 'Décalque-le',
      tools: 'Blender, SketchUp',
      need: 'Vues de face et de côté, sans perspective',
      get: 'Un modèle propre que tu maîtrises',
    },
    ai: {
      title: 'Utilise l’IA',
      tools: 'Easy Render',
      need: 'Une vue de trois quarts',
      get: 'Un modèle avec ses matières, à montrer ou à voir chez toi',
    },
  },
  it: {
    start: 'Il tuo disegno',
    exact: 'Qualcuno costruirà il mobile da questo file, o ogni misura deve essere esatta?',
    model: 'Sai modellare in 3D, o vuoi imparare?',
    yes: 'Sì',
    no: 'No',
    need: 'Cosa serve',
    get: 'Cosa ottieni',
    cad: {
      title: 'Disegnalo in CAD',
      tools: 'Fusion, FreeCAD',
      need: 'Le misure scritte, digitate una per una',
      get: 'Esattamente le misure che hai digitato',
    },
    trace: {
      title: 'Ricalcalo',
      tools: 'Blender, SketchUp',
      need: 'Una vista frontale e una laterale',
      get: 'Un modello pulito che controlli tu',
    },
    ai: {
      title: 'Usa l’IA',
      tools: 'Easy Render',
      need: 'Una vista di tre quarti',
      get: 'Un modello con texture, da mostrare o vedere a casa tua',
    },
  },
  pt: {
    start: 'O teu desenho',
    exact: 'Alguém vai construir a peça a partir deste ficheiro, ou as medidas têm de ser exatas?',
    model: 'Sabes modelar em 3D, ou queres aprender?',
    yes: 'Sim',
    no: 'Não',
    need: 'Precisas de',
    get: 'Obténs',
    cad: {
      title: 'Desenha em CAD',
      tools: 'Fusion, FreeCAD',
      need: 'As medidas do desenho, escritas uma a uma',
      get: 'Exatamente as medidas que escreveste',
    },
    trace: {
      title: 'Decalca o desenho',
      tools: 'Blender, SketchUp',
      need: 'Vistas de frente e de lado, sem perspetiva',
      get: 'Um modelo limpo que controlas tu',
    },
    ai: {
      title: 'Usa IA',
      tools: 'Easy Render',
      need: 'Uma vista a três quartos',
      get: 'Um modelo com texturas para mostrar ou ver em tua casa',
    },
  },
};

// The side table of the guide, 50 × 55 cm, seen straight from the front at 1.5 units per centimetre.
const FRONT = [
  { name: 'top', x: 32, y: 26, width: 75, height: 4.5 },
  { name: 'left leg', x: 33.5, y: 30.5, width: 6, height: 78 },
  { name: 'right leg', x: 99.5, y: 30.5, width: 6, height: 78 },
  { name: 'shelf', x: 39.5, y: 81.5, width: 60, height: 3 },
];

/** CAD: the front view with its two measurements written on it. */
function CadArt() {
  return (
    <>
      <g className="fill-none stroke-foreground" strokeWidth="1.5">
        {FRONT.map(({ name, ...box }) => (
          <rect key={name} {...box} />
        ))}
      </g>
      <g className="stroke-muted-foreground" strokeWidth="1">
        <path d="M32 22V8M107 22V8M28 26H12M28 108.5H12" />
        <path d="M32 12H57M82 12H107M16 26V57M16 77V108.5" />
      </g>
      <path
        className="fill-muted-foreground"
        d="M32 12l6-2.4v4.8zM107 12l-6-2.4v4.8zM16 26l-2.4 6h4.8zM16 108.5l-2.4-6h4.8z"
      />
      <g className="fill-foreground font-mono" fontSize="12" textAnchor="middle">
        <text x="69.5" y="16">
          50
        </text>
        <text x="16" y="71">
          55
        </text>
      </g>
    </>
  );
}

/** Tracing: two boxes already laid over the drawing, which is still dashed where nothing is built. */
function TraceArt() {
  return (
    <>
      <rect x="20" y="12" width="99" height="108" rx="2" className="fill-muted stroke-border" />
      {FRONT.map(({ name, ...box }) => {
        const isBuilt = name === 'top' || name === 'left leg';
        return (
          <rect
            key={name}
            {...box}
            strokeWidth="1.5"
            strokeDasharray={isBuilt ? undefined : '3 2.5'}
            className={
              isBuilt ? 'fill-foreground stroke-foreground' : 'fill-none stroke-foreground'
            }
          />
        );
      })}
      <g className="fill-background stroke-foreground" strokeWidth="1.25">
        <rect x="33.5" y="27.5" width="6" height="6" />
        <rect x="33.5" y="105.5" width="6" height="6" />
      </g>
    </>
  );
}

// The same table at three-quarters, projected from its measurements and listed from back to front.
const SOLID = [
  { tone: 'front', points: '50.2,78.1 54.3,79.4 53.6,13.7 49.1,12.9' },
  { tone: 'side', points: '54.3,79.4 57.4,77.6 56.9,12.5 53.6,13.7' },
  { tone: 'top', points: '27.6,71.1 75.9,86.4 100.2,70.5 54.1,57.8' },
  { tone: 'front', points: '27.8,73.7 75.9,89.2 75.9,86.4 27.6,71.1' },
  { tone: 'side', points: '75.9,89.2 100.1,73.1 100.2,70.5 75.9,86.4' },
  { tone: 'front', points: '20.6,94.9 24.9,96.5 21.5,24.9 16.9,23.8' },
  { tone: 'side', points: '24.9,96.5 28.6,94.3 25.6,23.4 21.5,24.9' },
  { tone: 'front', points: '99.2,93.7 104.2,95.2 107.6,24 102.2,23' },
  { tone: 'side', points: '104.2,95.2 107,93.1 110.6,22.6 107.6,24' },
  { tone: 'front', points: '72.1,114 77.3,115.9 78.6,37.8 72.8,36.5' },
  { tone: 'side', points: '77.3,115.9 80.8,113.3 82.3,36 78.6,37.8' },
  { tone: 'top', points: '14.4,19.5 79.1,33.6 112.9,18.1 52.2,7.2' },
  { tone: 'front', points: '14.7,23.9 79,38.6 79.1,33.6 14.4,19.5' },
  { tone: 'side', points: '79,38.6 112.7,22.5 112.9,18.1 79.1,33.6' },
] as const;
const TONES = {
  top: 'fill-foreground',
  front: 'fill-muted-foreground',
  side: 'fill-muted', // not border, which is see-through
} as const;

/** AI: the whole table at once, as a shaded solid. */
function SolidArt() {
  return (
    <g transform="translate(5 2)">
      {SOLID.map(({ tone, points }) => (
        <polygon
          key={points}
          points={points}
          strokeWidth=".6"
          strokeLinejoin="round"
          className={cn(TONES[tone], 'stroke-background')}
        />
      ))}
    </g>
  );
}

const LINE = 'absolute bg-muted-foreground';

/** Where a branch ends: the route, its programs, what goes in and what comes out. */
function RouteCard({
  route,
  art,
  need,
  get,
}: {
  route: Route;
  art: ReactNode;
  need: string;
  get: string;
}) {
  return (
    <div className="flex-1 overflow-hidden rounded-md border bg-background">
      <div className="flex items-center gap-3 border-b px-3 py-2.5 md:flex-col-reverse md:items-stretch md:gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-base leading-snug font-medium text-balance">{route.title}</p>
          <p className="text-xs text-muted-foreground">{route.tools}</p>
        </div>
        <svg viewBox="0 0 128 124" className="h-auto w-28 shrink-0 md:mx-auto md:w-36" aria-hidden>
          {art}
        </svg>
      </div>
      <dl className="grid gap-2 px-3 py-2.5 text-xs leading-snug">
        {[
          { term: need, text: route.need },
          { term: get, text: route.get },
        ].map(({ term, text }) => (
          <div key={term}>
            <dt className="text-muted-foreground">{term}</dt>
            <dd className="text-pretty">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** A question on the line: the line forks below it. */
function Question({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-md border border-foreground/60 bg-card px-3 py-2.5 text-sm leading-snug font-medium text-balance md:flex md:flex-1 md:items-center">
      {children}
    </p>
  );
}

/**
 * One line leaves the drawing and passes two questions. A yes turns off to a route; a no goes on,
 * and the end of the line is AI. Down the left on a phone, across the top from md.
 */
export const sketchRoute = defineDiagram(COPY, function SketchRoute({ t }) {
  const stops = [
    { question: t.exact, answer: t.yes, route: t.cad, art: <CadArt /> },
    { question: t.model, answer: t.yes, route: t.trace, art: <TraceArt /> },
    { question: null, answer: t.no, route: t.ai, art: <SolidArt /> },
  ];
  return (
    <div>
      <p className="w-fit rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background">
        {t.start}
      </p>
      <ol className="md:grid md:grid-cols-3 md:gap-x-12">
        {stops.map(({ question, answer, route, art }, index) => (
          <li key={route.title} className="relative pt-4 md:flex md:flex-col">
            {/* The line itself: down the left edge on a phone. */}
            <span className={cn(LINE, 'top-0 left-3 h-4 w-px md:hidden')} aria-hidden />
            {question ? (
              <>
                {index === 0 && (
                  <span className={cn(LINE, 'top-0 left-3 hidden h-4 w-px md:block')} aria-hidden />
                )}
                <div className="relative md:flex md:min-h-28 md:flex-col">
                  <Question>{question}</Question>
                  {/* No: on to the next stop, across the gap between two columns. */}
                  <span className="absolute top-1/2 left-full hidden w-12 -translate-y-1/2 items-center justify-center md:flex">
                    <span className={cn(LINE, 'inset-x-0 top-1/2 h-px')} aria-hidden />
                    <Tag className="relative px-1">{t.no}</Tag>
                  </span>
                </div>
                <div className="relative pt-3 pl-9 md:flex md:flex-1 md:flex-col md:p-0 md:pt-10">
                  <span className={cn(LINE, 'top-0 left-3 h-full w-px md:hidden')} aria-hidden />
                  <span className={cn(LINE, 'top-7 left-3 h-px w-6 md:hidden')} aria-hidden />
                  <span
                    className={cn(LINE, 'top-0 left-1/2 hidden h-10 w-px md:block')}
                    aria-hidden
                  />
                  <Tag className="relative mb-2 md:absolute md:top-2 md:left-1/2 md:mb-0 md:-translate-x-1/2">
                    {answer}
                  </Tag>
                  <RouteCard route={route} art={art} need={t.need} get={t.get} />
                </div>
                {/* On a phone the no sits on the line, below the route it passed. */}
                <div className="relative h-9 md:hidden">
                  <span className={cn(LINE, 'top-0 left-3 h-full w-px')} aria-hidden />
                  <Tag className="absolute top-2.5 left-0 px-1">{t.no}</Tag>
                </div>
              </>
            ) : (
              <>
                <div className="relative hidden min-h-28 md:block" aria-hidden>
                  <span className={cn(LINE, 'top-1/2 left-0 h-px w-1/2')} />
                  <span className={cn(LINE, 'top-1/2 left-1/2 h-1/2 w-px')} />
                </div>
                <div className="relative md:flex md:flex-1 md:flex-col md:pt-10">
                  <span
                    className={cn(LINE, 'top-0 left-1/2 hidden h-10 w-px md:block')}
                    aria-hidden
                  />
                  <RouteCard route={route} art={art} need={t.need} get={t.get} />
                </div>
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
});
