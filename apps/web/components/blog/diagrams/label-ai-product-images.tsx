import {
  ArrowDown,
  Ban,
  Check,
  FileCog,
  FileText,
  type LucideIcon,
  Minimize2,
  PencilLine,
  Sparkles,
  Store,
  Tag as TagIcon,
  Upload,
} from 'lucide-react';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { defineDiagram, Tag } from './kit';

// Guide: label-ai-product-images.

type Outcome = { title: string; note: string };
type DecisionCopy = {
  used: { ask: string; no: string; yes: string };
  changed: { ask: string; background: string; product: string };
  faithful: { ask: string; no: string; yes: string };
  realistic: { ask: string; no: string; yes: string };
  nothing: Outcome;
  background: Outcome;
  stop: Outcome;
  metadata: Outcome;
  both: Outcome;
};

const DECISION: Record<'en' | 'es' | 'de' | 'fr' | 'it' | 'pt', DecisionCopy> = {
  en: {
    used: { ask: 'Was generative AI used?', no: 'No', yes: 'Yes' },
    changed: {
      ask: 'What did it change?',
      background: 'Only the background, no people',
      product: 'The product, or it added a person',
    },
    faithful: { ask: 'Does the product still look like the real one?', no: 'No', yes: 'Yes' },
    realistic: { ask: 'Could it pass for a real photo?', no: 'No', yes: 'Yes' },
    nothing: { title: 'Nothing to add', note: 'It isn’t an AI image' },
    background: { title: 'Metadata', note: 'The visible label is optional' },
    stop: { title: 'Don’t publish it', note: 'A label doesn’t fix it' },
    metadata: { title: 'Metadata', note: 'Nobody will take it for a photo' },
    both: { title: 'Metadata and visible label', note: 'One for software, one for shoppers' },
  },
  es: {
    used: { ask: '¿Se ha usado IA generativa?', no: 'No', yes: 'Sí' },
    changed: {
      ask: '¿Qué ha cambiado la IA?',
      background: 'Solo el fondo, sin personas',
      product: 'El producto, o ha añadido una persona',
    },
    faithful: { ask: '¿El producto sigue siendo igual que el real?', no: 'No', yes: 'Sí' },
    realistic: { ask: '¿Puede pasar por una foto real?', no: 'No', yes: 'Sí' },
    nothing: { title: 'Nada que añadir', note: 'No es una imagen de IA' },
    background: { title: 'Metadatos', note: 'El aviso visible es opcional' },
    stop: { title: 'No la publiques', note: 'Un aviso no lo arregla' },
    metadata: { title: 'Metadatos', note: 'Nadie la tomará por una foto' },
    both: {
      title: 'Metadatos y aviso visible',
      note: 'Unos para el software, el otro para quien compra',
    },
  },
  de: {
    used: { ask: 'Wurde generative KI verwendet?', no: 'Nein', yes: 'Ja' },
    changed: {
      ask: 'Was hat sie verändert?',
      background: 'Nur den Hintergrund, keine Personen',
      product: 'Das Produkt, oder es kam eine Person dazu',
    },
    faithful: { ask: 'Sieht das Produkt noch aus wie das echte?', no: 'Nein', yes: 'Ja' },
    realistic: {
      ask: 'Könnte das Bild als echtes Foto durchgehen?',
      no: 'Nein',
      yes: 'Ja',
    },
    nothing: { title: 'Nichts zu ergänzen', note: 'Es ist kein KI-Bild' },
    background: { title: 'Metadaten', note: 'Der sichtbare Hinweis ist freiwillig' },
    stop: { title: 'Nicht veröffentlichen', note: 'Ein Hinweis behebt das nicht' },
    metadata: { title: 'Metadaten', note: 'Niemand hält es für ein Foto' },
    both: {
      title: 'Metadaten und sichtbarer Hinweis',
      note: 'Das eine für Software, das andere für Käufer',
    },
  },
  fr: {
    used: { ask: 'As-tu utilisé une IA générative\u202f?', no: 'Non', yes: 'Oui' },
    changed: {
      ask: 'Qu’a-t-elle modifié\u202f?',
      background: 'Seulement le fond, aucune personne',
      product: 'Le produit, ou une personne a été ajoutée',
    },
    faithful: { ask: 'Le produit ressemble-t-il toujours au vrai\u202f?', no: 'Non', yes: 'Oui' },
    realistic: {
      ask: 'L’image peut-elle passer pour une vraie photo\u202f?',
      no: 'Non',
      yes: 'Oui',
    },
    nothing: { title: 'Rien à ajouter', note: 'Ce n’est pas une image d’IA' },
    background: { title: 'Métadonnées', note: 'La mention visible est facultative' },
    stop: { title: 'Ne la publie pas', note: 'Une mention n’y change rien' },
    metadata: { title: 'Métadonnées', note: 'Personne ne la prendra pour une photo' },
    both: {
      title: 'Métadonnées et mention visible',
      note: 'Les unes pour les logiciels, l’autre pour les acheteurs',
    },
  },
  it: {
    used: { ask: 'Hai usato l’IA generativa?', no: 'No', yes: 'Sì' },
    changed: {
      ask: 'Che cosa ha cambiato?',
      background: 'Solo lo sfondo, senza persone',
      product: 'Il prodotto, o ha aggiunto una persona',
    },
    faithful: { ask: 'Il prodotto è ancora uguale a quello vero?', no: 'No', yes: 'Sì' },
    realistic: { ask: 'Può passare per una foto vera?', no: 'No', yes: 'Sì' },
    nothing: { title: 'Niente da aggiungere', note: 'Non è un’immagine IA' },
    background: { title: 'Metadati', note: 'L’avviso visibile è facoltativo' },
    stop: { title: 'Non pubblicarla', note: 'Un avviso non risolve il problema' },
    metadata: { title: 'Metadati', note: 'Nessuno la scambierà per una foto' },
    both: {
      title: 'Metadati e avviso visibile',
      note: 'I primi per i software, il secondo per chi compra',
    },
  },
  pt: {
    used: { ask: 'Usaste IA generativa?', no: 'Não', yes: 'Sim' },
    changed: {
      ask: 'O que é que a IA mudou?',
      background: 'Só o fundo, sem pessoas',
      product: 'O produto, ou acrescentou uma pessoa',
    },
    faithful: { ask: 'O produto continua igual ao verdadeiro?', no: 'Não', yes: 'Sim' },
    realistic: { ask: 'Pode passar por uma fotografia real?', no: 'Não', yes: 'Sim' },
    nothing: { title: 'Nada a acrescentar', note: 'Não é uma imagem de IA' },
    background: { title: 'Metadados', note: 'O aviso visível é opcional' },
    stop: { title: 'Não a publiques', note: 'Um aviso não resolve o problema' },
    metadata: { title: 'Metadados', note: 'Ninguém a vai confundir com uma fotografia' },
    both: {
      title: 'Metadados e aviso visível',
      note: 'Uns para o software, o outro para quem compra',
    },
  },
};

/** Where a branch ends. `stop` is filled, so that the one image not to publish stands out. */
function Result({
  icon: Icon,
  outcome,
  kind = 'plain',
}: {
  icon: LucideIcon;
  outcome: Outcome;
  kind?: 'plain' | 'strong' | 'stop';
}) {
  const isStop = kind === 'stop';
  return (
    <div
      className={cn(
        'flex min-w-0 flex-1 items-start gap-2 rounded-md border px-3 py-2',
        kind === 'plain' && 'bg-muted',
        kind === 'strong' && 'border-foreground bg-muted',
        isStop && 'border-foreground bg-foreground text-background',
      )}
    >
      <Icon
        className={cn('mt-0.5 size-4 shrink-0', !isStop && 'text-muted-foreground')}
        aria-hidden
      />
      <div className="min-w-0">
        <p className="text-sm leading-snug font-medium">{outcome.title}</p>
        <p
          className={cn(
            'mt-0.5 text-xs leading-snug',
            isStop ? 'text-background/80' : 'text-muted-foreground',
          )}
        >
          {outcome.note}
        </p>
      </div>
    </div>
  );
}

/** One question, the answer that ends it at its side, and the answer that leads to the next one. */
function Question({
  number,
  ask,
  exit,
  result,
  next,
}: {
  number: number;
  ask: string;
  exit: string;
  result: ReactNode;
  next: string;
}) {
  return (
    <li>
      <div className="sm:grid sm:grid-cols-2">
        <div className="flex items-start gap-2.5 rounded-md border bg-background px-3 py-2.5 sm:items-center">
          <Tag className="shrink-0">{number}</Tag>
          <p className="min-w-0 text-sm leading-snug font-medium">{ask}</p>
        </div>
        {/* On a phone the branch hangs under its question; from `sm` it leaves to the right. */}
        <div className="flex items-stretch max-sm:ml-5 max-sm:border-l max-sm:border-muted-foreground/60 max-sm:pt-2.5 sm:items-center">
          <span
            className="w-4 shrink-0 self-center border-t border-muted-foreground/60 sm:w-5"
            aria-hidden
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1 sm:ml-2 sm:flex-row sm:items-center sm:gap-2">
            <span className="text-xs leading-snug text-muted-foreground sm:max-w-20 sm:shrink-0">
              {exit}
            </span>
            {result}
          </div>
        </div>
      </div>
      <div className="ml-5 flex items-end gap-2 border-l border-muted-foreground/60 pt-4 pb-1">
        <span className="pl-4 text-xs leading-snug text-muted-foreground sm:pl-3">{next}</span>
      </div>
      <ArrowDown className="-mt-1 mb-1 ml-3 size-4 text-muted-foreground" aria-hidden />
    </li>
  );
}

/** Four questions in order. The first answer that leaves the path says what the image needs. */
export const aiLabelDecision = defineDiagram(DECISION, function AiLabelDecision({ t }) {
  return (
    <div className="mx-auto max-w-2xl">
      <ol>
        <Question
          number={1}
          ask={t.used.ask}
          exit={t.used.no}
          result={<Result icon={Check} outcome={t.nothing} />}
          next={t.used.yes}
        />
        <Question
          number={2}
          ask={t.changed.ask}
          exit={t.changed.background}
          result={<Result icon={FileText} outcome={t.background} />}
          next={t.changed.product}
        />
        <Question
          number={3}
          ask={t.faithful.ask}
          exit={t.faithful.no}
          result={<Result icon={Ban} outcome={t.stop} kind="stop" />}
          next={t.faithful.yes}
        />
        <Question
          number={4}
          ask={t.realistic.ask}
          exit={t.realistic.no}
          result={<Result icon={FileText} outcome={t.metadata} />}
          next={t.realistic.yes}
        />
      </ol>
      <div className="flex sm:w-1/2">
        <Result icon={TagIcon} outcome={t.both} kind="strong" />
      </div>
    </div>
  );
});

type PathCopy = {
  /** Title and note of each step: generate, resize, convert, write, upload, product page. */
  steps: [Outcome, Outcome, Outcome, Outcome, Outcome, Outcome];
  kept: string;
  risk: string;
};

const PATH: Record<'en' | 'es' | 'de' | 'fr' | 'it' | 'pt', PathCopy> = {
  en: {
    steps: [
      { title: 'Generate', note: 'Your tool may write the tag' },
      { title: 'Resize', note: 'Many tools drop it' },
      { title: 'Convert', note: 'Same risk, for example to WebP' },
      { title: 'Write the tag', note: 'The last change to the file' },
      { title: 'Upload', note: 'Your shop may convert it again' },
      { title: 'Product page', note: 'Read the tag in the live image' },
    ],
    kept: 'The tag is in the file',
    risk: 'The tag can get lost',
  },
  es: {
    steps: [
      { title: 'Generar', note: 'Tu herramienta puede escribir el dato' },
      { title: 'Redimen\u00adsionar', note: 'Muchas herramientas lo borran' },
      { title: 'Convertir', note: 'Mismo riesgo, por ejemplo a WebP' },
      { title: 'Escribir el dato', note: 'El último cambio del archivo' },
      { title: 'Subir', note: 'Tu tienda puede volver a convertir la imagen' },
      { title: 'Ficha de producto', note: 'Lee el dato en la imagen publicada' },
    ],
    kept: 'El dato está en el archivo',
    risk: 'El dato se puede perder',
  },
  de: {
    steps: [
      { title: 'Generieren', note: 'Vielleicht schreibt dein Tool den Wert schon' },
      { title: 'Verkleinern', note: 'Viele Tools löschen ihn' },
      { title: 'Umwandeln', note: 'Dasselbe Risiko, etwa bei WebP' },
      { title: 'Wert schreiben', note: 'Die letzte Änderung an der Datei' },
      { title: 'Hochladen', note: 'Vielleicht wandelt dein Shop das Bild noch mal um' },
      { title: 'Produktseite', note: 'Lies den Wert im veröffentlichten Bild' },
    ],
    kept: 'Der Wert steht in der Datei',
    risk: 'Der Wert kann verloren gehen',
  },
  fr: {
    steps: [
      { title: 'Générer', note: 'Ton outil écrit peut-être déjà la valeur' },
      { title: 'Redimen\u00adsionner', note: 'Beaucoup d’outils l’effacent' },
      { title: 'Convertir', note: 'Même risque, par exemple en WebP' },
      { title: 'Écrire la valeur', note: 'La dernière modification du fichier' },
      { title: 'Mettre en ligne', note: 'Ta boutique peut reconvertir l’image' },
      { title: 'Fiche produit', note: 'Lis la valeur dans l’image publiée' },
    ],
    kept: 'La valeur est dans le fichier',
    risk: 'La valeur peut se perdre',
  },
  it: {
    steps: [
      { title: 'Generare', note: 'Il tuo strumento può già scrivere il dato' },
      { title: 'Ridimen\u00adsionare', note: 'Molti strumenti lo cancellano' },
      { title: 'Convertire', note: 'Stesso rischio, per esempio in WebP' },
      { title: 'Scrivere il dato', note: 'L’ultima modifica al file' },
      { title: 'Caricare', note: 'Il tuo negozio può riconvertire l’immagine' },
      { title: 'Pagina prodotto', note: 'Leggi il dato nell’immagine pubblicata' },
    ],
    kept: 'Il dato è nel file',
    risk: 'Il dato può andare perso',
  },
  pt: {
    steps: [
      { title: 'Gerar', note: 'A tua ferramenta pode já escrever o valor' },
      { title: 'Redimen\u00adsionar', note: 'Muitas ferramentas apagam-no' },
      { title: 'Converter', note: 'O mesmo risco, por exemplo para WebP' },
      { title: 'Escrever o valor', note: 'A última alteração ao ficheiro' },
      { title: 'Carregar', note: 'A tua loja pode converter a imagem outra vez' },
      { title: 'Página de produto', note: 'Lê o valor na imagem publicada' },
    ],
    kept: 'O valor está no ficheiro',
    risk: 'O valor pode perder-se',
  },
};

const PATH_ICONS: LucideIcon[] = [Sparkles, Minimize2, FileCog, PencilLine, Upload, Store];
/** Whether the way out of each step is one where the tag can get lost. The last step has no way out. */
const IS_RISKY = [true, true, true, false, true];
const WRITE = 3;

/** The file's way to the product page: dashed where the tag can get lost, solid where it is safe. */
export const metadataExportPath = defineDiagram(PATH, function MetadataExportPath({ t }) {
  return (
    <div>
      <ol className="md:grid md:grid-cols-6">
        {t.steps.map((step, index) => {
          const Icon = PATH_ICONS[index] as LucideIcon;
          const isWrite = index === WRITE;
          const isLast = index === t.steps.length - 1;
          return (
            <li
              key={step.title}
              className="relative flex gap-3 max-md:pb-5 max-md:last:pb-0 md:block"
            >
              {!isLast && (
                <span
                  className={cn(
                    'absolute border-foreground max-md:top-9 max-md:bottom-0 max-md:left-4.5 max-md:border-l-2 md:top-4.5 md:right-0 md:left-9 md:border-t-2',
                    IS_RISKY[index] && 'border-dashed border-muted-foreground/70',
                  )}
                  aria-hidden
                />
              )}
              <span
                className={cn(
                  'relative flex size-9 shrink-0 items-center justify-center rounded-full border bg-background',
                  isWrite && 'border-foreground bg-foreground text-background',
                  isLast && 'border-foreground',
                )}
              >
                <Icon className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 max-md:pt-1 md:mt-3 md:pr-3">
                <p className="text-sm leading-snug font-medium">{step.title}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{step.note}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="w-7 border-t-2 border-foreground" aria-hidden />
          {t.kept}
        </span>
        <span className="flex items-center gap-2">
          <span className="w-7 border-t-2 border-dashed border-muted-foreground/70" aria-hidden />
          {t.risk}
        </span>
      </div>
    </div>
  );
});

// \u2011 is a hyphen that does not break the line.
type PageCopy = { note: string; product: string; material: string };

const PAGE: Record<'en' | 'es' | 'de' | 'fr' | 'it' | 'pt', PageCopy> = {
  en: {
    note: 'Real product, AI\u2011generated background',
    product: 'Pepper mill',
    material: 'Walnut and brass',
  },
  es: {
    note: 'Producto real, fondo generado con IA',
    product: 'Molinillo de pimienta',
    material: 'Nogal y latón',
  },
  de: {
    note: 'Echtes Produkt, KI\u2011generierter Hintergrund',
    product: 'Pfeffermühle',
    material: 'Nussbaum und Messing',
  },
  fr: {
    note: 'Produit réel, arrière\u2011plan généré par IA',
    product: 'Moulin à poivre',
    material: 'Noyer et laiton',
  },
  it: {
    note: 'Prodotto reale, sfondo generato con IA',
    product: 'Macinapepe',
    material: 'Noce e ottone',
  },
  pt: {
    note: 'Produto real, fundo gerado por IA',
    product: 'Moinho de pimenta',
    material: 'Nogueira e latão',
  },
};

/**
 * An example product page on a phone, with the label right under the picture. The mill is our own
 * Blender model and no generator drew its background (docs/blog/drafts/evidence/label-ai-product-images/mill.py):
 * the caption has to say it is an example layout.
 */
export const visibleLabelExample = defineDiagram(PAGE, function VisibleLabelExample({ t }) {
  return (
    <div className="mx-auto max-w-xs overflow-hidden rounded-2xl border bg-background">
      <Image
        src="/blog/diagrams/pepper-mill.webp"
        alt=""
        width={720}
        height={720}
        sizes="320px"
        className="h-auto w-full"
      />
      <div className="p-3">
        <p className="flex items-start gap-2 rounded-md border border-foreground bg-muted px-3 py-2 text-sm leading-snug font-medium">
          <Sparkles className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
          <span className="text-balance">{t.note}</span>
        </p>
        <p className="mt-4 text-base leading-snug font-medium">{t.product}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{t.material}</p>
        {/* The rest of the page, only sketched. */}
        <div className="mt-4 space-y-2" aria-hidden>
          <div className="h-2 rounded-full bg-muted" />
          <div className="h-2 w-4/5 rounded-full bg-muted" />
          <div className="mt-4 h-9 rounded-md bg-muted-foreground/30" />
        </div>
      </div>
    </div>
  );
});
