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
    es: {
      reference: ['Foto real de referencia', 'Mismo SKU, luz neutra'],
      generate: ['Propuesta de IA', 'Un cambio por ronda'],
      compare: ['Lado a lado', 'A tamaño completo y en miniatura'],
      publish: ['Publicar', 'Con sus metadatos de IA'],
      redo: ['Repetir o volver a fotografiar', 'Anota qué falló'],
      pass: 'coincide',
      fail: 'no coincide',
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
