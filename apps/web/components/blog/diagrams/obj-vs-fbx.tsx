import { FileArchive, FileBox, FileText, Image } from 'lucide-react';
import { defineDiagram, Heading, Node, Tag } from './kit';

// Guide: obj-vs-fbx.

/** What a recipient unpacks for an OBJ delivery and for an FBX one, and what each can carry. */
export const objFbxPackages = defineDiagram(
  {
    en: {
      obj: {
        heading: 'OBJ delivery',
        files: [
          { name: 'model.obj', title: 'Geometry as text', note: 'Vertices, faces, UVs, normals' },
          { name: 'model.mtl', title: 'Material file', note: 'Points to the images by path' },
          { name: 'textures/', title: 'Loose images', note: 'Must stay next to the MTL' },
        ],
        carries: 'Static mesh and basic materials. No skeleton, no animation, no hierarchy.',
      },
      fbx: {
        heading: 'FBX delivery',
        files: [
          { name: 'model.fbx', title: 'One binary file', note: 'Mesh, materials and hierarchy' },
          { name: 'embedded', title: 'Images inside it', note: 'With Copy and Embed Textures' },
        ],
        carries: 'Mesh, materials, object hierarchy, skeleton and animation.',
      },
    },
    fr: {
      obj: {
        heading: 'Livraison en OBJ',
        files: [
          {
            name: 'model.obj',
            title: 'Géométrie en texte',
            note: 'Sommets, faces, UV et normales',
          },
          {
            name: 'model.mtl',
            title: 'Fichier de matériaux',
            note: 'Pointe vers les images par chemin',
          },
          { name: 'textures/', title: 'Images séparées', note: 'Doivent rester à côté du MTL' },
        ],
        carries:
          'Maillage statique et matériaux simples. Ni squelette, ni animation, ni hiérarchie.',
      },
      fbx: {
        heading: 'Livraison en FBX',
        files: [
          {
            name: 'model.fbx',
            title: 'Un seul fichier binaire',
            note: 'Maillage, matériaux et hiérarchie',
          },
          { name: 'intégrées', title: 'Images à l’intérieur', note: 'Avec Copy et Embed Textures' },
        ],
        carries: 'Maillage, matériaux, hiérarchie d’objets, squelette et animation.',
      },
    },
    es: {
      obj: {
        heading: 'Entrega en OBJ',
        files: [
          {
            name: 'model.obj',
            title: 'Geometría en texto',
            note: 'Vértices, caras, UV y normales',
          },
          {
            name: 'model.mtl',
            title: 'Archivo de materiales',
            note: 'Apunta a las imágenes por ruta',
          },
          { name: 'textures/', title: 'Imágenes sueltas', note: 'Tienen que ir junto al MTL' },
        ],
        carries:
          'Malla estática y materiales básicos. Sin esqueleto, sin animación, sin jerarquía.',
      },
      fbx: {
        heading: 'Entrega en FBX',
        files: [
          {
            name: 'model.fbx',
            title: 'Un solo archivo binario',
            note: 'Malla, materiales y jerarquía',
          },
          { name: 'incrustadas', title: 'Imágenes dentro', note: 'Con Copy y Embed Textures' },
        ],
        carries: 'Malla, materiales, jerarquía de objetos, esqueleto y animación.',
      },
    },
    pt: {
      obj: {
        heading: 'Entrega em OBJ',
        files: [
          {
            name: 'model.obj',
            title: 'Geometria em texto',
            note: 'Vértices, faces, UV e normais',
          },
          {
            name: 'model.mtl',
            title: 'Ficheiro de materiais',
            note: 'Aponta para as imagens pelo caminho',
          },
          { name: 'textures/', title: 'Imagens soltas', note: 'Têm de ficar junto ao MTL' },
        ],
        carries: 'Malha estática e materiais básicos. Sem esqueleto, sem animação, sem hierarquia.',
      },
      fbx: {
        heading: 'Entrega em FBX',
        files: [
          {
            name: 'model.fbx',
            title: 'Um só ficheiro binário',
            note: 'Malha, materiais e hierarquia',
          },
          { name: 'incorporadas', title: 'Imagens no interior', note: 'Com Copy e Embed Textures' },
        ],
        carries: 'Malha, materiais, hierarquia de objetos, esqueleto e animação.',
      },
    },
    it: {
      obj: {
        heading: 'Consegna in OBJ',
        files: [
          { name: 'model.obj', title: 'Geometria in testo', note: 'Vertici, facce, UV e normali' },
          {
            name: 'model.mtl',
            title: 'File dei materiali',
            note: 'Punta alle immagini per percorso',
          },
          { name: 'textures/', title: 'Immagini sciolte', note: 'Devono restare accanto all’MTL' },
        ],
        carries: 'Mesh statica e materiali di base. Niente scheletro, animazione o gerarchia.',
      },
      fbx: {
        heading: 'Consegna in FBX',
        files: [
          {
            name: 'model.fbx',
            title: 'Un unico file binario',
            note: 'Mesh, materiali e gerarchia',
          },
          {
            name: 'incorporate',
            title: 'Immagini al suo interno',
            note: 'Con Copy ed Embed Textures',
          },
        ],
        carries: 'Mesh, materiali, gerarchia degli oggetti, scheletro e animazione.',
      },
    },
    de: {
      obj: {
        heading: 'OBJ-Lieferung',
        files: [
          {
            name: 'model.obj',
            title: 'Geometrie als Text',
            note: 'Vertices, Flächen, UVs, Normalen',
          },
          { name: 'model.mtl', title: 'Materialdatei', note: 'Verweist per Pfad auf die Bilder' },
          { name: 'textures/', title: 'Lose Bilder', note: 'Müssen neben der MTL bleiben' },
        ],
        carries:
          'Statisches Mesh und einfache Materialien. Kein Skelett, keine Animation, keine Hierarchie.',
      },
      fbx: {
        heading: 'FBX-Lieferung',
        files: [
          { name: 'model.fbx', title: 'Eine Binärdatei', note: 'Mesh, Materialien und Hierarchie' },
          { name: 'embedded', title: 'Bilder darin', note: 'Mit Copy und Embed Textures' },
        ],
        carries: 'Mesh, Materialien, Objekthierarchie, Skelett und Animation.',
      },
    },
  },
  function ObjFbxPackages({ t }) {
    const columns = [
      { ...t.obj, icons: [FileText, FileText, Image], isStrong: false },
      { ...t.fbx, icons: [FileArchive, Image], isStrong: true },
    ];
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {columns.map((column) => (
          <div
            key={column.heading}
            className={
              column.isStrong
                ? 'flex flex-col gap-2 rounded-md border border-foreground/60 p-3'
                : 'flex flex-col gap-2 rounded-md border p-3'
            }
          >
            <Heading>{column.heading}</Heading>
            {column.files.map((file, index) => (
              <div key={file.name} className="space-y-1">
                <Tag>{file.name}</Tag>
                <Node icon={column.icons[index] ?? FileBox} title={file.title} note={file.note} />
              </div>
            ))}
            <p className="mt-auto pt-1 text-xs text-muted-foreground">{column.carries}</p>
          </div>
        ))}
      </div>
    );
  },
);
