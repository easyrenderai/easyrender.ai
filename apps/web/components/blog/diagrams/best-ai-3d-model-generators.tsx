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
