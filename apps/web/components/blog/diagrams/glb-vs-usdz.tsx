import { Box, CheckCircle2, Globe, RefreshCw, Smartphone, Tablet } from 'lucide-react';
import { defineDiagram, FlowArrow, Heading, Node, Tag } from './kit';

// Guide: glb-vs-usdz.

/** One master GLB, the USDZ made from it, where each one opens, and what to check on the pair. */
export const glbUsdzPairing = defineDiagram(
  {
    en: {
      master: { title: 'One master GLB', note: 'Named with the SKU and the revision' },
      names: ['oak-stool-r3.glb', 'oak-stool-r3.usdz'],
      glbPlaces: [
        { title: 'Viewer on the product page', note: 'Any current browser' },
        { title: 'AR on Android', note: 'Scene Viewer reads the GLB' },
      ],
      convert: { title: 'Convert once per revision', note: 'Never edit the USDZ by hand' },
      usdzPlace: { title: 'AR on iPhone and iPad', note: 'AR Quick Look reads the USDZ' },
      checks: 'Check the pair',
      checkList: [
        'Same triangle count when both files are reopened',
        'PNG or JPEG textures inside the USDZ',
        'Same front, same finish, same variant',
      ],
    },
    es: {
      master: { title: 'Un GLB maestro', note: 'Con el SKU y la revisión en el nombre' },
      names: ['taburete-roble-r3.glb', 'taburete-roble-r3.usdz'],
      glbPlaces: [
        { title: 'Visor en la ficha de producto', note: 'Cualquier navegador actual' },
        { title: 'RA en Android', note: 'Scene Viewer lee el GLB' },
      ],
      convert: { title: 'Conviertes una vez por revisión', note: 'El USDZ no se edita a mano' },
      usdzPlace: { title: 'RA en iPhone y iPad', note: 'AR Quick Look lee el USDZ' },
      checks: 'Comprueba la pareja',
      checkList: [
        'Los mismos triángulos al reabrir los dos archivos',
        'Texturas PNG o JPEG dentro del USDZ',
        'El mismo frente, el mismo acabado, la misma variante',
      ],
    },
  },
  function GlbUsdzPairing({ t }) {
    return (
      <div className="space-y-3">
        <Node icon={Box} title={t.master.title} note={t.master.note} isStrong />
        <div className="flex flex-wrap gap-2">
          {t.names.map((name) => (
            <Tag key={name}>{name}</Tag>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2 rounded-md border p-3">
            <Heading>GLB</Heading>
            {t.glbPlaces.map((place, index) => (
              <Node
                key={place.title}
                icon={index === 0 ? Globe : Smartphone}
                title={place.title}
                note={place.note}
              />
            ))}
          </div>
          <div className="space-y-2 rounded-md border p-3">
            <Heading>USDZ</Heading>
            <Node icon={RefreshCw} title={t.convert.title} note={t.convert.note} />
            <FlowArrow />
            <Node icon={Tablet} title={t.usdzPlace.title} note={t.usdzPlace.note} />
          </div>
        </div>
        <div className="rounded-md border border-dashed p-3">
          <Heading>{t.checks}</Heading>
          <ul className="mt-2 space-y-1.5">
            {t.checkList.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm leading-snug">
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  },
);
