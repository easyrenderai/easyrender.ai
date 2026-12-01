import { Cloud, Code, Link2, Server, Smartphone, Upload } from 'lucide-react';
import { defineDiagram, FlowArrow, Heading, Node } from './kit';

// Guide: sketchfab (Sketchfab alternatives).

/** The two ways to publish a model: a platform's hosted page, or the GLB on your own page. */
export const hostedVsSelfHosted = defineDiagram(
  {
    en: {
      hosted: {
        heading: 'Hosted model page',
        steps: [
          { title: 'Upload the file', note: 'Sketchfab, p3d.in or Vectary' },
          { title: 'The platform serves its viewer', note: 'On its page, under its rules' },
          { title: 'Share the link or its iframe', note: 'The model stays on their servers' },
        ],
        owner: 'The platform sets upload limits, branding and what sits around the model.',
      },
      own: {
        heading: 'Your own page',
        steps: [
          { title: 'Put the GLB on your hosting', note: 'Store files, CDN or server' },
          { title: 'Add a viewer to the page', note: 'For example model-viewer' },
          { title: 'AR opens from the same file', note: 'Scene Viewer or Quick Look' },
        ],
        owner: 'You keep the file and the page, and you look after both.',
      },
      both: 'Either way, keep the source file and test the result logged out, on a phone.',
    },
    es: {
      hosted: {
        heading: 'Página alojada',
        steps: [
          { title: 'Subes el archivo', note: 'Sketchfab, p3d.in o Vectary' },
          { title: 'La plataforma muestra su visor', note: 'En su página y con sus reglas' },
          { title: 'Compartes el enlace o su iframe', note: 'El modelo sigue en sus servidores' },
        ],
        owner: 'La plataforma decide los límites de subida, la marca y lo que rodea al modelo.',
      },
      own: {
        heading: 'Tu propia página',
        steps: [
          { title: 'Subes el GLB a tu alojamiento', note: 'Archivos de la tienda, CDN o servidor' },
          { title: 'Añades un visor a la página', note: 'Por ejemplo, model-viewer' },
          { title: 'La RA sale del mismo archivo', note: 'Scene Viewer o Quick Look' },
        ],
        owner: 'El archivo y la página son tuyos, y el mantenimiento también.',
      },
      both: 'En los dos casos, guarda el archivo original y prueba el resultado sin iniciar sesión y en el móvil.',
    },
  },
  function HostedVsSelfHosted({ t }) {
    const columns = [
      { ...t.hosted, icons: [Upload, Cloud, Link2] },
      { ...t.own, icons: [Server, Code, Smartphone] },
    ];
    return (
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          {columns.map((column, columnIndex) => (
            <div
              key={column.heading}
              className={
                columnIndex === 1
                  ? 'space-y-2 rounded-md border border-foreground/60 p-3'
                  : 'space-y-2 rounded-md border p-3'
              }
            >
              <Heading>{column.heading}</Heading>
              {column.steps.map((step, index) => (
                <div key={step.title} className="space-y-2">
                  {index > 0 && <FlowArrow />}
                  <Node icon={column.icons[index]} title={step.title} note={step.note} />
                </div>
              ))}
              <p className="pt-1 text-xs text-muted-foreground">{column.owner}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{t.both}</p>
      </div>
    );
  },
);
