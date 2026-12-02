import { Drawing, defineDiagram, Label, LINE, SHAPE, SOFT } from './kit';

// Guide: shoe-photography.

/** Camera positions around one shoe, seen from above, in the order the gallery uses them. */
export const shoeCameraPositions = defineDiagram(
  {
    en: {
      toe: 'Toe',
      heel: 'Heel',
      side: '1 · Outer side',
      quarter: '2 · Three-quarter',
      back: '3 · Heel',
      top: '4 · Top, from above',
      sole: '5 · Sole: turn the shoe over',
    },
    fr: {
      toe: 'Pointe',
      heel: 'Talon',
      side: '1 · Profil extérieur',
      quarter: '2 · Trois quarts',
      back: '3 · Talon',
      top: '4 · Dessus, vu d’en haut',
      sole: '5 · Semelle : chaussure retournée',
    },
    es: {
      toe: 'Puntera',
      heel: 'Talón',
      side: '1 · Lateral exterior',
      quarter: '2 · Tres cuartos',
      back: '3 · Talón',
      top: '4 · Cenital, desde arriba',
      sole: '5 · Suela: dale la vuelta',
    },
    pt: {
      toe: 'Biqueira',
      heel: 'Calcanhar',
      side: '1 · Lado exterior',
      quarter: '2 · Três quartos',
      back: '3 · Calcanhar',
      top: '4 · Topo, de cima',
      sole: '5 · Sola: vira-o',
    },
    it: {
      toe: 'Punta',
      heel: 'Tallone',
      side: '1 · Lato esterno',
      quarter: '2 · Tre quarti',
      back: '3 · Tallone',
      top: '4 · Dall’alto',
      sole: '5 · Suola: capovolgila',
    },
    de: {
      toe: 'Spitze',
      heel: 'Ferse',
      side: '1 · Außenseite',
      quarter: '2 · Dreiviertel',
      back: '3 · Ferse',
      top: '4 · Draufsicht, von oben',
      sole: '5 · Sohle: Schuh umdrehen',
    },
  },
  function ShoeCameraPositions({ t }) {
    // A left shoe pointing left, centred at (280, 210). Its outer side faces the bottom of the
    // drawing, where the first camera stands.
    const camera = (x: number, y: number) => (
      <rect x={x} y={y} width={36} height={22} rx={4} className={SHAPE} strokeWidth={2} />
    );
    const sight = (x1: number, y1: number, x2: number, y2: number) => (
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        className={SOFT}
        strokeWidth={2}
        strokeDasharray="6 6"
      />
    );
    return (
      <Drawing viewBox="0 0 560 450">
        {/* Camera above the shoe, for the top view. */}
        <Label x={280} y={112} textAnchor="middle">
          {t.top}
        </Label>
        <circle cx={280} cy={140} r={11} className={SHAPE} strokeWidth={2} />
        <circle cx={280} cy={140} r={3} className="fill-foreground" />
        {/* The shoe from above. */}
        <ellipse cx={280} cy={210} rx={120} ry={46} className={SHAPE} strokeWidth={2} />
        <ellipse cx={298} cy={208} rx={36} ry={20} className={LINE} strokeWidth={2} />
        <Label x={215} y={216} textAnchor="middle" isMuted fontSize={22}>
          {t.toe}
        </Label>
        <Label x={366} y={216} textAnchor="middle" isMuted fontSize={22}>
          {t.heel}
        </Label>
        {/* 1: outer side, level with the shoe. */}
        {camera(262, 356)}
        {sight(280, 352, 280, 260)}
        <Label x={308} y={374}>
          {t.side}
        </Label>
        {/* 2: three-quarter from the front. */}
        {camera(70, 318)}
        {sight(104, 318, 196, 246)}
        <Label x={30} y={370}>
          {t.quarter}
        </Label>
        {/* 3: straight on the heel. */}
        {camera(470, 199)}
        {sight(466, 210, 404, 210)}
        <Label x={488} y={186} textAnchor="middle">
          {t.back}
        </Label>
        {/* 5: the sole, shot separately. */}
        <Label x={280} y={430} textAnchor="middle" isMuted>
          {t.sole}
        </Label>
      </Drawing>
    );
  },
);

/** Two camera heights for the same shoe: level with the sole, and a little above for depth. */
export const shoeCameraHeight = defineDiagram(
  {
    en: {
      low: ['Level with the sole', 'clean side profile'],
      high: ['About 15° above', 'three-quarter view'],
      floor: 'Floor',
    },
    fr: {
      low: ['À hauteur de semelle', 'profil latéral net'],
      high: ['Environ 15° au-dessus', 'vue de trois quarts'],
      floor: 'Sol',
    },
    es: {
      low: ['A ras de suelo', 'perfil lateral limpio'],
      high: ['Unos 15° por encima', 'vista de tres cuartos'],
      floor: 'Suelo',
    },
    pt: {
      low: ['Rente ao chão', 'perfil lateral limpo'],
      high: ['Cerca de 15° acima', 'vista a três quartos'],
      floor: 'Chão',
    },
    it: {
      low: ['All’altezza della suola', 'profilo laterale pulito'],
      high: ['Circa 15° più in alto', 'vista di tre quarti'],
      floor: 'Pavimento',
    },
    de: {
      low: ['Auf Sohlenhöhe', 'sauberes Seitenprofil'],
      high: ['Etwa 15° darüber', 'Dreiviertelansicht'],
      floor: 'Boden',
    },
  },
  function ShoeCameraHeight({ t }) {
    return (
      <Drawing viewBox="0 0 560 320">
        {/* Floor. */}
        <line x1={20} y1={270} x2={540} y2={270} className={SOFT} strokeWidth={2} />
        <Label x={540} y={302} textAnchor="end" isMuted fontSize={22}>
          {t.floor}
        </Label>
        {/* The shoe in profile: sole, upper, collar. Toe on the left. */}
        <rect x={340} y={250} width={180} height={20} rx={8} className={SHAPE} strokeWidth={2} />
        <path
          d="M346 250 Q340 226 372 220 L430 208 Q452 178 486 172 L508 174 Q522 196 516 250 Z"
          className={SHAPE}
          strokeWidth={2}
        />
        <path d="M452 196 L470 190 M444 206 L462 200" className={LINE} strokeWidth={2} />
        {/* Low camera, level with the sole. */}
        <rect x={40} y={234} width={40} height={26} rx={5} className={SHAPE} strokeWidth={2} />
        <line x1={60} y1={260} x2={60} y2={270} className={LINE} strokeWidth={2} />
        <line x1={84} y1={247} x2={334} y2={247} className={LINE} strokeWidth={2} />
        <Label x={96} y={204}>
          {t.low[0]}
        </Label>
        <Label x={96} y={230} isMuted>
          {t.low[1]}
        </Label>
        {/* Higher camera, looking down a little. */}
        <rect x={40} y={70} width={40} height={26} rx={5} className={SHAPE} strokeWidth={2} />
        <line x1={60} y1={96} x2={60} y2={270} className={SOFT} strokeWidth={2} />
        <line
          x1={84}
          y1={86}
          x2={360}
          y2={214}
          className={SOFT}
          strokeWidth={2}
          strokeDasharray="8 7"
        />
        <Label x={96} y={48}>
          {t.high[0]}
        </Label>
        <Label x={96} y={74} isMuted>
          {t.high[1]}
        </Label>
      </Drawing>
    );
  },
);
