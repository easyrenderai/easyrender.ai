import { Cloud, Code, Link2, Server, Smartphone, Upload } from 'lucide-react';
import { defineDiagram, FlowArrow, Heading, Node } from './kit';

// Guide: sketchfab (Sketchfab alternatives).

/** The two ways to publish a model: a platform's hosted page, or the GLB on your own page. */
export const hostedVsSelfHosted = defineDiagram(
  {
    en: {
      hosted: {
        heading: 'Hosted model page',
        steps: [
          { title: 'Upload the file', note: 'Sketchfab, p3d.in or Vectary' },
          { title: 'The platform serves its viewer', note: 'On its page, under its rules' },
          { title: 'Share the link or its iframe', note: 'The model stays on their servers' },
        ],
        owner: 'The platform sets upload limits, branding and what sits around the model.',
      },
      own: {
        heading: 'Your own page',
        steps: [
          { title: 'Put the GLB on your hosting', note: 'Store files, CDN or server' },
          { title: 'Add a viewer to the page', note: 'For example model-viewer' },
          { title: 'AR opens from the same file', note: 'Scene Viewer or Quick Look' },
        ],
        owner: 'You keep the file and the page, and you look after both.',
      },
      both: 'Either way, keep the source file and test the result logged out, on a phone.',
    },
    fr: {
      hosted: {
        heading: 'Page de modèle hébergée',
        steps: [
          { title: 'Tu importes le fichier', note: 'Sketchfab, p3d.in ou Vectary' },
          { title: 'La plateforme sert sa visionneuse', note: 'Sur sa page, selon ses règles' },
          { title: 'Tu partages le lien ou l’iframe', note: 'Le modèle reste sur ses serveurs' },
        ],
        owner: 'La plateforme fixe les limites d’import, sa marque et ce qui entoure le modèle.',
      },
      own: {
        heading: 'Ta propre page',
        steps: [
          {
            title: 'Tu mets le GLB sur ton hébergement',
            note: 'Fichiers de la boutique, CDN ou serveur',
          },
          { title: 'Tu ajoutes une visionneuse à la page', note: 'Par exemple model-viewer' },
          {
            title: 'La réalité augmentée part du même fichier',
            note: 'Scene Viewer ou Quick Look',
          },
        ],
        owner: 'Le fichier et la page sont à toi, leur entretien aussi.',
      },
      both: 'Dans les deux cas, garde le fichier source et teste le résultat sans être connecté, sur téléphone.',
    },
    es: {
      hosted: {
        heading: 'Página alojada',
        steps: [
          { title: 'Subes el archivo', note: 'Sketchfab, p3d.in o Vectary' },
          { title: 'La plataforma muestra su visor', note: 'En su página y con sus reglas' },
          { title: 'Compartes el enlace o su iframe', note: 'El modelo sigue en sus servidores' },
        ],
        owner: 'La plataforma decide los límites de subida, la marca y lo que rodea al modelo.',
      },
      own: {
        heading: 'Tu propia página',
        steps: [
          { title: 'Subes el GLB a tu alojamiento', note: 'Archivos de la tienda, CDN o servidor' },
          { title: 'Añades un visor a la página', note: 'Por ejemplo, model-viewer' },
          { title: 'La RA sale del mismo archivo', note: 'Scene Viewer o Quick Look' },
        ],
        owner: 'El archivo y la página son tuyos, y el mantenimiento también.',
      },
      both: 'En los dos casos, guarda el archivo original y prueba el resultado sin iniciar sesión y en el móvil.',
    },
    pt: {
      hosted: {
        heading: 'Página alojada',
        steps: [
          { title: 'Carregas o ficheiro', note: 'Sketchfab, p3d.in ou Vectary' },
          {
            title: 'A plataforma mostra o seu visualizador',
            note: 'Na página dela, com as regras dela',
          },
          { title: 'Partilhas a ligação ou o iframe', note: 'O modelo fica nos servidores dela' },
        ],
        owner: 'A plataforma define os limites de carregamento, a marca e o que rodeia o modelo.',
      },
      own: {
        heading: 'A tua própria página',
        steps: [
          { title: 'Pões o GLB no teu alojamento', note: 'Ficheiros da loja, CDN ou servidor' },
          { title: 'Acrescentas um visualizador à página', note: 'Por exemplo, o model-viewer' },
          { title: 'A RA abre a partir do mesmo ficheiro', note: 'Scene Viewer ou Quick Look' },
        ],
        owner: 'O ficheiro e a página são teus, e a manutenção também.',
      },
      both: 'Em ambos os casos, guarda o ficheiro de origem e testa o resultado sem sessão iniciada, no telemóvel.',
    },
    de: {
      hosted: {
        heading: 'Gehostete Modellseite',
        steps: [
          { title: 'Du lädst die Datei hoch', note: 'Sketchfab, p3d.in oder Vectary' },
          {
            title: 'Die Plattform liefert ihren Viewer',
            note: 'Auf ihrer Seite, nach ihren Regeln',
          },
          {
            title: 'Du teilst den Link oder das iframe',
            note: 'Das Modell bleibt auf ihren Servern',
          },
        ],
        owner: 'Die Plattform bestimmt Upload-Limits, Branding und alles rund um das Modell.',
      },
      own: {
        heading: 'Deine eigene Seite',
        steps: [
          { title: 'Die GLB liegt in deinem Hosting', note: 'Shop-Dateien, CDN oder Server' },
          { title: 'Ein Viewer kommt auf die Seite', note: 'Etwa model-viewer' },
          { title: 'AR startet aus derselben Datei', note: 'Scene Viewer oder Quick Look' },
        ],
        owner: 'Datei und Seite gehören dir, die Pflege auch.',
      },
      both: 'In beiden Fällen: Quelldatei aufbewahren und das Ergebnis abgemeldet am Smartphone testen.',
    },
    it: {
      hosted: {
        heading: 'Pagina ospitata',
        steps: [
          { title: 'Carichi il file', note: 'Sketchfab, p3d.in o Vectary' },
          {
            title: 'La piattaforma mostra il suo visualizzatore',
            note: 'Sulla sua pagina, con le sue regole',
          },
          { title: 'Condividi il link o il suo iframe', note: 'Il modello resta sui loro server' },
        ],
        owner:
          'La piattaforma decide limiti di caricamento, marchio e ciò che sta intorno al modello.',
      },
      own: {
        heading: 'La tua pagina',
        steps: [
          { title: 'Metti il GLB sul tuo hosting', note: 'File del negozio, CDN o server' },
          { title: 'Aggiungi un visualizzatore alla pagina', note: 'Per esempio model-viewer' },
          { title: 'L’AR si apre dallo stesso file', note: 'Scene Viewer o Quick Look' },
        ],
        owner: 'Il file e la pagina sono tuoi, e anche la manutenzione.',
      },
      both: 'In entrambi i casi conserva il file sorgente e prova il risultato senza login, da telefono.',
    },
  },
  function HostedVsSelfHosted({ t }) {
    const columns = [
      { ...t.hosted, icons: [Upload, Cloud, Link2] },
      { ...t.own, icons: [Server, Code, Smartphone] },
    ];
    return (
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          {columns.map((column, columnIndex) => (
            <div
              key={column.heading}
              className={
                columnIndex === 1
                  ? 'space-y-2 rounded-md border border-foreground/60 p-3'
                  : 'space-y-2 rounded-md border p-3'
              }
            >
              <Heading>{column.heading}</Heading>
              {column.steps.map((step, index) => (
                <div key={step.title} className="space-y-2">
                  {index > 0 && <FlowArrow />}
                  <Node icon={column.icons[index]} title={step.title} note={step.note} />
                </div>
              ))}
              <p className="pt-1 text-xs text-muted-foreground">{column.owner}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{t.both}</p>
      </div>
    );
  },
);
