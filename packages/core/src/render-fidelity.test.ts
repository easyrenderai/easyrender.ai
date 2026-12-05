import { readGlbMaterials } from '@easyrender/harness';
import {
  assessFidelity,
  correctFidelity,
  improveMaterials,
  MaterialBudgetError,
  unavailableReport,
} from '@easyrender/harness/fidelity';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { finishMaterialFidelity } from './render-fidelity';
import { reportError } from './report';
import { getFile, putFile } from './storage';

vi.mock('./storage', () => ({ getFile: vi.fn(), putFile: vi.fn() }));
vi.mock('./report', () => ({ reportError: vi.fn() }));
vi.mock('@easyrender/harness/fidelity', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@easyrender/harness/fidelity')>()),
  improveMaterials: vi.fn(),
  correctFidelity: vi.fn(),
  assessFidelity: vi.fn(),
}));
const render = { id: 'test', sourceKey: 'source', name: 'steel', prompt: null };
const original = new Uint8Array([1, 2, 3]);
const improved = new Uint8Array([4, 5, 6]);
beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(getFile).mockResolvedValue(new Uint8Array([1]));
  vi.mocked(putFile).mockImplementation(async (path) => `local:${path}`);
  vi.mocked(improveMaterials).mockResolvedValue({
    bytes: improved,
    geometryHash: 'hash',
    materials: [],
    warnings: [],
  });
  vi.mocked(correctFidelity).mockImplementation(async (bytes) => ({
    bytes,
    report: {
      version: 1,
      status: 'skipped',
      reason: 'uncertain_photo_mask',
      attempts: 0,
      changedTexels: 0,
      warnings: [],
    },
  }));
  vi.mocked(assessFidelity).mockResolvedValue({
    report: unavailableReport('review'),
    html: 'report',
  });
});
describe('pipeline fidelity is advisory', () => {
  it('publishes only the revalidated candidate and stores its before/after decision', async () => {
    const corrected = new Uint8Array([7, 8, 9]);
    vi.mocked(correctFidelity).mockResolvedValue({
      bytes: corrected,
      report: {
        version: 1,
        status: 'accepted',
        reason: 'visible_color_and_texture_improved',
        attempts: 2,
        changedTexels: 1000,
        warnings: [],
      },
    });
    const result = await finishMaterialFidelity(original, render);
    expect(result.bytes).toEqual(corrected);
    const stored = vi.mocked(putFile).mock.calls.find(([path]) => path === 'quality/report.json');
    expect(JSON.parse(new TextDecoder().decode(stored?.[1])).correction.status).toBe('accepted');
  });
  it('keeps the valid material pass if correction unexpectedly fails', async () => {
    vi.mocked(correctFidelity).mockRejectedValue(new Error('failure'));
    const result = await finishMaterialFidelity(original, render);
    expect(result.bytes).toEqual(improved);
    expect(result.fidelity.report.warnings).toContain('correction_unavailable_original_preserved');
  });

  it('returns corrected bytes and persists the flagged report beside the model', async () => {
    const result = await finishMaterialFidelity(original, render);
    expect(result.bytes).toEqual(improved);
    expect(result.fidelity.report.isFlagged).toBe(true);
    expect(result.fidelity.reportKey).toBe('local:quality/report.json');
    const stored = vi.mocked(putFile).mock.calls.find(([path]) => path === 'quality/report.json');
    expect(JSON.parse(new TextDecoder().decode(stored?.[1])).isFlagged).toBe(true);
  });
  it('preserves the original and flags review if a material operation or geometry guard fails', async () => {
    vi.mocked(improveMaterials).mockRejectedValue(new Error('Material pass changed geometry'));
    const result = await finishMaterialFidelity(original, render);
    expect(result.bytes).toEqual(original);
    expect(result.fidelity.report.warnings).toContain(
      'material_pass_unavailable_original_preserved',
    );
  });
  it('keeps a model over the material budget without reporting it as an error', async () => {
    vi.mocked(improveMaterials).mockRejectedValue(
      new MaterialBudgetError('Material texture budget exceeded'),
    );
    const result = await finishMaterialFidelity(original, render);
    expect(result.bytes).toEqual(original);
    expect(result.fidelity.report.warnings).toContain(
      'material_pass_unavailable_original_preserved',
    );
    expect(reportError).not.toHaveBeenCalled();
  });
  it('still returns a publishable model when source or QA storage is unavailable', async () => {
    vi.mocked(putFile).mockRejectedValue(new Error('storage unavailable'));
    const result = await finishMaterialFidelity(original, render);
    expect(result.bytes).toEqual(improved);
    expect(result.fidelity.report.warnings).toContain('qa_artifact_storage_failed');
    vi.mocked(getFile).mockRejectedValue(new Error('source unavailable'));
    const fallback = await finishMaterialFidelity(original, render);
    expect(fallback.bytes).toEqual(original);
    expect(fallback.fidelity.report.status).toBe('unavailable');
  });
});

describe('the stored model states its metalness', () => {
  // A generated model that leaves metalness out: glTF reads it as bare metal and every viewer
  // draws the wood dark (the home page table looked like this before the fix).
  const unstated = () => {
    const json = new TextEncoder().encode(
      JSON.stringify({
        asset: { version: '2.0' },
        materials: [{ pbrMetallicRoughness: { roughnessFactor: 1 } }],
      }),
    );
    const padded = Math.ceil(json.byteLength / 4) * 4;
    const out = new Uint8Array(20 + padded);
    const view = new DataView(out.buffer);
    view.setUint32(0, 0x46546c67, true);
    view.setUint32(4, 2, true);
    view.setUint32(8, out.byteLength, true);
    view.setUint32(12, padded, true);
    view.setUint32(16, 0x4e4f534a, true);
    out.set(json, 20);
    out.fill(0x20, 20 + json.byteLength);
    return out;
  };

  it('stores metalness 0 when the material pass is skipped and the file leaves it out', async () => {
    vi.mocked(improveMaterials).mockRejectedValue(
      new MaterialBudgetError('Material texture budget exceeded'),
    );
    expect(readGlbMaterials(unstated())[0]?.metalness).toBe(1);
    const result = await finishMaterialFidelity(unstated(), render);
    expect(readGlbMaterials(result.bytes)[0]?.metalness).toBe(0);
  });

  it('stores metalness 0 even when the fidelity review itself fails', async () => {
    vi.mocked(improveMaterials).mockRejectedValue(new Error('unavailable'));
    vi.mocked(assessFidelity).mockRejectedValue(new Error('review failed'));
    const result = await finishMaterialFidelity(unstated(), render);
    expect(readGlbMaterials(result.bytes)[0]?.metalness).toBe(0);
  });
});
