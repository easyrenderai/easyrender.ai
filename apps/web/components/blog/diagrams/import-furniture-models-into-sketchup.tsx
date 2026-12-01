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
      red: 'red: width',
      green: 'green: depth',
      blue: 'blue: up',
    },
    es: {
      origin: 'Punto de inserción',
      originNote: 'esquina trasera, en el suelo',
      red: 'rojo: ancho',
      green: 'verde: fondo',
      blue: 'azul: arriba',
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
        <Label x={540} y={origin.y + 36} textAnchor="end">
          {t.red}
        </Label>
        <Label x={origin.x - 120} y={origin.y + 122}>
          {t.green}
        </Label>
        <Label x={origin.x + 10} y={origin.y - 196}>
          {t.blue}
        </Label>
        <circle cx={222} cy={318} r={8} className="fill-foreground" />
        <Label x={240} y={326}>
          {t.origin}
        </Label>
        <Label x={240} y={354} isMuted>
          {t.originNote}
        </Label>
      </Drawing>
    );
  },
);
