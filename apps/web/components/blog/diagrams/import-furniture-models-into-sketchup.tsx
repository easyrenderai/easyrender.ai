import { Box, Globe, Monitor } from 'lucide-react';
import {
  Drawing,
  defineDiagram,
  FlowArrow,
  Heading,
  Label,
  LINE,
  Node,
  SHAPE,
  SOFT,
  Tag,
} from './kit';

// Guide: import-furniture-models-into-sketchup.

/** Which SketchUp you have decides the file you import; every route ends in a component. */
export const sketchupImportRoutes = defineDiagram(
  {
    en: {
      question: 'Which SketchUp do you have?',
      routes: [
        {
          title: 'Desktop, Pro or Studio, 2024 or later',
          note: 'File → Import, choose the .glb, keep Preserve Drawing Origin on',
          file: '.glb',
        },
        {
          title: 'SketchUp for Web with a subscription',
          note: 'glTF is not on its import list: bring a COLLADA file zipped with its textures',
          file: '.dae + textures',
        },
        {
          title: 'SketchUp Free in the browser',
          note: 'Imports .skp, .jpg and .png only: save a .skp from a desktop copy first',
          file: '.skp',
        },
      ],
      end: {
        title: 'Make Component',
        note: 'Name it, set the axes at the base, glue to horizontal',
      },
    },
    es: {
      question: '¿Qué SketchUp tienes?',
      routes: [
        {
          title: 'Escritorio, Pro o Studio, 2024 o posterior',
          note: 'Archivo → Importar, elige el .glb y deja activado Conservar el origen del dibujo',
          file: '.glb',
        },
        {
          title: 'SketchUp para web con suscripción',
          note: 'glTF no está en su lista de importación: lleva un COLLADA comprimido con sus texturas',
          file: '.dae + texturas',
        },
        {
          title: 'SketchUp Free en el navegador',
          note: 'Solo importa .skp, .jpg y .png: guarda antes un .skp desde una copia de escritorio',
          file: '.skp',
        },
      ],
      end: {
        title: 'Crear componente',
        note: 'Ponle nombre, fija los ejes en la base y pégalo a superficies horizontales',
      },
    },
    fr: {
      question: 'Quel SketchUp as-tu ?',
      routes: [
        {
          title: 'Bureau, Pro ou Studio, 2024 et après',
          note: 'Fichier → Importer, choisis le .glb et garde l’origine du dessin',
          file: '.glb',
        },
        {
          title: 'SketchUp pour le Web avec abonnement',
          note: 'Le glTF n’est pas dans sa liste d’import : apporte un COLLADA zippé avec ses textures',
          file: '.dae + textures',
        },
        {
          title: 'SketchUp Free dans le navigateur',
          note: 'Importe seulement .skp, .jpg et .png : enregistre d’abord un .skp depuis une version bureau',
          file: '.skp',
        },
      ],
      end: {
        title: 'Créer un composant',
        note: 'Nomme-le, place les axes à la base et colle-le aux surfaces horizontales',
      },
    },
    pt: {
      question: 'Que SketchUp tens?',
      routes: [
        {
          title: 'Desktop, Pro ou Studio, 2024 ou posterior',
          note: 'File → Import, escolhe o .glb e deixa Preserve Drawing Origin ligado',
          file: '.glb',
        },
        {
          title: 'SketchUp for Web com subscrição',
          note: 'O glTF não está na lista de importação: leva um COLLADA comprimido com as texturas',
          file: '.dae + texturas',
        },
        {
          title: 'SketchUp Free no navegador',
          note: 'Só importa .skp, .jpg e .png: grava primeiro um .skp numa cópia desktop',
          file: '.skp',
        },
      ],
      end: {
        title: 'Make Component',
        note: 'Dá-lhe um nome, põe os eixos na base e cola-o a superfícies horizontais',
      },
    },
    de: {
      question: 'Welches SketchUp hast du?',
      routes: [
        {
          title: 'Desktop, Pro oder Studio, ab 2024',
          note: 'Datei → Importieren, die .glb wählen, Zeichnungsursprung beibehalten',
          file: '.glb',
        },
        {
          title: 'SketchUp for Web im Abo',
          note: 'glTF steht nicht auf der Importliste: eine COLLADA-Datei mit ihren Texturen zippen',
          file: '.dae + Texturen',
        },
        {
          title: 'SketchUp Free im Browser',
          note: 'Importiert nur .skp, .jpg und .png: erst in einer Desktop-Kopie eine .skp speichern',
          file: '.skp',
        },
      ],
      end: {
        title: 'Komponente erstellen',
        note: 'Benennen, Achsen an die Basis legen, Kleben an: Horizontal',
      },
    },
    it: {
      question: 'Quale SketchUp hai?',
      routes: [
        {
          title: 'Desktop, Pro o Studio, 2024 o successivo',
          note: 'File → Import, scegli il .glb e lascia attivo Preserve Drawing Origin',
          file: '.glb',
        },
        {
          title: 'SketchUp for Web in abbonamento',
          note: 'Il glTF non è tra i formati importabili: porta un COLLADA zippato con le texture',
          file: '.dae + texture',
        },
        {
          title: 'SketchUp Free nel browser',
          note: 'Importa solo .skp, .jpg e .png: salva prima un .skp da una copia desktop',
          file: '.skp',
        },
      ],
      end: {
        title: 'Make Component',
        note: 'Dagli un nome, metti gli assi alla base, incollalo alle superfici orizzontali',
      },
    },
  },
  function SketchupImportRoutes({ t }) {
    const icons = [Monitor, Globe, Globe];
    return (
      <div className="space-y-2">
        <Heading>{t.question}</Heading>
        <div className="grid gap-2 sm:grid-cols-3">
          {t.routes.map((route, index) => (
            <div key={route.title} className="flex flex-col gap-2">
              <Node
                icon={icons[index]}
                title={route.title}
                note={route.note}
                isStrong={index === 0}
                className="flex-1"
              />
              <Tag className="self-start">{route.file}</Tag>
            </div>
          ))}
        </div>
        <FlowArrow />
        <Node icon={Box} title={t.end.title} note={t.end.note} isStrong />
      </div>
    );
  },
);

/** A sideboard as a box, with the component axes set at its back corner on the floor. */
export const componentInsertionPoint = defineDiagram(
  {
    en: {
      origin: 'Insertion point',
      originNote: 'back corner, on the floor',
      width: 'Width',
      depth: 'Depth',
      height: 'Height',
    },
    es: {
      origin: 'Punto de inserción',
      originNote: 'esquina trasera, en el suelo',
      width: 'Ancho',
      depth: 'Fondo',
      height: 'Alto',
    },
    fr: {
      origin: 'Point d’insertion',
      originNote: 'coin arrière, au sol',
      width: 'Largeur',
      depth: 'Profondeur',
      height: 'Hauteur',
    },
    pt: {
      origin: 'Ponto de inserção',
      originNote: 'canto de trás, no chão',
      width: 'Largura',
      depth: 'Profundidade',
      height: 'Altura',
    },
    de: {
      origin: 'Einfügepunkt',
      originNote: 'hintere Ecke, am Boden',
      width: 'Breite',
      depth: 'Tiefe',
      height: 'Höhe',
    },
    it: {
      origin: 'Punto di inserimento',
      originNote: 'angolo posteriore, a terra',
      width: 'Larghezza',
      depth: 'Profondità',
      height: 'Altezza',
    },
  },
  function ComponentInsertionPoint({ t }) {
    // Oblique box: the front face, the depth offset going up and right, the origin at the hidden
    // back-left-bottom corner.
    const front = { x: 110, y: 170, w: 250, h: 120 };
    const depth = { dx: 70, dy: -55 };
    const origin = { x: front.x + depth.dx, y: front.y + front.h + depth.dy };
    return (
      <Drawing viewBox="0 0 560 380">
        {/* hidden back edges */}
        <path
          d={`M${origin.x} ${origin.y} L${origin.x + front.w} ${origin.y} M${origin.x} ${origin.y} L${origin.x} ${origin.y - front.h}`}
          className={SOFT}
          strokeWidth={2}
          strokeDasharray="6 6"
        />
        {/* top face */}
        <path
          d={`M${front.x} ${front.y} L${front.x + depth.dx} ${front.y + depth.dy} L${front.x + front.w + depth.dx} ${front.y + depth.dy} L${front.x + front.w} ${front.y} Z`}
          className={SHAPE}
          strokeWidth={2}
        />
        {/* right face */}
        <path
          d={`M${front.x + front.w} ${front.y} L${front.x + front.w + depth.dx} ${front.y + depth.dy} L${front.x + front.w + depth.dx} ${front.y + front.h + depth.dy} L${front.x + front.w} ${front.y + front.h} Z`}
          className={SHAPE}
          strokeWidth={2}
        />
        {/* front face */}
        <rect
          x={front.x}
          y={front.y}
          width={front.w}
          height={front.h}
          className={SHAPE}
          strokeWidth={2}
        />
        <line
          x1={front.x + front.w / 2}
          y1={front.y}
          x2={front.x + front.w / 2}
          y2={front.y + front.h}
          className={LINE}
          strokeWidth={1.5}
        />
        {/* axes from the origin */}
        <line x1={origin.x} y1={origin.y} x2={540} y2={origin.y} className={LINE} strokeWidth={3} />
        <line
          x1={origin.x}
          y1={origin.y}
          x2={origin.x - 120}
          y2={origin.y + 94}
          className={LINE}
          strokeWidth={3}
        />
        <line
          x1={origin.x}
          y1={origin.y}
          x2={origin.x}
          y2={origin.y - 190}
          className={LINE}
          strokeWidth={3}
        />
        <circle cx={origin.x} cy={origin.y} r={8} className="fill-foreground" />
        {/* The axes are named by what they measure: the drawing is greyscale, so no colour names. */}
        <Label x={540} y={origin.y + 36} textAnchor="end">
          {t.width}
        </Label>
        <Label x={origin.x - 120} y={origin.y + 122}>
          {t.depth}
        </Label>
        <Label x={origin.x + 10} y={origin.y - 196}>
          {t.height}
        </Label>
        {/* One point only: a leader line ties the note to the origin instead of a second dot. */}
        <line
          x1={origin.x + 5}
          y1={origin.y + 7}
          x2={242}
          y2={322}
          className={SOFT}
          strokeWidth={2}
          strokeDasharray="4 4"
        />
        <Label x={250} y={334}>
          {t.origin}
        </Label>
        <Label x={250} y={362} isMuted>
          {t.originNote}
        </Label>
      </Drawing>
    );
  },
);
