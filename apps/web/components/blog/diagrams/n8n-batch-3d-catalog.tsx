import { ClipboardCheck, Hammer, Lock, RotateCcw, Sparkles, Store, Table2 } from 'lucide-react';
import { defineDiagram, FlowArrow, Heading, Node, Tag } from './kit';

// Guide: n8n-batch-3d-catalog.

/** One catalog row through the queue: claim, resume or create, review, build, deliver. */
export const catalogRowStates = defineDiagram(
  {
    en: {
      row: { title: 'Catalog row', note: 'One SKU and one photo revision' },
      claim: { title: 'Claim the row', note: 'One worker owns it until it is saved again' },
      resume: { title: 'Render ID saved', note: 'Read that render and resume it' },
      create: { title: 'No render ID', note: 'Create the preview with the saved key' },
      review: { title: 'Review the preview', note: 'Approve or reject this photo revision' },
      build: { title: 'Build', note: 'Paid, capped by the approved credits' },
      deliver: { title: 'Deliver', note: 'Upload, attach, save the store media ID' },
      saved: 'Saved on the row after every step',
      fields: ['sku', 'source_version', 'idempotency_key', 'render_id', 'state', 'media_id'],
    },
    es: {
      row: { title: 'Fila del catálogo', note: 'Un SKU y una versión de la foto' },
      claim: { title: 'Reserva la fila', note: 'Un solo proceso la lleva hasta guardarla' },
      resume: { title: 'Hay ID de render', note: 'Lee ese render y continúa' },
      create: {
        title: 'No hay ID de render',
        note: 'Crea la previsualización con la clave guardada',
      },
      review: {
        title: 'Revisa la previsualización',
        note: 'Aprueba o rechaza esta versión de la foto',
      },
      build: { title: 'Construye', note: 'De pago, con el tope de créditos aprobado' },
      deliver: { title: 'Entrega', note: 'Sube, asocia y guarda el ID del archivo en la tienda' },
      saved: 'Se guarda en la fila después de cada paso',
      fields: ['sku', 'source_version', 'idempotency_key', 'render_id', 'state', 'media_id'],
    },
  },
  function CatalogRowStates({ t }) {
    return (
      <div className="space-y-2">
        <Node icon={Table2} title={t.row.title} note={t.row.note} />
        <FlowArrow />
        <Node icon={Lock} title={t.claim.title} note={t.claim.note} isStrong />
        <FlowArrow />
        <div className="grid gap-2 sm:grid-cols-2">
          <Node icon={RotateCcw} title={t.resume.title} note={t.resume.note} />
          <Node icon={Sparkles} title={t.create.title} note={t.create.note} />
        </div>
        <FlowArrow />
        <Node icon={ClipboardCheck} title={t.review.title} note={t.review.note} isStrong />
        <FlowArrow />
        <div className="grid gap-2 sm:grid-cols-2">
          <Node icon={Hammer} title={t.build.title} note={t.build.note} />
          <Node icon={Store} title={t.deliver.title} note={t.deliver.note} />
        </div>
        <div className="rounded-md border border-dashed p-3">
          <Heading>{t.saved}</Heading>
          <div className="mt-2 flex flex-wrap gap-2">
            {t.fields.map((field) => (
              <Tag key={field}>{field}</Tag>
            ))}
          </div>
        </div>
      </div>
    );
  },
);
