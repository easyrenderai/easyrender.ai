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
    fr: {
      row: { title: 'Ligne du catalogue', note: 'Un SKU et une version de la photo' },
      claim: {
        title: 'Réserve la ligne',
        note: 'Un seul processus la mène jusqu’à l’enregistrement',
      },
      resume: { title: 'ID de rendu présent', note: 'Lis ce rendu et continue' },
      create: {
        title: 'Pas d’ID de rendu',
        note: 'Crée l’aperçu avec la clé enregistrée',
      },
      review: {
        title: 'Valide l’aperçu',
        note: 'Accepte ou refuse cette version de la photo',
      },
      build: { title: 'Construis', note: 'Payant, avec le plafond de crédits validé' },
      deliver: {
        title: 'Livre',
        note: 'Importe, associe et enregistre l’ID du fichier en boutique',
      },
      saved: 'Enregistré sur la ligne après chaque étape',
      fields: ['sku', 'source_version', 'idempotency_key', 'render_id', 'state', 'media_id'],
    },
    pt: {
      row: { title: 'Linha do catálogo', note: 'Um SKU e uma versão da fotografia' },
      claim: { title: 'Reserva a linha', note: 'Um só processo fica com ela até a gravar' },
      resume: { title: 'Há ID de render', note: 'Lê esse render e continua' },
      create: { title: 'Não há ID de render', note: 'Cria a pré-visualização com a chave gravada' },
      review: {
        title: 'Revê a pré-visualização',
        note: 'Aprova ou rejeita esta versão da fotografia',
      },
      build: { title: 'Cria o modelo', note: 'Pago, com o limite de créditos aprovado' },
      deliver: { title: 'Entrega', note: 'Carrega, associa e grava o ID do ficheiro na loja' },
      saved: 'Gravado na linha depois de cada passo',
      fields: ['sku', 'source_version', 'idempotency_key', 'render_id', 'state', 'media_id'],
    },
    de: {
      row: { title: 'Katalogzeile', note: 'Eine SKU und eine Fotoversion' },
      claim: {
        title: 'Zeile reservieren',
        note: 'Ein Prozess hält sie, bis sie wieder gespeichert ist',
      },
      resume: { title: 'Render-ID gespeichert', note: 'Diesen Render lesen und fortsetzen' },
      create: {
        title: 'Keine Render-ID',
        note: 'Vorschau mit dem gespeicherten Schlüssel erstellen',
      },
      review: { title: 'Vorschau prüfen', note: 'Diese Fotoversion freigeben oder ablehnen' },
      build: { title: 'Bauen', note: 'Kostenpflichtig, gedeckelt durch die freigegebenen Credits' },
      deliver: { title: 'Ausliefern', note: 'Hochladen, zuordnen, Medien-ID des Shops speichern' },
      saved: 'Nach jedem Schritt in der Zeile gespeichert',
      fields: ['sku', 'source_version', 'idempotency_key', 'render_id', 'state', 'media_id'],
    },
    it: {
      row: { title: 'Riga del catalogo', note: 'Uno SKU e una revisione della foto' },
      claim: {
        title: 'Prenota la riga',
        note: 'La gestisce un solo processo finché non la salva di nuovo',
      },
      resume: { title: 'ID del render salvato', note: 'Leggi quel render e riprendilo' },
      create: { title: 'Nessun ID del render', note: 'Crea l’anteprima con la chiave salvata' },
      review: {
        title: 'Controlla l’anteprima',
        note: 'Approva o scarta questa revisione della foto',
      },
      build: { title: 'Costruisci', note: 'A pagamento, entro i crediti approvati' },
      deliver: { title: 'Consegna', note: 'Carica, collega, salva l’ID del file nel negozio' },
      saved: 'Salvato sulla riga dopo ogni passaggio',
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
