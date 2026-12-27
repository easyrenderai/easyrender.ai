import { Unlink } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { defineDiagram } from './kit';

// Guide: obj-file.

type Copy = {
  shape: string;
  shapeSays: string;
  materials: string;
  materialsSay: string;
  picture: string;
  broken: string;
  grey: { title: string; note: string };
  pink: { title: string; note: string };
};

const COPY: Record<'en' | 'es' | 'de' | 'fr' | 'it' | 'pt', Copy> = {
  en: {
    shape: 'The shape',
    shapeSays: '“My materials are in this file”',
    materials: 'The materials',
    materialsSay: '“My colour picture is this one”',
    picture: 'The colour picture',
    broken: 'If this link breaks',
    grey: { title: 'Grey or white', note: 'The whole shape, in the program’s own colour' },
    pink: {
      title: 'Bright pink in Blender',
      note: 'Other programs show another colour',
    },
  },
  es: {
    shape: 'La forma',
    shapeSays: '«Mis materiales están en este archivo»',
    materials: 'Los materiales',
    materialsSay: '«Mi imagen de color es esta»',
    picture: 'La imagen de color',
    broken: 'Si se rompe este enlace',
    grey: { title: 'Gris o blanco', note: 'La forma completa, con el color del programa' },
    pink: {
      title: 'Rosa fucsia en Blender',
      note: 'En otros programas sale de otro color',
    },
  },
  de: {
    shape: 'Die Form',
    shapeSays: '„Meine Materialien stehen in dieser Datei“',
    materials: 'Die Materialien',
    materialsSay: '„Mein Farbbild ist dieses hier“',
    picture: 'Das Farbbild',
    broken: 'Wenn diese Verbindung abreißt',
    grey: { title: 'Grau oder weiß', note: 'Die ganze Form, in der Farbe des Programms' },
    pink: {
      title: 'Knallpink in Blender',
      note: 'Andere Programme zeigen eine andere Farbe',
    },
  },
  fr: {
    shape: 'La forme',
    shapeSays: '« Mes matériaux sont dans ce fichier »',
    materials: 'Les matériaux',
    materialsSay: '« Ma texture de couleur, c’est celle-ci »',
    picture: 'La texture de couleur',
    broken: 'Si ce lien est cassé',
    grey: {
      title: 'Gris ou blanc',
      note: 'La forme entière, dans le gris ou le blanc du logiciel',
    },
    pink: {
      title: 'Rose vif dans Blender',
      note: 'D’autres logiciels affichent une autre couleur',
    },
  },
  it: {
    shape: 'La forma',
    shapeSays: '«I miei materiali sono in questo file»',
    materials: 'I materiali',
    materialsSay: '«L’immagine del colore è questa»',
    picture: 'L’immagine del colore',
    broken: 'Se questo collegamento si rompe',
    grey: { title: 'Grigio o bianco', note: 'La forma intera, nel colore del programma' },
    pink: {
      title: 'Rosa acceso in Blender',
      note: 'Altri programmi mostrano un altro colore',
    },
  },
  pt: {
    shape: 'A forma',
    shapeSays: '«Os meus materiais estão neste ficheiro»',
    materials: 'Os materiais',
    materialsSay: '«A minha imagem de cor é esta»',
    picture: 'A imagem de cor',
    broken: 'Se esta ligação falhar',
    grey: { title: 'Cinzento ou branco', note: 'A forma completa, na cor do programa' },
    pink: {
      title: 'Cor-de-rosa vivo no Blender',
      note: 'Outros programas mostram outra cor',
    },
  },
};

const MTL = 'table.mtl';
const PICTURE = 'table-color.png';

/** A file name that one file calls and the next one wears: the same mark in both places. */
function Name({ children }: { children: string }) {
  return (
    <span className="rounded-sm bg-foreground px-1.5 py-0.5 font-medium whitespace-nowrap text-background">
      {children}
    </span>
  );
}

/** A file, as an open sheet: its name on the tab, what it holds, and a few of its lines. */
function Sheet({
  tab,
  title,
  className,
  isLinked = false,
  children,
}: {
  tab: ReactNode;
  title: string;
  /** Whether a line of this file calls the next one. */
  isLinked?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('relative flex min-w-0 flex-col', className)}>
      <div className="w-fit rounded-t-md border border-b-0 border-muted-foreground bg-background px-2 py-1.5 font-mono text-xs">
        {tab}
      </div>
      <div className="flex flex-1 flex-col rounded-md rounded-tl-none border border-muted-foreground bg-background p-3">
        <p className="mb-2.5 text-sm leading-tight font-medium">{title}</p>
        {children}
      </div>
      {isLinked && <LinkAcross />}
    </div>
  );
}

/** From the line that calls to the next file, across the gap, and down to what happens if it breaks. */
function LinkAcross() {
  return (
    <div className="absolute top-20 -bottom-14 left-full hidden w-8 md:block" aria-hidden>
      <svg
        viewBox="0 0 32 16"
        aria-hidden
        className="block w-8 fill-none stroke-foreground"
        strokeWidth="1.5"
      >
        <path d="M3 8h25M22 2.500 28 8l-6 5.500" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="absolute top-3.5 bottom-0 left-1/2 border-l border-dashed border-muted-foreground" />
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-card py-1">
        <Unlink className="size-4" />
      </span>
    </div>
  );
}

/** Lines of the file that the reader can skip. */
function Lines({ children }: { children: string[] }) {
  return (
    <div className="space-y-1 overflow-hidden font-mono text-xs whitespace-nowrap text-muted-foreground">
      {children.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  );
}

/** The one line that matters, and what it says in plain words. */
function CallLine({ word, name, says }: { word: string; name: string; says: string }) {
  return (
    <div className="my-2">
      <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-xs">
        {word} <Name>{name}</Name>
      </p>
      <p className="mt-1.5 text-xs leading-snug text-pretty">{says}</p>
    </div>
  );
}

/** The table with its shape and no surface: flat grey, or hatched for the pink that means "missing". */
function Table({ isPink = false }: { isPink?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 60"
      className={cn('h-auto w-14 shrink-0 stroke-foreground', !isPink && 'fill-muted-foreground')}
      fill={isPink ? 'url(#obj-links-pink)' : undefined}
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden
    >
      {isPink && (
        <pattern
          id="obj-links-pink"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path d="M0 0v4" strokeWidth="3.4" />
        </pattern>
      )}
      <path d="M34 18h5v32h-5z" />
      <path d="M10 18h15l1 36-17 1zM42 18h13l1 40-13-4z" />
      <path d="M3 11c0-4 13-7 29-7s29 3 29 7c0 5-13 8.500-29 8.500S3 16 3 11z" />
    </svg>
  );
}

/** What is on screen when the link above it breaks. The line runs on to the next file on a phone. */
function Broken({
  label,
  symptom,
  isPink,
  className,
}: {
  label: string;
  symptom: { title: string; note: string };
  isPink?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('flex gap-3 md:mt-14', className)}>
      <div className="flex w-6 shrink-0 flex-col items-center md:hidden" aria-hidden>
        <span className="w-px flex-1 bg-foreground" />
        <Unlink className="my-1 size-4 shrink-0" />
        <span className="w-px flex-1 bg-foreground" />
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-3 py-4 md:w-full md:items-start md:rounded-md md:border md:border-dashed md:border-muted-foreground md:p-3">
        <Table isPink={isPink} />
        <div className="min-w-0">
          <p className="text-xs leading-snug">{label}</p>
          <p className="mt-0.5 text-base leading-tight font-medium text-balance">{symptom.title}</p>
          <p className="mt-1 text-xs leading-snug text-pretty">{symptom.note}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Three files open side by side. Each link is a name: written on a line of one file and worn by the
 * next, with the same mark. Between two files, what is on screen when that name leads nowhere.
 */
export const objLinks = defineDiagram(COPY, function ObjLinks({ t }) {
  return (
    <div className="grid md:grid-cols-6 md:gap-x-8">
      <Sheet
        tab={<span className="px-0.5">table.obj</span>}
        title={t.shape}
        isLinked
        className="md:col-span-2 md:row-start-1"
      >
        <CallLine word="mtllib" name={MTL} says={t.shapeSays} />
        <Lines>
          {['v 0.2478 0.4761 -0.0243', 'v 0.2478 0.4780 -0.0225', 'f 1/1/1 2/2/1 3/3/1']}
        </Lines>
      </Sheet>
      <Broken label={t.broken} symptom={t.grey} className="md:col-span-3 md:row-start-2" />
      <Sheet
        tab={<Name>{MTL}</Name>}
        title={t.materials}
        isLinked
        className="md:col-span-2 md:row-start-1"
      >
        <CallLine word="map_Kd" name={PICTURE} says={t.materialsSay} />
        <Lines>{['newmtl Material_0', 'd 1.000000']}</Lines>
      </Sheet>
      <Broken label={t.broken} symptom={t.pink} isPink className="md:col-span-3 md:row-start-2" />
      <Sheet
        tab={<Name>{PICTURE}</Name>}
        title={t.picture}
        className="md:col-span-2 md:row-start-1"
      >
        <svg
          viewBox="0 0 160 84"
          className="h-24 w-full flex-1 rounded-sm bg-muted fill-none stroke-foreground md:h-auto"
          preserveAspectRatio="xMidYMid slice"
          strokeWidth="1.1"
          aria-hidden
        >
          <path d="M0 8c30 3 52-3 82 0s50 3 78-1M0 17c26 2 40-2 60 0 34 4 62-3 100 1M0 76c40-3 70 3 104 0 22-2 38 1 56 0" />
          <path d="M0 27c22 1 34-5 58-6 30-1 40 8 102 6M0 67c24 0 36 5 58 5 32 0 44-8 102-5" />
          <path d="M0 36c18 0 26-7 52-8 28 0 34 9 108 8M0 57c18 0 28 8 52 8 28 0 36-9 108-8" />
          <path d="M0 44c14 0 20-9 50-9s34 9 110 9M0 51c14 0 22 7 50 7s36-8 110-7" />
          <path d="M32 47c0-9 36-9 36 0s-36 8-36 0zM42 47c0-4 16-4 16 0s-16 4-16 0z" />
        </svg>
      </Sheet>
    </div>
  );
});
