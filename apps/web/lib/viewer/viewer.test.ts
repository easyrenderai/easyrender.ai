import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';
import {
  formatOf,
  isZUpFormat,
  missingMaterialFiles,
  pickModelFile,
  resourceName,
  VIEWER_FORMATS,
} from './formats';
import { loadModel } from './load';
import { describeModel, materialsOf } from './stats';

describe('the viewer formats', () => {
  it('reads the format from the extension, whatever its case', () => {
    expect(formatOf('Chair.GLB')).toBe('glb');
    expect(formatOf('part.v2.stl')).toBe('stl');
    expect(formatOf('scene.3mf')).toBe('3mf');
    expect(formatOf('photo.png')).toBeNull();
    expect(formatOf('README')).toBeNull();
  });

  it('picks the model out of a drop that also carries its companion files', () => {
    const drop = [{ name: 'wood.png' }, { name: 'chair.bin' }, { name: 'chair.gltf' }];
    expect(pickModelFile(drop)).toEqual({ file: drop[2], format: 'gltf' });
    const obj = [{ name: 'chair.mtl' }, { name: 'chair.obj' }];
    expect(pickModelFile(obj)).toEqual({ file: obj[1], format: 'obj' });
  });

  it('answers null when nothing dropped is a 3D file', () => {
    expect(pickModelFile([{ name: 'notes.pdf' }, { name: 'wood.png' }])).toBeNull();
    expect(pickModelFile([])).toBeNull();
  });

  it('matches a referenced file by its name alone', () => {
    expect(resourceName('textures/Wood%20Oak.PNG?v=2')).toBe('wood oak.png');
    expect(resourceName('C:\\models\\chair.bin')).toBe('chair.bin');
  });

  it('stands the 3D printing formats upright and leaves glTF alone', () => {
    expect(VIEWER_FORMATS.filter(isZUpFormat)).toEqual(['stl', '3mf', '3ds']);
  });
});

describe('the model stats', () => {
  it('counts what the model is made of and measures it', () => {
    const material = new THREE.MeshStandardMaterial({ map: new THREE.Texture() });
    const group = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 0.5), material);
    const twin = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 0.5), material);
    twin.position.x = 2;
    group.add(box, twin);
    expect(describeModel(group)).toEqual({
      meshes: 2,
      triangles: 24,
      vertices: 48,
      materials: 1,
      textures: 1,
      size: [4, 1, 0.5],
    });
  });

  it('counts the points of a cloud without calling them triangles', () => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(30), 3));
    const stats = describeModel(new THREE.Points(geometry, new THREE.PointsMaterial()));
    expect(stats).toMatchObject({ meshes: 0, triangles: 0, vertices: 10 });
  });
});

describe('the materials of an OBJ', () => {
  const obj = { name: 'chair.obj' };

  it('names the MTL that was not dropped', () => {
    expect(missingMaterialFiles('# v1\nmtllib Chair.mtl\nv 0 0 0\n', [obj])).toEqual(['chair.mtl']);
    expect(missingMaterialFiles('mtllib C:\\models\\oak chair.mtl\r\n', [obj])).toEqual([
      'oak chair.mtl',
    ]);
    expect(missingMaterialFiles('mtllib a.mtl b.mtl\n', [obj, { name: 'A.MTL' }])).toEqual([
      'b.mtl',
    ]);
  });

  it('stays quiet when the MTL is there, was renamed, or was never named', () => {
    expect(missingMaterialFiles('mtllib chair.mtl\n', [obj, { name: 'Chair.mtl' }])).toEqual([]);
    expect(missingMaterialFiles('mtllib chair.mtl\n', [obj, { name: 'chair (1).mtl' }])).toEqual(
      [],
    );
    expect(missingMaterialFiles('v 0 0 0\n# mtllib chair.mtl\n', [obj])).toEqual([]);
  });
});

describe('an OBJ that arrives incomplete', () => {
  const SHAPE = 'v 0 0 0\nv 1 0 0\nv 0 1 0\nvt 0 0\nusemtl wood\nf 1/1 2/1 3/1\n';
  const obj = new File([`mtllib chair.mtl\n${SHAPE}`], 'chair.obj');
  const mtl = new File(['newmtl wood\nKd 0 0 0\nmap_Kd wood.png\n'], 'chair.mtl');

  it('opens without its MTL and says which one is missing', async () => {
    const { missing, object } = await loadModel([obj], obj, 'obj', null);
    expect(missing).toEqual(['chair.mtl']);
    expect(describeModel(object)).toMatchObject({ meshes: 1, triangles: 1, textures: 0 });
  });

  it('opens with nothing to report when it names no MTL', async () => {
    const plain = new File([SHAPE], 'chair.obj');
    expect((await loadModel([plain], plain, 'obj', null)).missing).toEqual([]);
  });

  it('shows the neutral colour, not black, where a picture is missing', async () => {
    // A browser image that fails to load, which is what an empty file gives.
    const createElementNS = () => {
      const listeners = new Map<string, () => void>();
      return {
        addEventListener: (type: string, listener: () => void) => listeners.set(type, listener),
        removeEventListener: () => {},
        set src(_url: string) {
          setTimeout(() => listeners.get('error')?.(), 0);
        },
      };
    };
    vi.stubGlobal('document', { createElementNS });
    try {
      const { missing, object } = await loadModel([obj, mtl], obj, 'obj', null);
      expect(missing).toEqual(['wood.png']);
      expect(describeModel(object).textures).toBe(0);
      const [material] = materialsOf(object) as THREE.MeshPhongMaterial[];
      expect(material.map).toBeNull();
      expect(material.color.getHex()).toBe(0xb9b8b4);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
