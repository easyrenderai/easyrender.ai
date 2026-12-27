import * as THREE from 'three';
import { expect, it, vi } from 'vitest';
import { convertFile } from './convert';

const mocks = vi.hoisted(() => ({
  dispose: vi.fn(),
  forceContextLoss: vi.fn(),
  loadModel: vi.fn(),
}));

vi.mock('three', async (importOriginal) => ({
  ...(await importOriginal<typeof import('three')>()),
  WebGLRenderer: class {
    dispose = mocks.dispose;
    forceContextLoss = mocks.forceContextLoss;
  },
}));
vi.mock('./load', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./load')>()),
  loadModel: mocks.loadModel,
}));
vi.mock('./export', () => ({ exportModel: async () => ({ blob: new Blob(), extension: 'glb' }) }));

it('releases the temporary WebGL context when a model cannot be read', async () => {
  vi.stubGlobal('document', { createElement: () => ({}) });
  const file = new File(['invalid model'], 'broken.gltf');
  const failure = new Error('Failed to load model');
  mocks.loadModel.mockRejectedValueOnce(failure);

  try {
    await expect(convertFile([file], file, 'gltf', 'glb', 'broken', vi.fn())).rejects.toBe(failure);
    expect(mocks.dispose).toHaveBeenCalledOnce();
    expect(mocks.forceContextLoss).toHaveBeenCalledOnce();
  } finally {
    vi.unstubAllGlobals();
  }
});

it('converts an OBJ without its MTL, but stops when a picture is missing', async () => {
  vi.stubGlobal('document', { createElement: () => ({}) });
  const file = new File(['v 0 0 0'], 'chair.obj');
  const loaded = (missing: string[]) => ({
    object: new THREE.Group(),
    animations: [],
    missing,
    release: () => {},
  });
  const convert = () => convertFile([file], file, 'obj', 'glb', 'chair', vi.fn());

  try {
    mocks.loadModel.mockResolvedValueOnce(loaded(['chair.mtl']));
    await expect(convert()).resolves.toMatchObject({ extension: 'glb' });
    mocks.loadModel.mockResolvedValueOnce(loaded(['chair.mtl', 'wood.png']));
    await expect(convert()).rejects.toMatchObject({ files: ['wood.png'] });
  } finally {
    vi.unstubAllGlobals();
  }
});
