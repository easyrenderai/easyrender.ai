import {
  Archive,
  FileBox,
  FileCode2,
  Image,
  MessageSquare,
  Monitor,
  Smartphone,
  View,
} from 'lucide-react';
import { intlLocale } from '@/i18n/config';
import { cn } from '@/lib/utils';
import { defineDiagram, FlowArrow, Heading, Node, Tag } from './kit';

// Guides: glb-file and usdz-file.

// The parts of /showcase/clay-vase.glb, read from the file itself (its 12-byte header, the JSON
// chunk and the BIN chunk's buffer views). Bytes, so the bar is drawn to the file's real proportions.
export const CLAY_VASE_GLB = {
  total: 308_448,
  json: 1_404,
  indices: 87_540,
  vertices: 168_120,
  texture: 51_354,
} as const;

/** Kilobytes in the reader's number format: 1.4 KB in English, 1,4 KB in Spanish, pt as pt-PT. */
const kb = (bytes: number, locale: string) =>
  `${(bytes / 1024).toLocaleString(intlLocale(locale), { maximumFractionDigits: bytes < 10_240 ? 1 : 0 })} KB`;

/** What one real GLB holds, drawn in proportion to its bytes, next to the same model as loose glTF files. */
export const glbAnatomy = defineDiagram(
  {
    en: {
      file: 'clay-vase.glb',
      parts: {
        json: { title: 'JSON chunk', note: 'Scene, mesh, material: the description' },
        indices: { title: 'Triangles', note: 'Which vertices form each face' },
        vertices: { title: 'Vertices', note: 'Positions and texture coordinates' },
        texture: { title: 'Texture', note: 'One 1024 px WebP image' },
      },
      bin: 'BIN chunk: the binary data',
      gltf: 'The same model as glTF',
      gltfFiles: ['clay-vase.gltf', 'clay-vase.bin', 'texture.webp'],
      gltfNote: 'Three files that only work while they stay together.',
    },
    es: {
      file: 'clay-vase.glb',
      parts: {
        json: { title: 'Bloque JSON', note: 'Escena, malla y material: la descripción' },
        indices: { title: 'Triángulos', note: 'Qué vértices forman cada cara' },
        vertices: { title: 'Vértices', note: 'Posiciones y coordenadas de textura' },
        texture: { title: 'Textura', note: 'Una imagen WebP de 1024 px' },
      },
      bin: 'Bloque BIN: los datos binarios',
      gltf: 'El mismo modelo en glTF',
      gltfFiles: ['clay-vase.gltf', 'clay-vase.bin', 'texture.webp'],
      gltfNote: 'Tres archivos que solo funcionan si van juntos.',
    },
    fr: {
      file: 'clay-vase.glb',
      parts: {
        json: { title: 'Bloc JSON', note: 'Scène, maillage, matériau : la description' },
        indices: { title: 'Triangles', note: 'Les sommets qui forment chaque face' },
        vertices: { title: 'Sommets', note: 'Positions et coordonnées de texture' },
        texture: { title: 'Texture', note: 'Une image WebP de 1 024 px' },
      },
      bin: 'Bloc BIN : les données binaires',
      gltf: 'Le même modèle en glTF',
      gltfFiles: ['clay-vase.gltf', 'clay-vase.bin', 'texture.webp'],
      gltfNote: 'Trois fichiers qui ne fonctionnent qu’ensemble.',
    },
    de: {
      file: 'clay-vase.glb',
      parts: {
        json: { title: 'JSON-Block', note: 'Beschreibt Szene, Mesh und Material' },
        indices: { title: 'Dreiecke', note: 'Welche Eckpunkte eine Fläche bilden' },
        vertices: { title: 'Eckpunkte', note: 'Positionen und Texturkoordinaten' },
        texture: { title: 'Textur', note: 'Ein WebP-Bild mit 1024 px' },
      },
      bin: 'BIN-Block: die Binärdaten',
      gltf: 'Dasselbe Modell als glTF',
      gltfFiles: ['clay-vase.gltf', 'clay-vase.bin', 'texture.webp'],
      gltfNote: 'Drei Dateien, die zusammenbleiben müssen.',
    },
    it: {
      file: 'clay-vase.glb',
      parts: {
        json: {
          title: 'Blocco JSON',
          note: 'Descrizione di scena, mesh e materiale',
        },
        indices: {
          title: 'Triangoli',
          note: 'Quali vertici formano ogni faccia',
        },
        vertices: {
          title: 'Vertici',
          note: 'Posizioni e coordinate della texture',
        },
        texture: {
          title: 'Texture',
          note: 'Un’immagine WebP da 1024 px',
        },
      },
      bin: 'Blocco BIN: i dati binari',
      gltf: 'Lo stesso modello in glTF',
      gltfFiles: ['clay-vase.gltf', 'clay-vase.bin', 'texture.webp'],
      gltfNote: 'Tre file che funzionano solo se restano insieme.',
    },
    pt: {
      file: 'clay-vase.glb',
      parts: {
        json: {
          title: 'Bloco JSON',
          note: 'Descrição da cena, malha e material',
        },
        indices: {
          title: 'Triângulos',
          note: 'Os vértices de cada face',
        },
        vertices: {
          title: 'Vértices',
          note: 'Posições e coordenadas de textura',
        },
        texture: {
          title: 'Textura',
          note: 'Uma imagem WebP de 1024 px',
        },
      },
      bin: 'Bloco BIN: os dados binários',
      gltf: 'O mesmo modelo em glTF',
      gltfFiles: ['clay-vase.gltf', 'clay-vase.bin', 'texture.webp'],
      gltfNote: 'Três ficheiros que só funcionam em conjunto.',
    },
  },
  function GlbAnatomy({ t, locale }) {
    const parts = [
      { key: 'json', bytes: CLAY_VASE_GLB.json, icon: FileCode2, ...t.parts.json },
      { key: 'indices', bytes: CLAY_VASE_GLB.indices, icon: FileBox, ...t.parts.indices },
      { key: 'vertices', bytes: CLAY_VASE_GLB.vertices, icon: FileBox, ...t.parts.vertices },
      { key: 'texture', bytes: CLAY_VASE_GLB.texture, icon: Image, ...t.parts.texture },
    ];
    const shades = ['bg-foreground', 'bg-foreground/55', 'bg-foreground/35', 'bg-foreground/15'];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <Tag className="text-foreground">{t.file}</Tag>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            {kb(CLAY_VASE_GLB.total, locale)}
          </span>
        </div>
        {/* One bar, each part as wide as its share of the file's bytes. */}
        <div className="flex h-8 overflow-hidden rounded-md border">
          {parts.map((part, index) => (
            <div
              key={part.key}
              className={cn('h-full min-w-1', shades[index])}
              style={{ width: `${(part.bytes / CLAY_VASE_GLB.total) * 100}%` }}
            />
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{t.bin}</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {parts.map((part, index) => (
            <li key={part.key} className="flex items-start gap-2">
              <span className={cn('mt-1 size-3 shrink-0 rounded-sm border', shades[index])} />
              <span className="min-w-0 text-sm leading-snug">
                <span className="font-medium">{part.title}</span>{' '}
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {kb(part.bytes, locale)}
                </span>
                <span className="block text-xs text-muted-foreground">{part.note}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="rounded-md border border-dashed p-3">
          <Heading>{t.gltf}</Heading>
          <div className="mt-2 flex flex-wrap gap-2">
            {t.gltfFiles.map((name) => (
              <Tag key={name}>{name}</Tag>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{t.gltfNote}</p>
        </div>
      </div>
    );
  },
);

/** A USDZ: a zip stored without compression, holding a USD layer and the images it uses. */
export const usdzAnatomy = defineDiagram(
  {
    en: {
      file: 'side-table.usdz',
      zip: 'Zip archive, stored with zero compression',
      layer: {
        title: 'USD layer',
        note: '.usdc (binary) or .usda (text): mesh, materials, size in the file',
      },
      images: { title: 'Texture images', note: 'PNG or JPEG files the layer points to' },
      read: 'Nothing to unpack: the device reads each file straight out of the archive.',
    },
    de: {
      file: 'side-table.usdz',
      zip: 'ZIP-Archiv, ohne Kompression gespeichert',
      layer: {
        title: 'USD-Ebene',
        note: '.usdc (binär) oder .usda (Text): Mesh, Materialien, Größe in der Datei',
      },
      images: { title: 'Texturbilder', note: 'PNG- oder JPEG-Dateien, auf die die Ebene zeigt' },
      read: 'Nichts zu entpacken: das Gerät liest jede Datei direkt aus dem Archiv.',
    },
    fr: {
      file: 'side-table.usdz',
      zip: 'Archive zip sans compression',
      layer: {
        title: 'Couche USD',
        note: '.usdc (binaire) ou .usda (texte) : maillage, matériaux, dimensions enregistrées',
      },
      images: {
        title: 'Images de texture',
        note: 'Fichiers PNG ou JPEG liés à la couche',
      },
      read: 'Aucune extraction : l’appareil lit les fichiers directement dans l’archive.',
    },
    es: {
      file: 'side-table.usdz',
      zip: 'Archivo zip guardado sin compresión',
      layer: {
        title: 'Capa USD',
        note: '.usdc (binario) o .usda (texto): malla, materiales, tamaño guardado',
      },
      images: {
        title: 'Imágenes de textura',
        note: 'Archivos PNG o JPEG a los que apunta la capa',
      },
      read: 'Nada que descomprimir: el dispositivo lee cada archivo directamente del zip.',
    },
    it: {
      file: 'side-table.usdz',
      zip: 'Archivio zip salvato senza compressione',
      layer: {
        title: 'Livello USD',
        note: '.usdc (binario) o .usda (testo): mesh, materiali, dimensione salvata',
      },
      images: { title: 'Immagini di texture', note: 'File PNG o JPEG a cui rimanda il livello' },
      read: 'Niente da estrarre: il dispositivo legge ogni file direttamente dall’archivio.',
    },
    pt: {
      file: 'side-table.usdz',
      zip: 'Arquivo zip guardado sem compressão',
      layer: {
        title: 'Camada USD',
        note: '.usdc (binário) ou .usda (texto): malha, materiais, tamanho guardado',
      },
      images: {
        title: 'Imagens de textura',
        note: 'Ficheiros PNG ou JPEG para que a camada aponta',
      },
      read: 'Nada a extrair: o aparelho lê cada ficheiro diretamente do arquivo.',
    },
  },
  function UsdzAnatomy({ t }) {
    return (
      <div className="space-y-3">
        <div className="rounded-md border border-foreground/60 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Tag className="text-foreground">{t.file}</Tag>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Archive className="size-4" aria-hidden />
              {t.zip}
            </span>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Node icon={FileBox} title={t.layer.title} note={t.layer.note} />
            <Node icon={Image} title={t.images.title} note={t.images.note} />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">{t.read}</p>
      </div>
    );
  },
);

/** The two ways into AR Quick Look on an iPhone, and the two views it opens. */
export const quickLookPath = defineDiagram(
  {
    en: {
      routes: [
        {
          title: 'A web page in Safari',
          note: 'Link with rel="ar" round a preview image; Safari adds an AR badge',
        },
        { title: 'A file in Messages, Mail or Files', note: 'Tap the .usdz attachment' },
      ],
      quickLook: 'AR Quick Look',
      views: [
        { title: 'Object view', note: 'Spin it with one finger' },
        { title: 'AR view', note: 'Camera on, tap the floor to place it' },
      ],
      size: 'AR uses the size stored in the file.',
      android: 'Android does not open USDZ: it shows the GLB in Scene Viewer instead.',
    },
    de: {
      routes: [
        {
          title: 'Eine Webseite in Safari',
          note: 'Link mit rel="ar" um ein Vorschaubild; Safari setzt ein AR-Symbol',
        },
        {
          title: 'Eine Datei in Nachrichten, Mail oder Dateien',
          note: 'Tippe den .usdz-Anhang an',
        },
      ],
      quickLook: 'AR Quick Look',
      views: [
        { title: 'Objektansicht', note: 'Mit einem Finger drehen' },
        { title: 'AR-Ansicht', note: 'Kamera an, auf den Boden tippen' },
      ],
      size: 'AR nutzt die Größe, die in der Datei gespeichert ist.',
      android: 'Android öffnet kein USDZ: es zeigt das GLB im Scene Viewer.',
    },
    fr: {
      routes: [
        {
          title: 'Une page web dans Safari',
          note: 'Lien rel="ar" autour d’une image ; Safari ajoute un badge RA',
        },
        {
          title: 'Un fichier dans Messages, Mail ou Fichiers',
          note: 'Touche la pièce jointe .usdz',
        },
      ],
      quickLook: 'AR Quick Look',
      views: [
        {
          title: 'Vue Objet',
          note: 'Fais-le tourner d’un doigt',
        },
        {
          title: 'Vue RA',
          note: 'Caméra activée, touche le sol pour le placer',
        },
      ],
      size: 'La RA utilise la taille enregistrée dans le fichier.',
      android: 'Android n’ouvre pas les fichiers USDZ : il affiche le GLB dans Scene Viewer.',
    },
    es: {
      routes: [
        {
          title: 'Una página web en Safari',
          note: 'Enlace con rel="ar" alrededor de una imagen; Safari añade una insignia de RA',
        },
        { title: 'Un archivo en Mensajes, Mail o Archivos', note: 'Pulsa el adjunto .usdz' },
      ],
      quickLook: 'AR Quick Look',
      views: [
        { title: 'Vista de objeto', note: 'Gíralo con un dedo' },
        { title: 'Vista de RA', note: 'Cámara activa, pulsa el suelo para colocarlo' },
      ],
      size: 'La RA usa el tamaño guardado en el archivo.',
      android: 'Android no abre USDZ: muestra el GLB en Scene Viewer.',
    },
    it: {
      routes: [
        {
          title: 'Una pagina web in Safari',
          note: 'Link con rel="ar" attorno a un’immagine; Safari aggiunge un simbolo AR',
        },
        { title: 'Un file in Messaggi, Mail o File', note: 'Tocca l’allegato .usdz' },
      ],
      quickLook: 'AR Quick Look',
      views: [
        { title: 'Vista Oggetto', note: 'Giralo con un dito' },
        { title: 'Vista AR', note: 'Fotocamera attiva, tocca il pavimento per posarlo' },
      ],
      size: 'La AR usa la dimensione salvata nel file.',
      android: 'Android non apre gli USDZ: mostra il GLB in Scene Viewer.',
    },
    pt: {
      routes: [
        {
          title: 'Uma página web no Safari',
          note: 'Ligação com rel="ar" à volta de uma imagem; o Safari junta um ícone de RA',
        },
        {
          title: 'Um ficheiro nas Mensagens, no Mail ou nos Ficheiros',
          note: 'Toca no anexo .usdz',
        },
      ],
      quickLook: 'AR Quick Look',
      views: [
        { title: 'Vista de objeto', note: 'Roda-o com um dedo' },
        { title: 'Vista de RA', note: 'Câmara ligada, toca no chão para o pousar' },
      ],
      size: 'A RA usa o tamanho guardado no ficheiro.',
      android: 'O Android não abre USDZ: mostra o GLB no Scene Viewer.',
    },
  },
  function QuickLookPath({ t }) {
    const routeIcons = [Monitor, MessageSquare];
    const viewIcons = [Smartphone, View];
    return (
      <div className="space-y-2">
        <div className="grid gap-2 sm:grid-cols-2">
          {t.routes.map((route, index) => (
            <Node
              key={route.title}
              icon={routeIcons[index]}
              title={route.title}
              note={route.note}
            />
          ))}
        </div>
        <FlowArrow />
        <div className="rounded-md border border-foreground/60 p-2">
          <Heading>{t.quickLook}</Heading>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {t.views.map((view, index) => (
              <Node key={view.title} icon={viewIcons[index]} title={view.title} note={view.note} />
            ))}
          </div>
        </div>
        <ul className="space-y-1 pt-1 text-xs text-muted-foreground">
          <li>{t.size}</li>
          <li>{t.android}</li>
        </ul>
      </div>
    );
  },
);
