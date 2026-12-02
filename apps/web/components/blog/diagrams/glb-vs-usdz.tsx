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
    fr: {
      master: { title: 'Un GLB maître', note: 'Nommé avec le SKU et la révision' },
      names: ['tabouret-chene-r3.glb', 'tabouret-chene-r3.usdz'],
      glbPlaces: [
        { title: 'Visionneuse de la fiche produit', note: 'N’importe quel navigateur récent' },
        { title: 'Réalité augmentée sur Android', note: 'Scene Viewer lit le GLB' },
      ],
      convert: {
        title: 'Une conversion par révision',
        note: 'L’USDZ ne se modifie jamais à la main',
      },
      usdzPlace: {
        title: 'Réalité augmentée sur iPhone et iPad',
        note: 'AR Quick Look lit l’USDZ',
      },
      checks: 'Vérifie la paire',
      checkList: [
        'Même nombre de triangles une fois les deux fichiers rouverts',
        'Textures PNG ou JPEG dans l’USDZ',
        'Même face avant, même finition, même variante',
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
    pt: {
      master: { title: 'Um GLB mestre', note: 'Com o SKU e a revisão no nome' },
      names: ['banco-carvalho-r3.glb', 'banco-carvalho-r3.usdz'],
      glbPlaces: [
        { title: 'Visualizador na página de produto', note: 'Qualquer navegador atual' },
        { title: 'RA no Android', note: 'O Scene Viewer lê o GLB' },
      ],
      convert: { title: 'Convertes uma vez por revisão', note: 'O USDZ não se edita à mão' },
      usdzPlace: { title: 'RA no iPhone e no iPad', note: 'O AR Quick Look lê o USDZ' },
      checks: 'Confere o par',
      checkList: [
        'Os mesmos triângulos ao reabrir os dois ficheiros',
        'Texturas PNG ou JPEG dentro do USDZ',
        'A mesma frente, o mesmo acabamento, a mesma variante',
      ],
    },
    it: {
      master: { title: 'Un GLB master', note: 'Con SKU e revisione nel nome' },
      names: ['oak-stool-r3.glb', 'oak-stool-r3.usdz'],
      glbPlaces: [
        { title: 'Visualizzatore nella scheda prodotto', note: 'Qualsiasi browser recente' },
        { title: 'AR su Android', note: 'Scene Viewer legge il GLB' },
      ],
      convert: { title: 'Converti una volta per revisione', note: 'Mai modificare lo USDZ a mano' },
      usdzPlace: { title: 'AR su iPhone e iPad', note: 'AR Quick Look legge lo USDZ' },
      checks: 'Controlla la coppia',
      checkList: [
        'Stesso numero di triangoli riaprendo i due file',
        'Texture PNG o JPEG dentro lo USDZ',
        'Stesso fronte, stessa finitura, stessa variante',
      ],
    },
    de: {
      master: { title: 'Eine Master-GLB', note: 'Mit Artikelnummer und Revision im Namen' },
      names: ['eichenhocker-r3.glb', 'eichenhocker-r3.usdz'],
      glbPlaces: [
        { title: 'Viewer auf der Produktseite', note: 'Jeder aktuelle Browser' },
        { title: 'AR auf Android', note: 'Scene Viewer liest die GLB' },
      ],
      convert: { title: 'Einmal pro Revision umwandeln', note: 'Die USDZ nie von Hand bearbeiten' },
      usdzPlace: { title: 'AR auf iPhone und iPad', note: 'AR Quick Look liest die USDZ' },
      checks: 'Das Paar prüfen',
      checkList: [
        'Gleiche Dreieckszahl, wenn beide Dateien neu geöffnet werden',
        'PNG- oder JPEG-Texturen in der USDZ',
        'Gleiche Vorderseite, gleiche Oberfläche, gleiche Variante',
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
