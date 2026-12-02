import { Drawing, defineDiagram, Label, LINE, SHAPE, SOFT } from './kit';

// Guide: jewelry-photography.

/** The set from above: a light behind a diffusion panel, a white card opposite, black strips. */
export const jewelryLightSetup = defineDiagram(
  {
    en: {
      light: 'Light',
      diffusion: ['Diffusion', 'tracing paper'],
      white: ['White card', 'fills the shadow'],
      black: 'Black strips draw the edges',
      ring: 'Ring',
      camera: ['Camera on a tripod', 'focus locked'],
    },
    fr: {
      light: 'Lumière',
      diffusion: ['Diffuseur', 'papier calque'],
      white: ['Carton blanc', 'débouche l’ombre'],
      black: 'Bandes noires pour les bords',
      ring: 'Bague',
      camera: ['Appareil sur trépied', 'mise au point fixe'],
    },
    es: {
      light: 'Luz',
      diffusion: ['Difusor', 'papel vegetal'],
      white: ['Cartulina blanca', 'rellena la sombra'],
      black: 'Tiras negras marcan los bordes',
      ring: 'Anillo',
      camera: ['Cámara en trípode', 'enfoque fijo'],
    },
    pt: {
      light: 'Luz',
      diffusion: ['Difusor', 'papel vegetal'],
      white: ['Cartão branco', 'preenche a sombra'],
      black: 'Tiras pretas desenham as arestas',
      ring: 'Anel',
      camera: ['Câmara num tripé', 'foco bloqueado'],
    },
    de: {
      light: 'Licht',
      diffusion: ['Diffusor', 'Transparentpapier'],
      white: ['Weiße Karte', 'hellt Schatten auf'],
      black: 'Schwarze Streifen zeichnen Kanten',
      ring: 'Ring',
      camera: ['Kamera auf Stativ', 'Fokus fixiert'],
    },
    it: {
      light: 'Luce',
      diffusion: ['Diffusore', 'carta da lucido'],
      white: ['Cartoncino bianco', 'schiarisce l’ombra'],
      black: 'Strisce nere disegnano i bordi',
      ring: 'Anello',
      camera: ['Fotocamera su treppiede', 'fuoco bloccato'],
    },
  },
  function JewelryLightSetup({ t }) {
    // Ring centred at (280, 210). The light sits far left, the diffusion panel between it and the
    // ring, the white card on the right, and two black strips close to the metal.
    return (
      <Drawing viewBox="0 0 560 530">
        <defs>
          <marker
            id="jls-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" className="fill-muted-foreground" />
          </marker>
        </defs>
        {/* Black strips, close to the ring, and their label. */}
        <Label x={280} y={96} textAnchor="middle">
          {t.black}
        </Label>
        <rect
          x={250}
          y={134}
          width={60}
          height={12}
          className="fill-background stroke-foreground"
          strokeWidth={2}
        />
        <rect
          x={332}
          y={186}
          width={12}
          height={52}
          className="fill-background stroke-foreground"
          strokeWidth={2}
        />
        {/* The ring from above: band and stone. */}
        <circle cx={280} cy={210} r={36} className={LINE} strokeWidth={9} />
        <circle cx={280} cy={176} r={11} className={SHAPE} strokeWidth={2} />
        <Label x={280} y={282} textAnchor="middle" isMuted>
          {t.ring}
        </Label>
        {/* The light. */}
        <rect x={28} y={180} width={50} height={60} rx={6} className={SHAPE} strokeWidth={2} />
        <Label x={53} y={272} textAnchor="middle">
          {t.light}
        </Label>
        {[170, 210, 250].map((y) => (
          <line
            key={`in-${y}`}
            x1={82}
            y1={210}
            x2={142}
            y2={y}
            className={SOFT}
            strokeWidth={2}
            strokeDasharray="6 6"
          />
        ))}
        {/* The diffusion panel and the broad light leaving it. */}
        <rect
          x={146}
          y={120}
          width={10}
          height={180}
          className="fill-muted stroke-foreground"
          strokeWidth={2}
        />
        {[150, 190, 230, 270].map((y) => (
          <line
            key={`out-${y}`}
            x1={162}
            y1={y}
            x2={236}
            y2={190 + (y - 150) / 3}
            className={SOFT}
            strokeWidth={2}
            strokeDasharray="6 6"
            markerEnd="url(#jls-arrow)"
          />
        ))}
        <Label x={151} y={334} textAnchor="middle">
          {t.diffusion[0]}
        </Label>
        <Label x={151} y={360} textAnchor="middle" isMuted fontSize={22}>
          {t.diffusion[1]}
        </Label>
        {/* White card on the shadow side. */}
        <rect
          x={432}
          y={130}
          width={14}
          height={160}
          className="fill-foreground stroke-foreground"
          strokeWidth={2}
        />
        <line
          x1={426}
          y1={210}
          x2={354}
          y2={210}
          className={SOFT}
          strokeWidth={2}
          strokeDasharray="6 6"
          markerEnd="url(#jls-arrow)"
        />
        <Label x={439} y={322} textAnchor="middle">
          {t.white[0]}
        </Label>
        <Label x={439} y={348} textAnchor="middle" isMuted fontSize={22}>
          {t.white[1]}
        </Label>
        {/* Camera on its tripod, from above. */}
        <rect x={262} y={384} width={36} height={18} rx={4} className={SHAPE} strokeWidth={2} />
        {[
          [252, 446],
          [308, 446],
          [280, 456],
        ].map(([x2, y2]) => (
          <line
            key={`${x2}-${y2}`}
            x1={280}
            y1={402}
            x2={x2}
            y2={y2}
            className={LINE}
            strokeWidth={2}
          />
        ))}
        <line
          x1={280}
          y1={380}
          x2={280}
          y2={300}
          className={SOFT}
          strokeWidth={2}
          strokeDasharray="2 6"
        />
        {/* Centred under the tripod: the side of it is too narrow for "Fotocamera su treppiede". */}
        <Label x={280} y={490} textAnchor="middle">
          {t.camera[0]}
        </Label>
        <Label x={280} y={516} textAnchor="middle" isMuted fontSize={22}>
          {t.camera[1]}
        </Label>
      </Drawing>
    );
  },
);

/** Focus stacking: three frames, each sharp at a different depth, merged into one. */
export const jewelryFocusStack = defineDiagram(
  {
    en: {
      frames: ['1 · Stone', '2 · Front of band', '3 · Back of band', 'Stacked'],
      sharp: 'sharp',
      soft: 'out of focus',
    },
    fr: {
      frames: ['1 · Pierre', '2 · Anneau, avant', '3 · Anneau, arrière', 'Empilée'],
      sharp: 'net',
      soft: 'flou',
    },
    es: {
      frames: ['1 · Piedra', '2 · Frente del aro', '3 · Fondo del aro', 'Apilada'],
      sharp: 'nítido',
      soft: 'desenfocado',
    },
    pt: {
      frames: ['1 · Pedra', '2 · Frente do aro', '3 · Fundo do aro', 'Empilhada'],
      sharp: 'nítido',
      soft: 'desfocado',
    },
    de: {
      frames: ['1 · Stein', '2 · Schiene vorn', '3 · Schiene hinten', 'Gestapelt'],
      sharp: 'scharf',
      soft: 'unscharf',
    },
    it: {
      frames: ['1 · Pietra', '2 · Fascia davanti', '3 · Fascia dietro', 'Unito'],
      sharp: 'nitido',
      soft: 'sfocato',
    },
  },
  function JewelryFocusStack({ t }) {
    // Each cell shows a ring lying flat, seen from the front and slightly above: the back of the
    // band is the upper arc, the front the lower arc, and the stone sits at the front.
    const ring = (
      ox: number,
      oy: number,
      sharp: { stone: boolean; front: boolean; back: boolean },
    ) => {
      const cx = ox + 140;
      const cy = oy + 118;
      const style = (isSharp: boolean) =>
        isSharp
          ? { className: LINE, strokeWidth: 7 }
          : { className: SOFT, strokeWidth: 7, strokeDasharray: '4 8' };
      return (
        <g>
          <path d={`M${cx - 92} ${cy} A 92 38 0 0 1 ${cx + 92} ${cy}`} {...style(sharp.back)} />
          <path d={`M${cx - 92} ${cy} A 92 38 0 0 0 ${cx + 92} ${cy}`} {...style(sharp.front)} />
          <circle
            cx={cx}
            cy={cy + 30}
            r={17}
            className={sharp.stone ? SHAPE : 'fill-muted stroke-muted-foreground'}
            strokeWidth={sharp.stone ? 3 : 2}
            strokeDasharray={sharp.stone ? undefined : '4 6'}
          />
        </g>
      );
    };
    const cells = [
      { ox: 0, oy: 0, sharp: { stone: true, front: false, back: false } },
      { ox: 280, oy: 0, sharp: { stone: false, front: true, back: false } },
      { ox: 0, oy: 210, sharp: { stone: false, front: false, back: true } },
      { ox: 280, oy: 210, sharp: { stone: true, front: true, back: true } },
    ];
    return (
      <Drawing viewBox="0 0 560 480">
        {cells.map((cell, index) => (
          <g key={`${cell.ox}-${cell.oy}`}>
            <Label
              x={cell.ox + 140}
              y={cell.oy + 40}
              textAnchor="middle"
              fontWeight={index === 3 ? 600 : 400}
            >
              {t.frames[index]}
            </Label>
            {ring(cell.ox, cell.oy, cell.sharp)}
          </g>
        ))}
        {/* Legend. */}
        <line x1={96} y1={452} x2={146} y2={452} className={LINE} strokeWidth={7} />
        <Label x={158} y={460}>
          {t.sharp}
        </Label>
        <line
          x1={300}
          y1={452}
          x2={350}
          y2={452}
          className={SOFT}
          strokeWidth={7}
          strokeDasharray="4 8"
        />
        <Label x={362} y={460}>
          {t.soft}
        </Label>
      </Drawing>
    );
  },
);
