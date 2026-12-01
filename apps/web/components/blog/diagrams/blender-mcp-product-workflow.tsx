import { Bot, Camera, FileBox, FolderOpen, Image, ListTree, ScanEye } from 'lucide-react';
import { defineDiagram, FlowArrow, Heading, Node } from './kit';

// Guide: blender-mcp-product-workflow.

/** Who does what: the model comes from a photo, you hand over a file, Claude edits a scene copy. */
export const blenderMcpHandoff = defineDiagram(
  {
    en: {
      model: 'The product model',
      photo: { title: 'Product photo', note: 'Free preview, review, then the paid build' },
      file: { title: 'GLB or .blend file', note: 'Saved in a local folder you choose' },
      you: 'You',
      copy: { title: 'A copy of the scene', note: 'The master file stays closed' },
      claude: 'Claude with a Blender MCP connector',
      list: { title: 'List the objects', note: 'Confirm the product name first' },
      stage: { title: 'Place, frame and light', note: 'One instruction at a time' },
      check: { title: 'Look and render a still', note: 'Screenshot or render to a path' },
      rule: 'The scene changes around the product. The mesh and its materials stay as delivered.',
    },
    es: {
      model: 'El modelo del producto',
      photo: {
        title: 'Foto del producto',
        note: 'Previsualización gratis, revisión y luego el 3D de pago',
      },
      file: { title: 'Archivo GLB o .blend', note: 'Guardado en una carpeta local que eliges tú' },
      you: 'Tú',
      copy: { title: 'Una copia de la escena', note: 'El archivo maestro sigue cerrado' },
      claude: 'Claude con un conector MCP de Blender',
      list: { title: 'Lista los objetos', note: 'Comprueba antes el nombre del producto' },
      stage: { title: 'Coloca, encuadra e ilumina', note: 'Una instrucción cada vez' },
      check: { title: 'Mira y renderiza una imagen', note: 'Captura o render en una ruta' },
      rule: 'La escena cambia alrededor del producto. La malla y sus materiales quedan como llegaron.',
    },
  },
  function BlenderMcpHandoff({ t }) {
    return (
      <div className="space-y-2">
        <div className="rounded-md border p-2">
          <Heading>{t.model}</Heading>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <Node icon={Image} title={t.photo.title} note={t.photo.note} />
            <Node icon={FileBox} title={t.file.title} note={t.file.note} />
          </div>
        </div>
        <FlowArrow />
        <div className="rounded-md border p-2">
          <Heading>{t.you}</Heading>
          <div className="mt-2">
            <Node icon={FolderOpen} title={t.copy.title} note={t.copy.note} />
          </div>
        </div>
        <FlowArrow />
        <div className="rounded-md border border-foreground/60 p-2">
          <Heading>{t.claude}</Heading>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            <Node icon={ListTree} title={t.list.title} note={t.list.note} />
            <Node icon={Camera} title={t.stage.title} note={t.stage.note} />
            <Node icon={ScanEye} title={t.check.title} note={t.check.note} />
          </div>
        </div>
        <p className="flex items-start gap-2 pt-1 text-xs text-muted-foreground">
          <Bot className="mt-0.5 size-4 shrink-0" aria-hidden />
          {t.rule}
        </p>
      </div>
    );
  },
);
