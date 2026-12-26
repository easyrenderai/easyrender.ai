import { cn } from '@/lib/utils';
import { defineDiagram } from './kit';

// Guide: 3d-product-rendering.

type Copy = {
  bright: { title: string; ground: string };
  dark: { title: string; ground: string };
  main: string;
  back: string;
  card: [string, string];
  size: (times: string) => string;
  up: (degrees: number) => string;
  camera: string;
  front: (degrees: number) => string;
  scale: string;
};

const COPY: Record<'en' | 'es' | 'de' | 'fr' | 'it' | 'pt', Copy> = {
  en: {
    bright: {
      title: 'Bright and even',
      ground: 'White surroundings, floor that only keeps the shadow',
    },
    dark: { title: 'Dark and dramatic', ground: 'Black surroundings, almost black floor' },
    main: 'Main light',
    back: 'Back light',
    card: ['Black card,', 'for the metal'],
    size: (times) => `${times}× the product`,
    up: (degrees) => `${degrees}° up`,
    camera: 'Camera, 85 mm',
    front: (degrees) => `${degrees}° from the front`,
    scale: 'Seen from above. One square is as wide as the product.',
  },
  es: {
    bright: {
      title: 'Clara y uniforme',
      ground: 'Entorno blanco; del suelo solo queda la sombra',
    },
    dark: { title: 'Oscura y dramática', ground: 'Entorno negro y suelo casi negro' },
    main: 'Luz principal',
    back: 'Contraluz',
    card: ['Cartulina negra,', 'para el metal'],
    size: (times) => `${times}× el producto`,
    up: (degrees) => `a ${degrees}° de altura`,
    camera: 'Cámara, 85 mm',
    front: (degrees) => `a ${degrees}° del frente`,
    scale: 'Visto desde arriba. Cada cuadrado es tan ancho como el producto.',
  },
  de: {
    bright: {
      title: 'Hell und gleichmäßig',
      ground: 'Weiße Umgebung, vom Boden bleibt nur der Schatten',
    },
    dark: { title: 'Dunkel und dramatisch', ground: 'Schwarze Umgebung, fast schwarzer Boden' },
    main: 'Hauptlicht',
    back: 'Gegenlicht',
    card: ['Schwarze Pappe,', 'für das Metall'],
    size: (times) => `${times}× Produktgröße`,
    up: (degrees) => `${degrees}° erhöht`,
    camera: 'Kamera, 85 mm',
    front: (degrees) => `${degrees}° seitlich versetzt`,
    scale: 'Von oben gesehen. Ein Kästchen ist so breit wie das Produkt.',
  },
  fr: {
    bright: {
      title: 'Claire et uniforme',
      ground: 'Environnement blanc, sol qui ne garde que l’ombre',
    },
    dark: { title: 'Sombre et contrastée', ground: 'Environnement noir, sol presque noir' },
    main: 'Lumière principale',
    back: 'Contre-jour',
    card: ['Carton noir,', 'pour le métal'],
    size: (times) => `${times}× le produit`,
    up: (degrees) => `à ${degrees}° de hauteur`,
    camera: 'Caméra, 85 mm',
    front: (degrees) => `à ${degrees}° sur le côté`,
    scale: 'Vu de dessus. Un carreau est aussi large que le produit.',
  },
  it: {
    bright: {
      title: 'Chiara e uniforme',
      ground: 'Ambiente bianco, del pavimento resta solo l’ombra',
    },
    dark: { title: 'Scura e drammatica', ground: 'Ambiente nero, pavimento quasi nero' },
    main: 'Luce principale',
    back: 'Controluce',
    card: ['Cartoncino nero,', 'per il metallo'],
    size: (times) => `${times}× il prodotto`,
    up: (degrees) => `a ${degrees}° di altezza`,
    camera: 'Camera, 85 mm',
    front: (degrees) => `a ${degrees}° dal fronte`,
    scale: 'Visto dall’alto. Un quadretto è largo quanto il prodotto.',
  },
  pt: {
    bright: { title: 'Clara e uniforme', ground: 'Ambiente branco, do chão só fica a sombra' },
    dark: { title: 'Escura e dramática', ground: 'Ambiente preto, chão quase preto' },
    main: 'Luz principal',
    back: 'Contraluz',
    card: ['Cartolina preta,', 'para o metal'],
    size: (times) => `${times}× o produto`,
    up: (degrees) => `a ${degrees}° de altura`,
    camera: 'Câmara, 85 mm',
    front: (degrees) => `${degrees}° para o lado`,
    scale: 'Visto de cima. Cada quadrado tem a largura do produto.',
  },
};

// The sets as tests.py places them (docs/blog/drafts/evidence/3d-product-rendering). Turn is in degrees from
// the camera, minus to its left; height in degrees above the product; distance and size in products.
type Light = {
  name: 'main' | 'back';
  turn: number;
  height: number;
  distance: number;
  size: number;
  /** Where its words go, in drawing units, and the side they line up on. */
  words: { x: number; y: number; anchor: 'start' | 'end' };
  /** How strong its beam looks. */
  beam: string;
};
const CAMERA = { front: 38, height: 9, distance: 3.2 };
/** The black card of the bright set, which stands on the floor for the metal to reflect. */
const CARD = { turn: -66, distance: 1.4, wide: 1.2 };
const BRIGHT: Light[] = [
  {
    name: 'main',
    turn: -45,
    height: 45,
    distance: 2.5,
    size: 2,
    words: { x: 12, y: 462, anchor: 'start' },
    beam: 'opacity-80',
  },
];
const DARK: Light[] = [
  {
    name: 'main',
    turn: -45,
    height: 45,
    distance: 2.5,
    size: 1,
    words: { x: 12, y: 462, anchor: 'start' },
    beam: 'opacity-50',
  },
  {
    name: 'back',
    turn: 150,
    height: 40,
    distance: 2.5,
    size: 1,
    words: { x: 490, y: 150, anchor: 'end' },
    beam: 'opacity-30',
  },
];

const PRODUCT = { x: 215, y: 225 };
const UNIT = 100;
const radians = (degrees: number) => (degrees * Math.PI) / 180;
const round = (value: number) => Math.round(value * 10) / 10;

/** A place on the plan: the camera is straight down from the product, and height shortens the distance. */
function onPlan(turn: number, height: number, distance: number, sideways = 0) {
  const flat = distance * Math.cos(radians(height));
  const [s, c] = [Math.sin(radians(turn)), Math.cos(radians(turn))];
  return {
    x: round(PRODUCT.x + (s * flat + c * sideways) * UNIT),
    y: round(PRODUCT.y + (c * flat - s * sideways) * UNIT),
  };
}

/** The headphones from above: two cups and the band between them, turned away from the camera. */
function ProductFromAbove() {
  return (
    <g
      transform={`translate(${PRODUCT.x} ${PRODUCT.y}) rotate(${CAMERA.front})`}
      className="fill-foreground stroke-background"
      strokeWidth={2.5}
    >
      <rect x={-47} y={-7.5} width={94} height={15} rx={7} />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <rect x={26} y={-19} width={13} height={38} rx={6} className="fill-muted-foreground" />
          <rect x={38} y={-20} width={12} height={40} rx={5} />
        </g>
      ))}
    </g>
  );
}

function Plan({
  lights,
  isBright,
  t,
  locale,
}: {
  lights: Light[];
  isBright: boolean;
  t: Copy;
  locale: string;
}) {
  const number = new Intl.NumberFormat(locale);
  const camera = onPlan(0, CAMERA.height, CAMERA.distance);
  const card = [-CARD.wide / 2, CARD.wide / 2].map((s) => onPlan(CARD.turn, 0, CARD.distance, s));
  const lines = { x: [65, 165, 265, 365, 465], y: [75, 175, 275, 375, 475, 575] };
  const ink = isBright ? 'fill-background' : 'fill-foreground';
  const words = (x: number, y: number, anchor: 'start' | 'end', copy: string[]) =>
    copy.map((line, i) => (
      <text
        key={line}
        x={x}
        y={y + i * 27}
        fontSize={23}
        textAnchor={anchor}
        className={cn(ink, i === 0 && 'font-medium')}
      >
        {line}
      </text>
    ));
  return (
    <svg viewBox="0 0 500 620" className="block h-auto w-full font-sans" aria-hidden>
      <g
        className={cn(
          'fill-none',
          isBright ? 'stroke-background opacity-20' : 'stroke-foreground opacity-15',
        )}
        strokeWidth={1.5}
      >
        {lines.x.map((x) => (
          <path key={x} d={`M${x} 0V620`} />
        ))}
        {lines.y.map((y) => (
          <path key={y} d={`M0 ${y}H500`} />
        ))}
      </g>
      {lights.map(({ name, turn, height, distance, size, beam }) => {
        const [a, b] = [-size / 2, size / 2].map((s) => onPlan(turn, height, distance, s));
        const [near, far] = [-0.42, 0.42].map((s) => onPlan(turn, 0, 0, s));
        if (!a || !b || !near || !far) return null;
        return (
          <g key={name}>
            <path
              d={`M${a.x} ${a.y}L${b.x} ${b.y}L${far.x} ${far.y}L${near.x} ${near.y}z`}
              className={cn('fill-foreground', beam)}
            />
            <path
              d={`M${a.x} ${a.y}L${b.x} ${b.y}`}
              className={isBright ? 'stroke-background' : 'stroke-foreground'}
              strokeWidth={11}
            />
          </g>
        );
      })}
      {isBright && (
        <>
          <path
            d={`M${card.map(({ x, y }) => `${x} ${y}`).join('L')}`}
            className="stroke-background"
            strokeWidth={5}
          />
          {words(12, 142, 'start', t.card)}
        </>
      )}
      <path
        d={`M${camera.x} ${camera.y - 26}V${PRODUCT.y + 62}`}
        className={cn('fill-none', isBright ? 'stroke-background' : 'stroke-foreground')}
        strokeWidth={2}
        strokeDasharray="3 8"
      />
      <ProductFromAbove />
      <g className={ink}>
        <rect x={camera.x - 21} y={camera.y - 6} width={42} height={34} rx={5} />
        <path
          d={`M${camera.x - 9} ${camera.y - 4}L${camera.x - 14} ${camera.y - 22}H${camera.x + 14}L${camera.x + 9} ${camera.y - 4}z`}
        />
      </g>
      {lights.map(({ name, height, size, words: at }) => (
        <g key={name}>
          {words(at.x, at.y, at.anchor, [t[name], t.size(number.format(size)), t.up(height)])}
        </g>
      ))}
      {words(camera.x + 34, camera.y + 12, 'start', [
        t.camera,
        t.front(CAMERA.front),
        t.up(CAMERA.height),
      ])}
    </svg>
  );
}

/** The two light sets side by side and to scale, each on the tone of its own picture. */
export const lightSetup = defineDiagram(COPY, function LightSetup({ t, locale }) {
  return (
    <div>
      <div className="grid gap-3 md:grid-cols-2">
        {[
          { copy: t.bright, lights: BRIGHT, isBright: true },
          { copy: t.dark, lights: DARK, isBright: false },
        ].map(({ copy, lights, isBright }) => (
          <div
            key={copy.title}
            className={cn(
              'overflow-hidden rounded-lg border',
              isBright ? 'bg-foreground/70 text-background' : 'bg-background text-foreground',
            )}
          >
            <div className="px-3 pt-3 pb-2">
              <p className="text-sm font-medium">{copy.title}</p>
              <p className="mt-0.5 text-xs">{copy.ground}</p>
            </div>
            <Plan lights={lights} isBright={isBright} t={t} locale={locale} />
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{t.scale}</p>
    </div>
  );
});
