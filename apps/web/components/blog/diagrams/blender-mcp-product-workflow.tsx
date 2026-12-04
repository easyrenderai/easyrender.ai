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
    fr: {
      model: 'Le modèle du produit',
      photo: {
        title: 'Photo produit',
        note: 'Aperçu gratuit, vérification, puis construction payante',
      },
      file: {
        title: 'Fichier GLB ou .blend',
        note: 'Enregistré dans un dossier local de ton choix',
      },
      you: 'Toi',
      copy: { title: 'Une copie de la scène', note: 'Le fichier maître reste fermé' },
      claude: 'Claude avec un connecteur MCP pour Blender',
      list: { title: 'Lister les objets', note: 'Confirme d’abord le nom du produit' },
      stage: { title: 'Placer, cadrer et éclairer', note: 'Une instruction à la fois' },
      check: {
        title: 'Regarder et rendre une image',
        note: 'Capture d’écran ou rendu vers un chemin',
      },
      rule: 'La scène change autour du produit. Le maillage et ses matériaux restent tels que livrés.',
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
    pt: {
      model: 'O modelo do produto',
      photo: {
        title: 'Fotografia do produto',
        note: 'Pré-visualização grátis, revisão e depois o 3D pago',
      },
      file: { title: 'Ficheiro GLB ou .blend', note: 'Guardado numa pasta local à tua escolha' },
      you: 'Tu',
      copy: { title: 'Uma cópia da cena', note: 'O ficheiro mestre fica fechado' },
      claude: 'O Claude com um conector MCP do Blender',
      list: { title: 'Lista os objetos', note: 'Confirma primeiro o nome do produto' },
      stage: { title: 'Coloca, enquadra e ilumina', note: 'Uma instrução de cada vez' },
      check: {
        title: 'Observa e faz o render de uma imagem',
        note: 'Captura ou render num caminho',
      },
      rule: 'A cena muda à volta do produto. A malha e os materiais ficam como chegaram.',
    },
    it: {
      model: 'Il modello del prodotto',
      photo: {
        title: 'Foto del prodotto',
        note: 'Anteprima gratuita, revisione, poi la costruzione a pagamento',
      },
      file: { title: 'File GLB o .blend', note: 'Salvato in una cartella locale che scegli tu' },
      you: 'Tu',
      copy: { title: 'Una copia della scena', note: 'Il file master resta chiuso' },
      claude: 'Claude con un connettore MCP per Blender',
      list: { title: 'Elenca gli oggetti', note: 'Prima conferma il nome del prodotto' },
      stage: { title: 'Posiziona, inquadra e illumina', note: 'Un’istruzione per volta' },
      check: {
        title: 'Guarda e renderizza un’immagine',
        note: 'Screenshot o render in un percorso',
      },
      rule: 'La scena cambia intorno al prodotto. La mesh e i suoi materiali restano come consegnati.',
    },
    de: {
      model: 'Das Produktmodell',
      photo: {
        title: 'Produktfoto',
        note: 'Kostenlose Vorschau, Prüfung, dann der bezahlte Bau',
      },
      file: { title: 'GLB- oder .blend-Datei', note: 'In einem lokalen Ordner deiner Wahl' },
      you: 'Du',
      copy: { title: 'Eine Kopie der Szene', note: 'Die Master-Datei bleibt geschlossen' },
      claude: 'Claude mit einem Blender-MCP-Connector',
      list: { title: 'Objekte auflisten', note: 'Zuerst den Produktnamen bestätigen' },
      stage: { title: 'Platzieren, rahmen, beleuchten', note: 'Eine Anweisung nach der anderen' },
      check: {
        title: 'Ansehen und ein Standbild rendern',
        note: 'Screenshot oder Rendering in einen Pfad',
      },
      rule: 'Die Szene ändert sich um das Produkt herum. Mesh und Materialien bleiben wie geliefert.',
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
