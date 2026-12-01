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
