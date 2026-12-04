import { ArrowDown, Eye, ImageIcon, RotateCcw, Sparkles, Upload } from 'lucide-react';
import { defineDiagram, FlowArrow, Heading, Node, Tag } from './kit';

// Guide: ai-product-photography.

/** AI edits ordered by how much of the product they redraw, each with the check it needs. */
export const aiEditRisk = defineDiagram(
  {
    en: {
      low: 'Keeps the product pixels',
      high: 'Redraws the product',
      steps: [
        { title: 'Remove the background', note: 'Check the edge and any thin parts' },
        { title: 'Upscale the photo', note: 'Check text and texture at 100 per cent' },
        { title: 'New background or scene', note: 'Check the shadow and the props' },
        { title: 'Relight or retouch', note: 'Check colour and finish against the reference' },
        { title: 'Draw a side you did not shoot', note: 'Check every visible feature' },
        { title: 'Change the colour or the label', note: 'Shoot the real variant instead' },
      ],
    },
    fr: {
      low: 'Garde les pixels du produit',
      high: 'Redessine le produit',
      steps: [
        { title: 'Détourer le fond', note: 'Vérifie le bord et les parties fines' },
        { title: 'Agrandir la photo', note: 'Vérifie textes et textures à 100 %' },
        { title: 'Nouveau fond ou nouvelle scène', note: 'Vérifie l’ombre et les objets ajoutés' },
        { title: 'Rééclairer ou retoucher', note: 'Compare couleur et finition avec la référence' },
        { title: 'Dessiner une face non photographiée', note: 'Vérifie chaque détail visible' },
        {
          title: 'Changer la couleur ou l’étiquette',
          note: 'Photographie plutôt la vraie variante',
        },
      ],
    },
    es: {
      low: 'Conserva los píxeles del producto',
      high: 'Vuelve a dibujar el producto',
      steps: [
        { title: 'Quitar el fondo', note: 'Revisa el borde y las partes finas' },
        { title: 'Ampliar la foto', note: 'Revisa textos y texturas al 100 %' },
        { title: 'Fondo o escena nuevos', note: 'Revisa la sombra y los objetos añadidos' },
        { title: 'Reiluminar o retocar', note: 'Compara color y acabado con la referencia' },
        { title: 'Dibujar una cara que no fotografiaste', note: 'Revisa cada detalle visible' },
        { title: 'Cambiar el color o la etiqueta', note: 'Mejor fotografía la variante real' },
      ],
    },
    pt: {
      low: 'Mantém os píxeis do produto',
      high: 'Volta a desenhar o produto',
      steps: [
        { title: 'Remover o fundo', note: 'Verifica as arestas e as partes finas' },
        { title: 'Ampliar a fotografia', note: 'Verifica textos e texturas a 100%' },
        { title: 'Fundo ou cena novos', note: 'Verifica a sombra e os objetos acrescentados' },
        { title: 'Reiluminar ou retocar', note: 'Compara a cor e o acabamento com a referência' },
        { title: 'Desenhar um lado que não fotografaste', note: 'Verifica cada pormenor visível' },
        { title: 'Mudar a cor ou o rótulo', note: 'Fotografa antes a variante real' },
      ],
    },
    it: {
      low: 'Tiene i pixel del prodotto',
      high: 'Ridisegna il prodotto',
      steps: [
        { title: 'Togli lo sfondo', note: 'Controlla il bordo e le parti sottili' },
        { title: 'Fai l’upscaling della foto', note: 'Controlla testo e texture al 100%' },
        { title: 'Nuovo sfondo o ambientazione', note: 'Controlla l’ombra e gli oggetti aggiunti' },
        { title: 'Rilumina o ritocca', note: 'Controlla colore e finitura sul riferimento' },
        { title: 'Disegna un lato non fotografato', note: 'Controlla ogni dettaglio visibile' },
        { title: 'Cambia colore o etichetta', note: 'Fotografa invece la variante vera' },
      ],
    },
    de: {
      low: 'Behält die Pixel des Produkts',
      high: 'Zeichnet das Produkt neu',
      steps: [
        { title: 'Hintergrund entfernen', note: 'Kanten und dünne Teile prüfen' },
        { title: 'Foto hochskalieren', note: 'Text und Struktur bei 100 Prozent prüfen' },
        { title: 'Neuer Hintergrund oder neue Szene', note: 'Schatten und Requisiten prüfen' },
        {
          title: 'Licht ändern oder retuschieren',
          note: 'Farbe und Oberfläche mit der Referenz vergleichen',
        },
        {
          title: 'Eine nicht fotografierte Seite zeichnen',
          note: 'Jedes sichtbare Merkmal prüfen',
        },
        { title: 'Farbe oder Etikett ändern', note: 'Lieber die echte Variante fotografieren' },
      ],
    },
  },
  function AiEditRisk({ t }) {
    return (
      <div className="mx-auto flex max-w-md flex-col gap-2">
        <Heading>{t.low}</Heading>
        {t.steps.map((step, index) => (
          <div key={step.title} className="flex items-stretch gap-3">
            <Tag className="w-8 shrink-0 justify-center self-center">{index + 1}</Tag>
            <Node title={step.title} note={step.note} isStrong={index >= 4} className="flex-1" />
          </div>
        ))}
        <div className="flex items-center gap-2 text-muted-foreground" aria-hidden>
          <ArrowDown className="size-4" />
        </div>
        <Heading>{t.high}</Heading>
      </div>
    );
  },
);

/** The review loop: a real reference, a candidate, a side-by-side check, then publish or redo. */
export const aiReviewLoop = defineDiagram(
  {
    en: {
      reference: ['Real reference photo', 'Same SKU, neutral light'],
      generate: ['AI candidate', 'One change per round'],
      compare: ['Side by side', 'Full size and thumbnail'],
      publish: ['Publish', 'AI metadata kept'],
      redo: ['Redo or reshoot', 'Note what failed'],
      pass: 'matches',
      fail: 'differs',
    },
    fr: {
      reference: ['Vraie photo de référence', 'Même SKU, lumière neutre'],
      generate: ['Proposition de l’IA', 'Un changement par tour'],
      compare: ['Côte à côte', 'En grand et en vignette'],
      publish: ['Publier', 'Métadonnées d’IA conservées'],
      redo: ['Refaire ou rephotographier', 'Note ce qui a échoué'],
      pass: 'conforme',
      fail: 'différent',
    },
    es: {
      reference: ['Foto real de referencia', 'Mismo SKU, luz neutra'],
      generate: ['Propuesta de IA', 'Un cambio por ronda'],
      compare: ['Lado a lado', 'A tamaño completo y en miniatura'],
      publish: ['Publicar', 'Con sus metadatos de IA'],
      redo: ['Repetir o volver a fotografiar', 'Anota qué falló'],
      pass: 'coincide',
      fail: 'no coincide',
    },
    pt: {
      reference: ['Fotografia real de referência', 'Mesmo SKU, luz neutra'],
      generate: ['Proposta da IA', 'Uma alteração por ronda'],
      compare: ['Lado a lado', 'Em tamanho completo e em miniatura'],
      publish: ['Publicar', 'Com os metadados de IA'],
      redo: ['Repetir ou voltar a fotografar', 'Anota o que falhou'],
      pass: 'coincide',
      fail: 'não coincide',
    },
    it: {
      reference: ['Foto di riferimento vera', 'Stesso SKU, luce neutra'],
      generate: ['Candidata IA', 'Un cambiamento per volta'],
      compare: ['Fianco a fianco', 'Piena dimensione e miniatura'],
      publish: ['Pubblica', 'Metadati IA conservati'],
      redo: ['Rifai o riscatta', 'Annota che cosa non torna'],
      pass: 'coincide',
      fail: 'differisce',
    },
    de: {
      reference: ['Echtes Referenzfoto', 'Gleiche Artikelnummer, neutrales Licht'],
      generate: ['KI-Kandidat', 'Eine Änderung pro Runde'],
      compare: ['Nebeneinander', 'In voller Größe und als Miniatur'],
      publish: ['Veröffentlichen', 'Mit KI-Metadaten'],
      redo: ['Neu erzeugen oder neu fotografieren', 'Notieren, was abwich'],
      pass: 'stimmt überein',
      fail: 'weicht ab',
    },
  },
  function AiReviewLoop({ t }) {
    return (
      <div className="mx-auto flex max-w-xl flex-col gap-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
          <Node
            icon={ImageIcon}
            title={t.reference[0]}
            note={t.reference[1]}
            className="sm:flex-1"
          />
          <FlowArrow isRow />
          <Node icon={Sparkles} title={t.generate[0]} note={t.generate[1]} className="sm:flex-1" />
          <FlowArrow isRow />
          <Node
            icon={Eye}
            title={t.compare[0]}
            note={t.compare[1]}
            isStrong
            className="sm:flex-1"
          />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Tag className="self-start">{t.pass}</Tag>
            <Node icon={Upload} title={t.publish[0]} note={t.publish[1]} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Tag className="self-start">{t.fail}</Tag>
            <Node icon={RotateCcw} title={t.redo[0]} note={t.redo[1]} />
          </div>
        </div>
      </div>
    );
  },
);
