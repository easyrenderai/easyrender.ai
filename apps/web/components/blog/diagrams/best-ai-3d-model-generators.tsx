import { ClipboardCheck, Download, Eye, Images, SlidersHorizontal } from 'lucide-react';
import { defineDiagram, FlowArrow, Node, Tag } from './kit';

// Guide: best-ai-3d-model-generators.

/** A fair trial of several generators: same inputs, recorded settings, one viewer, one score sheet. */
export const generatorFairTest = defineDiagram(
  {
    en: {
      steps: [
        {
          title: 'Same photos for every tool',
          note: 'One simple product, one with thin parts or an opening',
        },
        {
          title: 'Record each run',
          note: 'Model version, mode, number of images, texture setting',
        },
        { title: 'Download the real file', note: 'The format you will deliver, not a screenshot' },
        { title: 'Open all files in one viewer', note: 'Same camera, same light' },
        { title: 'Score against the product', note: 'Silhouette, back, materials, file opens' },
      ],
      scores: ['Confirmed', 'Uncertain', 'Wrong'],
    },
    es: {
      steps: [
        {
          title: 'Las mismas fotos para todas',
          note: 'Un producto sencillo y otro con piezas finas o un hueco',
        },
        {
          title: 'Anota cada intento',
          note: 'Versión del modelo, modo, número de imágenes, textura',
        },
        {
          title: 'Descarga el archivo real',
          note: 'El formato que vas a entregar, no una captura',
        },
        { title: 'Ábrelos todos en un visor', note: 'Misma cámara, misma luz' },
        { title: 'Puntúa frente al producto', note: 'Silueta, trasera, materiales, si abre' },
      ],
      scores: ['Confirmado', 'Dudoso', 'Erróneo'],
    },
    fr: {
      steps: [
        {
          title: 'Les mêmes photos pour tous',
          note: 'Un produit simple et un autre avec des parties fines ou une ouverture',
        },
        {
          title: 'Note chaque essai',
          note: 'Version du modèle, mode, nombre d’images, texture',
        },
        {
          title: 'Télécharge le vrai fichier',
          note: 'Le format que tu livreras, pas une capture',
        },
        { title: 'Ouvre-les tous dans une visionneuse', note: 'Même caméra, même lumière' },
        { title: 'Note face au produit', note: 'Silhouette, dos, matériaux, ouverture du fichier' },
      ],
      scores: ['Confirmé', 'Incertain', 'Faux'],
    },
    pt: {
      steps: [
        {
          title: 'As mesmas fotografias para todas',
          note: 'Um produto simples e outro com peças finas ou uma abertura',
        },
        {
          title: 'Regista cada tentativa',
          note: 'Versão do modelo, modo, número de imagens, textura',
        },
        {
          title: 'Descarrega o ficheiro real',
          note: 'O formato que vais entregar, não uma captura de ecrã',
        },
        { title: 'Abre todos num só visualizador', note: 'A mesma câmara, a mesma luz' },
        { title: 'Avalia contra o produto', note: 'Silhueta, costas, materiais, se abre' },
      ],
      scores: ['Confirmado', 'Duvidoso', 'Errado'],
    },
    de: {
      steps: [
        {
          title: 'Dieselben Fotos für jedes Werkzeug',
          note: 'Ein einfaches Produkt, eines mit dünnen Teilen oder einer Öffnung',
        },
        {
          title: 'Jeden Durchlauf festhalten',
          note: 'Modellversion, Modus, Zahl der Bilder, Textureinstellung',
        },
        {
          title: 'Die echte Datei herunterladen',
          note: 'Das Format, das du auslieferst, kein Screenshot',
        },
        { title: 'Alle Dateien in einem Viewer öffnen', note: 'Gleiche Kamera, gleiches Licht' },
        { title: 'Am Produkt bewerten', note: 'Umriss, Rückseite, Materialien, Datei öffnet sich' },
      ],
      scores: ['Bestätigt', 'Unsicher', 'Falsch'],
    },
    it: {
      steps: [
        {
          title: 'Le stesse foto per ogni strumento',
          note: 'Un prodotto semplice, uno con parti sottili o un’apertura',
        },
        {
          title: 'Annota ogni prova',
          note: 'Versione del modello, modalità, numero di immagini, impostazione delle texture',
        },
        { title: 'Scarica il file vero', note: 'Il formato che consegnerai, non uno screenshot' },
        { title: 'Apri tutti i file in un visualizzatore', note: 'Stessa camera, stessa luce' },
        {
          title: 'Valuta rispetto al prodotto',
          note: 'Sagoma, retro, materiali, il file si apre',
        },
      ],
      scores: ['Confermato', 'Incerto', 'Sbagliato'],
    },
  },
  function GeneratorFairTest({ t }) {
    const icons = [Images, SlidersHorizontal, Download, Eye, ClipboardCheck];
    return (
      <div className="space-y-2">
        {t.steps.map((step, index) => (
          <div key={step.title} className="space-y-2">
            {index > 0 && <FlowArrow />}
            <Node icon={icons[index]} title={step.title} note={step.note} isStrong={index === 4} />
          </div>
        ))}
        <div className="flex flex-wrap justify-center gap-2 pt-1">
          {t.scores.map((score) => (
            <Tag key={score}>{score}</Tag>
          ))}
        </div>
      </div>
    );
  },
);
