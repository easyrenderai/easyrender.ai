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
        { sides: 8, title: '8 segments', note: ['Corners', 'show'] },
        { sides: 16, title: '16 segments', note: ['Smooth', 'when small'] },
        { sides: 48, title: '48 segments', note: ['Smooth', 'up close'] },
      ],
    },
    es: {
      columns: [
        { sides: 8, title: '8 segmentos', note: ['Se ven', 'esquinas'] },
        { sides: 16, title: '16 segmentos', note: ['Liso si se', 've pequeño'] },
        { sides: 48, title: '48 segmentos', note: ['Liso', 'de cerca'] },
      ],
    },
    fr: {
      columns: [
        { sides: 8, title: '8 segments', note: ['Les angles', 'se voient'] },
        { sides: 16, title: '16 segments', note: ['Lisse', 'vu de loin'] },
        { sides: 48, title: '48 segments', note: ['Lisse', 'de près'] },
      ],
    },
    pt: {
      columns: [
        { sides: 8, title: '8 segmentos', note: ['Veem-se', 'cantos'] },
        { sides: 16, title: '16 segmentos', note: ['Liso quando', 'pequeno'] },
        { sides: 48, title: '48 segmentos', note: ['Liso', 'ao perto'] },
      ],
    },
    de: {
      columns: [
        { sides: 8, title: '8 Segmente', note: ['Ecken', 'sichtbar'] },
        { sides: 16, title: '16 Segmente', note: ['Glatt,', 'wenn klein'] },
        { sides: 48, title: '48 Segmente', note: ['Glatt aus', 'der Nähe'] },
      ],
    },
    it: {
      columns: [
        { sides: 8, title: '8 segmenti', note: ['Si vedono', 'gli angoli'] },
        { sides: 16, title: '16 segmenti', note: ['Liscio se', 'visto piccolo'] },
        { sides: 48, title: '48 segmenti', note: ['Liscio', 'da vicino'] },
      ],
    },
  },
  function SilhouetteSegments({ t }) {
    // Each note is two short lines, so the three 185-unit columns never touch in any language.
    return (
      <Drawing viewBox="0 0 560 300">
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
              {column.note.map((line, lineIndex) => (
                <Label
                  key={line}
                  x={cx}
                  y={244 + lineIndex * 28}
                  textAnchor="middle"
                  isMuted
                  fontSize={22}
                >
                  {line}
                </Label>
              ))}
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
    fr: {
      ask: [
        'Change-t-il la silhouette sous un angle ?',
        'Accroche-t-il la lumière comme un relief quand le produit tourne ?',
      ],
      yes: 'Oui',
      no: 'Non',
      geometry: {
        title: 'Garde-le en géométrie',
        note: 'Pieds, poignées, bords, ouvertures, jeux entre les pièces',
      },
      normal: {
        title: 'Bake-le dans une normal map',
        note: 'Coutures, sculptures peu profondes, surpiqûres, joints',
      },
      colour: {
        title: 'Laisse-le dans la texture de couleur',
        note: 'Fil du bois, imprimé, veines du marbre, trame du tissu',
      },
    },
    pt: {
      ask: [
        'Muda o contorno a partir de algum ângulo?',
        'Apanha luz como relevo quando o produto roda?',
      ],
      yes: 'Sim',
      no: 'Não',
      geometry: {
        title: 'Mantém-no como geometria',
        note: 'Pernas, pegas, rebordos, aberturas, folgas entre peças',
      },
      normal: {
        title: 'Faz o bake num mapa de normais',
        note: 'Costuras, entalhes pouco fundos, pespontos, juntas',
      },
      colour: {
        title: 'Deixa-o na textura de cor',
        note: 'Veio da madeira, estampado, veios do mármore, trama do tecido',
      },
    },
    de: {
      ask: [
        'Ändert es aus irgendeinem Winkel den Umriss?',
        'Fängt es beim Drehen Licht wie ein Relief?',
      ],
      yes: 'Ja',
      no: 'Nein',
      geometry: {
        title: 'Als Geometrie behalten',
        note: 'Beine, Griffe, Ränder, Öffnungen, Fugen zwischen Teilen',
      },
      normal: {
        title: 'In eine Normal Map backen',
        note: 'Nähte, flache Schnitzereien, Steppnähte, Fugenlinien',
      },
      colour: {
        title: 'In der Farbtextur lassen',
        note: 'Holzmaserung, Druck, Marmoräderung, Stoffbindung',
      },
    },
    it: {
      ask: [
        'Cambia la sagoma da qualche angolazione?',
        'Prende la luce come un rilievo quando il prodotto ruota?',
      ],
      yes: 'Sì',
      no: 'No',
      geometry: {
        title: 'Tienilo come geometria',
        note: 'Gambe, maniglie, bordi, aperture, spazi tra le parti',
      },
      normal: {
        title: 'Fanne il bake in una normal map',
        note: 'Cuciture, intagli poco profondi, impunture, linee dei pannelli',
      },
      colour: {
        title: 'Lascialo nella texture di colore',
        note: 'Venatura del legno, stampa, venature del marmo, trama del tessuto',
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
