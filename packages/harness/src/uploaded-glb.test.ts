import { Document, NodeIO } from '@gltf-transform/core';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { checkUploadedGlb, MAX_UPLOADED_GLB_BYTES } from './uploaded-glb';

type Gltf = {
  nodes: { children?: number[] }[];
  accessors: { count: number; bufferView?: number }[];
  bufferViews: { byteLength: number }[];
  buffers: { uri?: string }[];
  images: { uri?: string; bufferView?: number }[];
  extensionsUsed?: string[];
};

// A bumpy sheet with a noisy texture, so the file is above the smallest size a model can have.
async function model(textureSide = 200): Promise<Uint8Array> {
  const document = new Document();
  const buffer = document.createBuffer();
  const position = new Float32Array(30 * 30 * 3);
  for (let i = 0; i < 900; i++)
    position.set([(i % 30) / 30, Math.floor(i / 30) / 30, Math.sin(i) / 4], i * 3);
  const indices = new Uint16Array(900).map((_, i) => i);
  const noise = Buffer.alloc(textureSide * textureSide * 3);
  for (let i = 0; i < noise.length; i++) noise[i] = Math.abs(Math.sin(i) * 1e6) % 256;
  const png = await sharp(noise, { raw: { width: textureSide, height: textureSide, channels: 3 } })
    .png()
    .toBuffer();
  const texture = document.createTexture().setImage(new Uint8Array(png)).setMimeType('image/png');
  const primitive = document
    .createPrimitive()
    .setAttribute(
      'POSITION',
      document.createAccessor().setType('VEC3').setArray(position).setBuffer(buffer),
    )
    .setIndices(document.createAccessor().setArray(indices).setBuffer(buffer))
    .setMaterial(document.createMaterial().setBaseColorTexture(texture));
  const node = document.createNode().setMesh(document.createMesh().addPrimitive(primitive));
  const parent = document.createNode().addChild(node);
  document.createScene().addChild(parent);
  return new NodeIO().writeBinary(document);
}

/** The same file with its JSON changed, and everything else as it was. */
function edited(bytes: Uint8Array, edit: (json: Gltf) => void): Uint8Array {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const end = 20 + view.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, end))) as Gltf;
  edit(json);
  const text = Buffer.from(JSON.stringify(json));
  const chunk = Buffer.concat([text, Buffer.alloc((4 - (text.length % 4)) % 4, ' ')]);
  const header = Buffer.from(bytes.subarray(0, 20));
  header.writeUInt32LE(chunk.length, 12);
  header.writeUInt32LE(20 + chunk.length + bytes.byteLength - end, 8);
  return new Uint8Array(Buffer.concat([header, chunk, bytes.subarray(end)]));
}

const first = <T>(items: T[]): T => items[0] as T;

describe('a model uploaded from a computer', () => {
  it('is accepted when it is an ordinary file', async () => {
    const bytes = await model();
    expect(await checkUploadedGlb(bytes)).toMatchObject({ ok: true });
    expect(await checkUploadedGlb(edited(bytes, () => {}))).toMatchObject({ ok: true });
  });

  it.each<[string, (json: Gltf) => void]>([
    [
      'loads a texture from another server',
      (json) => {
        json.images = [{ uri: 'https://tracker.example/pixel.png' }];
      },
    ],
    [
      'loads its geometry from another server',
      (json) => {
        first(json.buffers).uri = 'https://files.example/model.bin';
      },
    ],
    [
      'claims far more points than it stores',
      (json) => {
        first(json.accessors).count = 2_000_000_000;
      },
    ],
    [
      'has points with no stored data',
      (json) => {
        delete first(json.accessors).bufferView;
      },
    ],
    [
      'reads past its own end',
      (json) => {
        first(json.bufferViews).byteLength = 50_000_000;
      },
    ],
    [
      'has a part that contains itself',
      (json) => {
        json.nodes = [{ children: [1] }, { children: [0] }];
      },
    ],
    [
      'puts one part in two places, which doubles at every level',
      (json) => {
        json.nodes = [{ children: [1, 1] }, {}];
      },
    ],
  ])('is refused when it %s', async (_name, edit) => {
    expect(await checkUploadedGlb(edited(await model(), edit))).toMatchObject({
      ok: false,
      code: 'glb_invalid',
    });
  });

  it('is refused when it is compressed, with the fix in the message', async () => {
    const bytes = edited(await model(), (json) => {
      json.extensionsUsed = ['KHR_draco_mesh_compression'];
    });
    expect(await checkUploadedGlb(bytes)).toMatchObject({
      ok: false,
      code: 'glb_compressed',
      message: 'Export the 3D model without compression.',
    });
  });

  it('is refused when a small picture unpacks to an enormous one', async () => {
    const huge = await sharp({
      create: { width: 9000, height: 9000, channels: 3, background: 'red' },
    })
      .png()
      .toBuffer();
    const document = await new NodeIO().readBinary(await model());
    document.getRoot().listTextures()[0]?.setImage(new Uint8Array(huge));
    expect(await checkUploadedGlb(await new NodeIO().writeBinary(document))).toMatchObject({
      ok: false,
      code: 'glb_invalid',
    });
    // The check only reads the header. Drawing 81 million pixels is what takes long on a busy CI machine.
  }, 30_000);

  it.each([
    ['not a model at all', new Uint8Array(30_000).fill(65), 'glb_invalid'],
    ['empty', new Uint8Array(0), 'glb_invalid'],
    ['too large', new Uint8Array(MAX_UPLOADED_GLB_BYTES + 1), 'glb_large'],
  ])('is refused when it is %s', async (_name, bytes, code) => {
    expect(await checkUploadedGlb(bytes)).toMatchObject({ ok: false, code });
  });
});
