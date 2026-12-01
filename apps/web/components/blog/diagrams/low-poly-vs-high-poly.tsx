import { Brush, Layers, Shapes } from 'lucide-react';
import { Drawing, defineDiagram, FlowArrow, Label, Node, SHAPE } from './kit';

// Guide: low-poly-vs-high-poly.

/** The points of a regular polygon with `sides` corners, as an SVG points string. */
const polygon = (cx: number, cy: number, r: number, sides: number) =>
  Array.from({ length: sides }, (_, index) => {
    const angle = (index / sides) * Math.PI * 2 - Math.PI / 2;
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
  }).join(' ');

/** The same round rim drawn with more and more straight segments: where the outline stops showing facets. */
export const silhouetteSegments = defineDiagram(
  {
    en: {
      columns: [
        { sides: 8, title: '8 segments', note: 'Corners show' },
        { sides: 16, title: '16 segments', note: 'Smooth when small' },
        { sides: 48, title: '48 segments', note: 'Smooth up close' },
      ],
    },
    es: {
      columns: [
        { sides: 8, title: '8 segmentos', note: 'Se ven esquinas' },
        { sides: 16, title: '16 segmentos', note: 'Liso si se ve pequeño' },
        { sides: 48, title: '48 segmentos', note: 'Liso de cerca' },
      ],
    },
  },
  function SilhouetteSegments({ t }) {
    return (
      <Drawing viewBox="0 0 560 270">
        {t.columns.map((column, index) => {
          const cx = 95 + index * 185;
          return (
            <g key={column.sides}>
              <polygon
                points={polygon(cx, 100, 72, column.sides)}
                className={SHAPE}
                strokeWidth={2.5}
                strokeLinejoin="round"
              />
              <Label x={cx} y={212} textAnchor="middle">
                {column.title}
              </Label>
              <Label x={cx} y={244} textAnchor="middle" isMuted fontSize={22}>
                {column.note}
              </Label>
            </g>
          );
        })}
      </Drawing>
    );
  },
);

/** Where a detail should live: in the mesh, in a normal map or in the colour texture. */
export const geometryOrTexture = defineDiagram(
  {
    en: {
      ask: [
        'Does it change the outline from any angle?',
        'Does it catch light as relief when the product turns?',
      ],
      yes: 'Yes',
      no: 'No',
      geometry: {
        title: 'Keep it as geometry',
        note: 'Legs, handles, rims, openings, gaps between parts',
      },
      normal: {
        title: 'Bake it into a normal map',
        note: 'Seams, shallow carving, stitching, panel lines',
      },
      colour: {
        title: 'Leave it in the colour texture',
        note: 'Wood grain, print, marble veining, fabric weave',
      },
    },
    es: {
      ask: [
        '¿Cambia el contorno desde algún ángulo?',
        '¿Recoge luz como relieve al girar el producto?',
      ],
      yes: 'Sí',
      no: 'No',
      geometry: {
        title: 'Mantenlo como geometría',
        note: 'Patas, asas, bordes, aberturas, holguras entre piezas',
      },
      normal: {
        title: 'Hornéalo en un mapa de normales',
        note: 'Costuras, tallas poco profundas, pespuntes, juntas',
      },
      colour: {
        title: 'Déjalo en la textura de color',
        note: 'Veta de madera, estampado, vetas de mármol, trama de tela',
      },
    },
  },
  function GeometryOrTexture({ t }) {
    return (
      <div className="space-y-2">
        <Node title={t.ask[0]} isStrong />
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">{t.yes}</p>
            <Node icon={Shapes} title={t.geometry.title} note={t.geometry.note} />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">{t.no}</p>
            <Node title={t.ask[1]} isStrong />
            <FlowArrow />
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">{t.yes}</p>
                <Node icon={Layers} title={t.normal.title} note={t.normal.note} />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">{t.no}</p>
                <Node icon={Brush} title={t.colour.title} note={t.colour.note} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);
