import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { defineDiagram } from './kit';

// Guide: lidar-vs-photo.

type Zone = { when: string; method: string; get: string; note?: string };
type Copy = {
  here: string;
  textured: Zone;
  plain: Zone;
  noPro: { when: string; method: string };
  fine: Zone;
  away: Zone;
};

const COPY: Record<'en' | 'es' | 'de' | 'fr' | 'it' | 'pt', Copy> = {
  en: {
    here: 'You have it in front of you, and it is',
    textured: {
      when: 'Opaque, with grain or pattern',
      method: 'Many photos',
      get: 'A model with its real texture, from any camera',
      note: 'With an iPhone Pro, you can scan it too',
    },
    plain: {
      when: 'A room, or a large plain piece',
      method: 'Scan with LiDAR',
      get: 'The real size of the piece, or a plan of the room',
      note: 'You need an iPhone Pro (12 or later) or a recent iPad Pro',
    },
    noPro: { when: 'A plain piece, but no such device', method: 'One photo' },
    fine: {
      when: 'Shiny, see-through or very thin',
      method: 'A 3D artist, or one photo',
      get: 'A model to check against the real piece',
    },
    away: {
      when: 'You only have its picture: it is sold, in a catalogue or in another city',
      method: 'One photo',
      get: 'A model from the picture you already have, at the size you type in',
    },
  },
  es: {
    here: 'Lo que tienes delante es',
    textured: {
      when: 'Una pieza opaca, con veta o estampado',
      method: 'Muchas fotos',
      get: 'Un modelo con su textura real, y vale cualquier cámara',
      note: 'Con un iPhone Pro, también puedes escanearla',
    },
    plain: {
      when: 'Una habitación, o una pieza grande y lisa',
      method: 'Escanear con LiDAR',
      get: 'El tamaño real de la pieza, o el plano de la habitación',
      note: 'Necesitas un iPhone Pro (del 12 en adelante) o un iPad Pro reciente',
    },
    noPro: { when: 'Una pieza lisa, y no tienes un Pro', method: 'Una foto' },
    fine: {
      when: 'Una pieza brillante, transparente o muy fina',
      method: 'Un artista 3D, o una foto',
      get: 'Un modelo para comparar con la pieza real',
    },
    away: {
      when: 'Solo tienes su foto: está vendida, en un catálogo o en otra ciudad',
      method: 'Una foto',
      get: 'Un modelo a partir de la foto que ya tienes, con la medida que escribas',
    },
  },
  de: {
    here: 'Das hast du vor dir:',
    textured: {
      when: 'Ein Stück mit Maserung oder Muster, nicht durchsichtig',
      method: 'Viele Fotos',
      get: 'Ein Modell mit der echten Textur, jede Kamera reicht',
      note: 'Mit einem iPhone Pro kannst du es auch scannen',
    },
    plain: {
      when: 'Ein Raum oder ein großes Stück ohne Muster',
      method: 'Mit LiDAR scannen',
      get: 'Die echte Größe des Stücks oder ein Plan des Raums',
      note: 'Du brauchst ein iPhone Pro (ab dem 12 Pro) oder ein neueres iPad Pro',
    },
    noPro: { when: 'Ein Stück ohne Muster, aber kein Pro-Gerät', method: 'Ein Foto' },
    fine: {
      when: 'Etwas Glänzendes, Durchsichtiges oder sehr Dünnes',
      method: 'Ein 3D‑Artist oder ein Foto',
      get: 'Ein Modell, das du mit dem echten Stück vergleichst',
    },
    away: {
      when: 'Du hast nur ein Foto davon: Es ist verkauft, steht im Katalog oder in einer anderen Stadt',
      method: 'Ein Foto',
      get: 'Ein Modell aus dem Foto, das du schon hast, in der Größe, die du eingibst',
    },
  },
  fr: {
    here: 'Tu l’as devant toi, et c’est',
    textured: {
      when: 'Un objet opaque, avec un veinage ou un motif',
      method: 'Beaucoup de photos',
      get: 'Un modèle avec sa vraie texture, quel que soit l’appareil photo',
      note: 'Avec un iPhone Pro, tu peux aussi le scanner',
    },
    plain: {
      when: 'Une pièce de la maison, ou un grand meuble uni',
      method: 'Scan avec le LiDAR',
      get: 'Les vraies dimensions du meuble, ou le plan de la pièce',
      note: 'Il te faut un iPhone Pro (à partir du 12 Pro) ou un iPad Pro récent',
    },
    noPro: { when: 'Un meuble uni, mais aucun de ces modèles', method: 'Une photo' },
    fine: {
      when: 'Un objet brillant, transparent ou très fin',
      method: 'Un artiste 3D, ou une photo',
      get: 'Un modèle à comparer avec l’objet réel',
    },
    away: {
      when: 'Tu n’as que sa photo : il est déjà vendu, dans un catalogue ou dans une autre ville',
      method: 'Une photo',
      get: 'Un modèle à partir de la photo que tu as déjà, avec la taille que tu saisis',
    },
  },
  it: {
    here: 'Ce l’hai davanti, ed è',
    textured: {
      when: 'Opaco, con venature o un motivo',
      method: 'Molte foto',
      get: 'Un modello con la texture reale, usando qualsiasi fotocamera',
      note: 'Con un iPhone Pro puoi anche scansionarlo',
    },
    plain: {
      when: 'Una stanza, o un pezzo grande e liscio',
      method: 'Scansiona con il LiDAR',
      get: 'Le misure reali del pezzo o la pianta della stanza',
      note: 'Ti serve un iPhone Pro (dal 12 in poi) o un iPad Pro recente',
    },
    noPro: { when: 'Un pezzo liscio, ma non hai questi dispositivi', method: 'Una foto' },
    fine: {
      when: 'Lucido, trasparente o molto sottile',
      method: 'Un modellatore 3D, o una foto',
      get: 'Un modello da confrontare con il pezzo reale',
    },
    away: {
      when: 'Hai solo la sua foto: è già venduto, in un catalogo o in un’altra città',
      method: 'Una foto',
      get: 'Un modello creato dalla foto che hai già, con le misure che scrivi tu',
    },
  },
  pt: {
    here: 'Está à tua frente, e é',
    textured: {
      when: 'Uma peça opaca, com veio ou padrão',
      method: 'Muitas fotografias',
      get: 'Um modelo com a textura verdadeira, com qualquer câmara',
      note: 'Com um iPhone Pro, também a podes digitalizar',
    },
    plain: {
      when: 'Uma divisão, ou uma peça grande e lisa',
      method: 'Digitalizar com LiDAR',
      get: 'As medidas da peça, ou a planta da divisão',
      note: 'Precisas de um iPhone Pro (do 12 em diante) ou de um iPad Pro recente',
    },
    noPro: { when: 'Uma peça lisa, mas não tens um destes aparelhos', method: 'Uma fotografia' },
    fine: {
      when: 'Uma peça brilhante, transparente ou muito fina',
      method: 'Um artista 3D, ou uma fotografia',
      get: 'Um modelo para comparares com a peça real',
    },
    away: {
      when: 'Só tens uma imagem dela: já foi vendida, está num catálogo ou noutra cidade',
      method: 'Uma fotografia',
      get: 'Um modelo a partir da fotografia que já tens, com as medidas que escreves',
    },
  },
};

/** A chest of drawers with its grain drawn in. */
function GrainArt() {
  return (
    <>
      <path d="M20 14h80v54H20zM16 9h88v5H16zM26 68v8M94 68v8M20 32h80M20 50h80" />
      <path d="M57 23h6M57 41h6M57 59h6" strokeWidth="2.5" />
      <g strokeWidth=".9" opacity=".75">
        <path d="M24 19c10 2 14-1 26 0M24 23c8 3 16 0 26 1M24 28c9-2 17 1 27 0" />
        <path d="M70 19c9 1 16-1 26 1M70 24c8-1 17 2 26 0M70 28c10 1 17-1 26 0" />
        <path d="M24 37c12 0 16 2 26 1M24 41c4-2 10-2 12 0s-8 3-12 1M40 42c4 1 7-1 11 0M24 46c9 1 17-1 27 0" />
        <path d="M70 37c9-1 18 1 26 0M70 42c10 2 16-1 26 0M70 46c8 0 18 1 26-1" />
        <path d="M24 55c10 1 17-1 26 0M24 59c10-1 16 2 26 1M24 64c9 1 18-1 27 0" />
        <path d="M70 55c9 1 17-1 26 0M72 60c4-3 14-3 18 0s-14 3-18 0M70 64c10 1 17 0 26 0" />
      </g>
    </>
  );
}

/** A large sofa with nothing on its surface. */
function PlainArt() {
  return (
    <>
      <path d="M22 40V24q0-8 8-8h60q8 0 8 8v16" />
      <path d="M22 52V44q0-7-7-7t-7 7v20q0 4 4 4h96q4 0 4-4V44q0-7-7-7t-7 7v8z" />
      <path d="M22 52q0-6 6-6h64q6 0 6 6M60 46v6M16 68v7M104 68v7" />
    </>
  );
}

/** A glass table on thin polished legs. */
function ThinArt() {
  return (
    <>
      <ellipse cx="60" cy="24" rx="46" ry="11" />
      <path d="M14 24v2.5c0 6 20.600 11 46 11s46-5 46-11V24" />
      <path
        d="M26 32.500 31 76l5-41M94 32.500 89 76l-5-41M55 37.400 60 80l5-42.600"
        strokeWidth="1.1"
      />
      <path d="M38 27l14-9M46 29l18-11.500M70 30l8-5" strokeWidth="1.1" opacity=".75" />
    </>
  );
}

/** The piece is only here as a print: a photo of a chair with its corner turned up. */
function PictureArt() {
  return (
    <g transform="rotate(-5 60 42)">
      <path d="M22 8h76v56l-11 11H22zM98 64H87v11" />
      <path d="M29 15h62v44H29z" strokeWidth="1" opacity=".75" />
      <path d="M50 20h20l-1.500 18h-17zM47 38h26v5H47zM50 43l-3 14M70 43l3 14M55 43v9M65 43v9" />
    </g>
  );
}

function Art({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 84"
      className={cn('h-auto w-24 shrink-0 fill-none stroke-current', className)}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** What the piece is like, and under it the method that suits it and what that gives you. */
function ZoneText({ zone }: { zone: Zone }) {
  return (
    <div className="min-w-0 flex-1">
      <p className="text-xs leading-snug text-balance">{zone.when}</p>
      <p className="mt-1.5 text-lg leading-tight font-medium text-balance">{zone.method}</p>
      <p className="mt-1 text-xs leading-snug text-pretty">{zone.get}</p>
      {zone.note ? (
        <p className="mt-2 border-t border-current/40 pt-2 text-xs leading-snug font-medium text-pretty">
          {zone.note}
        </p>
      ) : null}
    </div>
  );
}

const ZONE = 'flex items-start gap-3 p-3.5 md:flex-col-reverse md:justify-end md:p-4';
const ART = 'md:mb-1 md:w-40';

/**
 * A map of pieces: what the piece is like decides where it falls. The grey ground has no lines inside
 * it: everything the other two methods do not cover. A room stays out of it, because one photo gives
 * no plan of a room.
 */
export const scanPhotosOrOnePhoto = defineDiagram(COPY, function ScanPhotosOrOnePhoto({ t }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium">{t.here}</p>
      <div className="overflow-hidden rounded-lg border border-muted-foreground bg-muted md:grid md:grid-cols-3">
        <div className={cn(ZONE, 'bg-background md:row-span-2')}>
          <ZoneText zone={t.textured} />
          <Art className={ART}>
            <GrainArt />
          </Art>
        </div>
        <div className={cn(ZONE, 'bg-foreground text-background')}>
          <ZoneText zone={t.plain} />
          <Art className={ART}>
            <PlainArt />
          </Art>
        </div>
        <div className="p-3.5 pb-1 md:col-start-2 md:row-start-2 md:p-4">
          <p className="text-xs leading-snug">{t.noPro.when}</p>
          <p className="mt-0.5 text-lg leading-tight font-medium">{t.noPro.method}</p>
        </div>
        <div className={cn(ZONE, 'md:col-start-3 md:row-span-2 md:row-start-1')}>
          <ZoneText zone={t.fine} />
          <Art className={ART}>
            <ThinArt />
          </Art>
        </div>
        <div className="flex items-start gap-3 border-t border-dashed border-muted-foreground p-3.5 md:col-span-3 md:items-center md:gap-6 md:p-4">
          <ZoneText zone={t.away} />
          <Art className="md:w-32">
            <PictureArt />
          </Art>
        </div>
      </div>
    </div>
  );
});
