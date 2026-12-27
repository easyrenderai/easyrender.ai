import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { defineDiagram, LINE, SHAPE, SOFT } from './kit';

// Guide: chatgpt-3d-model.

type Route = { title: string; result: string; next: string };

type Copy = {
  request: string;
  lead: string;
  hold: string;
  code: Route;
  picture: Route;
  tool: Route;
};

const COPY: { en: Copy } & Partial<Record<string, Copy>> = {
  en: {
    request: 'You ask for a 3D model',
    lead: 'The assistant can answer in three ways',
    hold: 'You end up with',
    code: { title: 'Writes code', result: 'A script', next: 'Run it and it builds a 3D file' },
    picture: {
      title: 'Draws a reference picture',
      result: 'A flat picture',
      next: 'It still needs a 3D tool',
    },
    tool: {
      title: 'Calls a connected 3D tool',
      result: 'A 3D file',
      next: 'Open it, turn it and check it',
    },
  },
  es: {
    request: 'Pides un modelo 3D',
    lead: 'El asistente puede responder de tres formas',
    hold: 'Al final tienes',
    code: {
      title: 'Escribe código',
      result: 'Un script',
      next: 'Al ejecutarlo, crea un archivo 3D',
    },
    picture: {
      title: 'Dibuja una imagen de referencia',
      result: 'Una imagen plana',
      next: 'Aún necesita una herramienta 3D',
    },
    tool: {
      title: 'Usa una herramienta 3D conectada',
      result: 'Un archivo 3D',
      next: 'Ábrelo, gíralo y revísalo',
    },
  },
  de: {
    request: 'Du bittest um ein 3D-Modell',
    lead: 'Der Assistent kann auf drei Arten antworten',
    hold: 'Am Ende hast du',
    code: {
      title: 'Schreibt Code',
      result: 'Ein Skript',
      next: 'Beim Ausführen entsteht eine 3D-Datei',
    },
    picture: {
      title: 'Zeichnet ein Referenzbild',
      result: 'Ein flaches Bild',
      next: 'Fürs Modell fehlt noch ein 3D-Tool',
    },
    tool: {
      title: 'Nutzt ein verbundenes 3D-Tool',
      result: 'Eine 3D-Datei',
      next: 'Öffne sie, dreh sie, prüf sie',
    },
  },
  fr: {
    request: 'Tu demandes un modèle 3D',
    lead: 'L’assistant peut répondre de trois façons',
    hold: 'Tu obtiens',
    code: {
      title: 'Écrit du code',
      result: 'Un script',
      next: 'Lance-le pour créer le fichier 3D',
    },
    picture: {
      title: 'Dessine une image de référence',
      result: 'Une image plate',
      next: 'Il lui faut encore un outil 3D',
    },
    tool: {
      title: 'Utilise un outil 3D connecté',
      result: 'Un fichier 3D',
      next: 'Ouvre-le, tourne-le et vérifie-le',
    },
  },
  it: {
    request: 'Chiedi un modello 3D',
    lead: 'L’assistente può rispondere in tre modi',
    hold: 'Alla fine hai',
    code: { title: 'Scrive codice', result: 'Uno script', next: 'Se lo esegui, crea un file 3D' },
    picture: {
      title: 'Disegna un’immagine di riferimento',
      result: 'Un’immagine piatta',
      next: 'Le serve ancora uno strumento 3D',
    },
    tool: {
      title: 'Usa uno strumento 3D collegato',
      result: 'Un file 3D',
      next: 'Aprilo, ruotalo e controllalo',
    },
  },
  pt: {
    request: 'Pedes um modelo 3D',
    lead: 'O assistente pode responder de três formas',
    hold: 'Ficas com',
    code: {
      title: 'Escreve código',
      result: 'Um script',
      next: 'Executa-o e ele cria um ficheiro 3D',
    },
    picture: {
      title: 'Desenha uma imagem de referência',
      result: 'Uma imagem plana',
      next: 'Ainda precisa de uma ferramenta 3D',
    },
    tool: {
      title: 'Usa uma ferramenta 3D ligada',
      result: 'Um ficheiro 3D',
      next: 'Abre-o, roda-o e verifica-o',
    },
  },
};

// The same stool in every drawing: as lines of code, flat inside a frame, and as a mesh.
const LEGS = 'M66 46 L56 88 M94 46 L104 88 M80 48 L80 80';

/** Lines of code, with the stool they would build still dashed. */
function ScriptArt() {
  return (
    <>
      <rect x="14" y="16" width="68" height="78" rx="5" className={SHAPE} strokeWidth="2" />
      <path
        d="M24 31 h26 M24 43 h44 M32 55 h34 M32 67 h22 M24 79 h36"
        className={LINE}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g transform="translate(38 0)" className={SOFT} strokeWidth="2" strokeDasharray="3 4">
        <ellipse cx="80" cy="42" rx="26" ry="8" />
        <path d={LEGS} />
      </g>
    </>
  );
}

/** A picture of the stool: a flat silhouette in a frame. */
function PictureArt() {
  return (
    <>
      <rect x="28" y="14" width="104" height="84" rx="3" className={SHAPE} strokeWidth="2" />
      <rect x="36" y="22" width="88" height="68" className={SOFT} strokeWidth="1" />
      <g className="fill-muted-foreground stroke-muted-foreground">
        <rect x="56" y="36" width="48" height="8" rx="2" />
        <path d="M65 44 L58 82 M95 44 L102 82 M80 44 L80 82" strokeWidth="5" />
      </g>
    </>
  );
}

/** The stool as a mesh, with the ring of a viewer that turns it. */
function ModelArt() {
  return (
    <>
      <path d="M36 76 A46 14 0 1 0 124 76" className={SOFT} strokeWidth="2" />
      <path d="M118 84 L124.5 75 L131 84" className={SOFT} strokeWidth="2" />
      <path d={LEGS} className={LINE} strokeWidth="6" strokeLinecap="round" />
      <path d="M50 30 v9 a30 10 0 0 0 60 0 v-9" className={SHAPE} strokeWidth="2" />
      <ellipse cx="80" cy="30" rx="30" ry="10" className={SHAPE} strokeWidth="2" />
      <path
        d="M50 30 h60 M80 20 v20 M59 23 L101 37 M101 23 L59 37 M80 40 v9 M59 37 v9 M101 37 v9"
        className={LINE}
        strokeWidth="1"
      />
    </>
  );
}

/** One request, three routes, and what the reader holds at the end of each. */
export const assistant3dRoutes = defineDiagram(COPY, function Assistant3dRoutes({ t }) {
  const routes: { route: Route; art: ReactNode }[] = [
    { route: t.code, art: <ScriptArt /> },
    { route: t.picture, art: <PictureArt /> },
    { route: t.tool, art: <ModelArt /> },
  ];
  return (
    <div>
      {/* The request, drawn as the message that starts it all. */}
      <p className="relative mx-auto w-fit rounded-2xl rounded-bl-none bg-foreground px-4 py-2.5 text-sm font-medium text-background">
        {t.request}
      </p>
      <p className="mt-2 text-center text-xs text-muted-foreground">{t.lead}</p>
      <ol className="mt-3 md:mt-2 md:grid md:grid-cols-3">
        {routes.map(({ route, art }, index) => {
          const isLast = index === routes.length - 1;
          return (
            <li
              key={route.title}
              className="relative pb-4 pl-6 last:pb-0 md:flex md:flex-col md:p-0"
            >
              {/* The branches: a trunk down the left on a phone, a bar across the top from md. */}
              <span
                className={cn(
                  'absolute top-0 left-1.5 w-px bg-muted-foreground md:hidden',
                  isLast ? 'h-5' : 'h-full',
                )}
                aria-hidden
              />
              <span
                className="absolute top-5 left-1.5 h-px w-4.5 bg-muted-foreground md:hidden"
                aria-hidden
              />
              <span className="relative hidden h-6 md:block" aria-hidden>
                <span
                  className={cn(
                    'absolute top-0 h-px bg-muted-foreground',
                    index === 0 ? 'left-1/2' : 'left-0',
                    isLast ? 'right-1/2' : 'right-0',
                  )}
                />
                <span className="absolute top-0 left-1/2 h-full w-px bg-muted-foreground" />
              </span>
              <div className="overflow-hidden rounded-md border bg-background md:mx-2 md:flex md:flex-1 md:flex-col">
                <p className="px-3 pt-2.5 text-sm font-medium leading-snug text-balance md:flex md:min-h-14 md:items-center md:justify-center md:py-2 md:text-center">
                  {route.title}
                </p>
                <div className="flex items-center gap-3 px-3 py-2.5 md:flex-1 md:flex-col md:items-stretch md:gap-0 md:p-0">
                  <svg
                    viewBox="0 0 160 110"
                    className="h-auto w-28 shrink-0 md:mx-auto md:mb-3 md:w-44"
                    aria-hidden
                  >
                    {art}
                  </svg>
                  <div className="min-w-0 md:flex-1 md:border-t md:px-3 md:py-2.5">
                    <p className="text-xs text-muted-foreground">{t.hold}</p>
                    <p className="text-sm font-medium leading-snug">{route.result}</p>
                    <p className="mt-1 text-xs leading-snug text-pretty">{route.next}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
