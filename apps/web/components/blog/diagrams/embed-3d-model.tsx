import {
  ArrowDown,
  ArrowRight,
  Box,
  Code,
  FileText,
  Image as ImageIcon,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { defineDiagram, LINE, SHAPE, SOFT } from './kit';

// Guide: embed-3d-model.

type Request = { title: string; note: string };

type Copy = {
  opening: string;
  near: string;
  scroll: string;
  page: Request;
  script: Request;
  poster: Request;
  glb: Request;
  never: string;
};

const COPY: { en: Copy } & Partial<Record<string, Copy>> = {
  en: {
    opening: 'When the page opens',
    near: 'When the visitor gets near the viewer',
    scroll: 'The visitor scrolls down',
    page: { title: 'The page', note: 'HTML' },
    script: { title: 'Viewer script', note: 'The code that draws the 3D' },
    poster: { title: 'Poster', note: 'A still picture' },
    glb: { title: 'GLB', note: 'The 3D model' },
    never: 'If they never get that far, the browser doesn’t ask for it',
  },
  es: {
    opening: 'Al abrir la página',
    near: 'Al acercarse al visor',
    scroll: 'El visitante baja por la página',
    page: { title: 'La página', note: 'HTML' },
    script: { title: 'Script del visor', note: 'El código que dibuja el 3D' },
    poster: { title: 'Imagen de espera', note: 'Una imagen fija del modelo' },
    glb: { title: 'GLB', note: 'El modelo 3D' },
    never: 'Si no llega hasta ahí, el navegador no lo pide',
  },
  de: {
    opening: 'Beim Öffnen der Seite',
    near: 'Erst in der Nähe des Viewers',
    scroll: 'Der Besucher scrollt nach unten',
    page: { title: 'Die Seite', note: 'HTML' },
    script: { title: 'Viewer-Skript', note: 'Der Code, der das Modell anzeigt' },
    poster: { title: 'Poster', note: 'Ein Standbild' },
    glb: { title: 'GLB', note: 'Das 3D-Modell' },
    never: 'Kommt er nie so weit, lädt der Browser die GLB nicht',
  },
  fr: {
    opening: 'À l’ouverture de la page',
    near: 'À l’approche de la visionneuse',
    scroll: 'Le visiteur fait défiler la page',
    page: { title: 'La page', note: 'HTML' },
    script: { title: 'Script de la visionneuse', note: 'Le code qui dessine la 3D' },
    poster: { title: 'Image d’attente', note: 'Une image fixe du modèle' },
    glb: { title: 'GLB', note: 'Le modèle 3D' },
    never: 'S’il ne va pas jusque-là, le navigateur ne demande pas le GLB',
  },
  it: {
    opening: 'All’apertura della pagina',
    near: 'Quando si avvicina al visualizzatore',
    scroll: 'Il visitatore scorre la pagina',
    page: { title: 'La pagina', note: 'HTML' },
    script: { title: 'Script del visualizzatore', note: 'Il codice che disegna il 3D' },
    poster: { title: 'Poster', note: 'Un’immagine fissa' },
    glb: { title: 'GLB', note: 'Il modello 3D' },
    never: 'Se non arriva fin lì, il browser non lo richiede',
  },
  pt: {
    opening: 'Ao abrir a página',
    near: 'Ao chegar perto do visualizador',
    scroll: 'O visitante desce pela página',
    page: { title: 'A página', note: 'HTML' },
    script: { title: 'Script do visualizador', note: 'O código que desenha o 3D' },
    poster: { title: 'Poster', note: 'Uma imagem fixa' },
    glb: { title: 'GLB', note: 'O modelo 3D' },
    never: 'Se não chegar até lá, o navegador não o pede',
  },
};

/** A long page with the visitor's screen over it: at the top, or down by the viewer. */
function PageArt({ isNear }: { isNear: boolean }) {
  const screen = isNear ? 84 : 8;
  return (
    <svg viewBox="0 0 120 204" className="h-auto w-22 shrink-0 sm:w-26" aria-hidden>
      <rect x="20" y="4" width="80" height="196" rx="3" className={SOFT} strokeWidth="1.5" />
      <path
        d="M30 28 h44 M30 40 h60 M30 50 h54 M30 60 h60 M30 82 h36 M30 94 h60 M30 104 h50 M30 114 h58 M30 180 h60 M30 190 h40"
        className={SOFT}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        x="30"
        y="126"
        width="60"
        height="42"
        rx="2"
        className={isNear ? SHAPE : 'fill-muted stroke-muted-foreground'}
        strokeWidth="2"
      />
      {isNear ? (
        <path
          d="M60 132 L74 139 V154 L60 162 L46 154 V139 Z M46 139 L60 147 L74 139 M60 147 V162"
          className={LINE}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : (
        <g className={SOFT} strokeWidth="2" strokeLinejoin="round">
          <path d="M36 162 L50 144 L60 155 L67 148 L84 162" />
          <circle cx="73" cy="137" r="4" />
        </g>
      )}
      <rect
        x="8"
        y={screen}
        width="104"
        height="64"
        rx="5"
        className="fill-foreground/10 stroke-foreground"
        strokeWidth="3"
      />
      <path d={`M8 ${screen + 11} h104`} className={LINE} strokeWidth="1.5" />
    </svg>
  );
}

function RequestRow({
  step,
  icon: Icon,
  request,
  isLate = false,
}: {
  step: number;
  icon: LucideIcon;
  request: Request;
  isLate?: boolean;
}) {
  return (
    <li
      value={step}
      className={cn(
        'flex items-center gap-2.5 rounded-md px-3 py-2',
        isLate ? 'bg-foreground text-background' : 'border bg-background',
      )}
    >
      <span
        className={cn(
          'font-mono text-xs tabular-nums',
          isLate ? 'text-background' : 'text-muted-foreground',
        )}
      >
        {step}
      </span>
      <span className="min-w-0 flex-1 leading-snug">
        <span className="block text-sm font-medium text-balance">{request.title}</span>
        <span className={cn('block text-xs text-balance', !isLate && 'text-muted-foreground')}>
          {request.note}
        </span>
      </span>
      <Icon className="size-4 shrink-0" aria-hidden />
    </li>
  );
}

/** What the browser asks for and when, with a lazy viewer: three files at once, the GLB later. */
export const embedRequestOrder = defineDiagram(COPY, function EmbedRequestOrder({ t }) {
  return (
    <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_6.5rem_minmax(0,1fr)] md:gap-2">
      <section>
        <p className="text-sm font-medium text-balance md:min-h-10 lg:min-h-0">{t.opening}</p>
        <div className="mt-2.5 flex items-center gap-3">
          <PageArt isNear={false} />
          <ol className="min-w-0 flex-1 space-y-2">
            <RequestRow step={1} icon={FileText} request={t.page} />
            <RequestRow step={2} icon={Code} request={t.script} />
            <RequestRow step={3} icon={ImageIcon} request={t.poster} />
          </ol>
        </div>
      </section>
      {/* The gap in time between the two moments: a dashed rule that the scroll crosses. */}
      <div className="flex items-center gap-2.5 text-xs text-muted-foreground md:flex-col md:justify-center md:text-center">
        <span className="h-px flex-1 border-t border-dashed border-muted-foreground md:h-auto md:w-px md:border-t-0 md:border-l" />
        <ArrowDown className="size-4 shrink-0 text-foreground md:hidden" aria-hidden />
        <span className="text-balance">{t.scroll}</span>
        <ArrowRight className="hidden size-4 shrink-0 text-foreground md:block" aria-hidden />
        <span className="h-px flex-1 border-t border-dashed border-muted-foreground md:h-auto md:w-px md:border-t-0 md:border-l" />
      </div>
      <section>
        <p className="text-sm font-medium text-balance md:min-h-10 lg:min-h-0">{t.near}</p>
        <div className="mt-2.5 flex items-center gap-3">
          <PageArt isNear />
          <div className="min-w-0 flex-1">
            <ol start={4}>
              <RequestRow step={4} icon={Box} request={t.glb} isLate />
            </ol>
            <p className="mt-2 text-xs leading-snug text-balance text-muted-foreground">
              {t.never}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
});
