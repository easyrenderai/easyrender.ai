import { withStatedMetalness } from '@easyrender/harness';
import {
  assessFidelity,
  type ColorMatchReport,
  type CorrectionReport,
  correctFidelity,
  type FidelityReport,
  improveMaterials,
  MaterialBudgetError,
  matchColorToPhoto,
  reportHtml,
  unavailableReport,
} from '@easyrender/harness/fidelity';
import { reportError } from './report';
import { getFile, putFile } from './storage';

export type StoredFidelity = {
  report: FidelityReport;
  reportKey?: string;
  htmlKey?: string;
  comparisonKey?: string;
};

// This is deliberately separate from generation guardrails: neither an uncertain material,
// a QA warning nor a failed QA/storage operation can fail/refund an otherwise valid model.
export async function finishMaterialFidelity(
  original: Uint8Array,
  render: { id: string; sourceKey: string; name: string | null; prompt: string | null },
): Promise<{ bytes: Uint8Array; fidelity: StoredFidelity }> {
  let bytes = original;
  const warnings: string[] = [];
  try {
    const source = await getFile(render.sourceKey);
    const context = [render.name, render.prompt].filter(Boolean).join('. ');
    try {
      const improved = await improveMaterials(original, source, context);
      bytes = improved.bytes;
      warnings.push(...improved.warnings);
    } catch (error) {
      warnings.push('material_pass_unavailable_original_preserved');
      // A model over the pass's size budget is expected input, kept as it is and flagged in the
      // report; anything else is a fault worth a Sentry event.
      if (!(error instanceof MaterialBudgetError))
        reportError(error, { renderId: render.id, stage: 'material_fidelity' });
    }
    let correction: CorrectionReport | undefined;
    try {
      const corrected = await correctFidelity(bytes, source);
      bytes = corrected.bytes;
      correction = corrected.report;
      if (correction.status !== 'accepted') warnings.push(`correction:${correction.reason}`);
    } catch (error) {
      warnings.push('correction_unavailable_original_preserved');
      reportError(error, { renderId: render.id, stage: 'fidelity_correction' });
    }
    // The per-texel pass often skips (no camera that lines up, too few safe texels). A generated
    // texture is then usually darker and flatter than the photo, so match the object's colour.
    let colorMatch: ColorMatchReport | undefined;
    if (correction?.status !== 'accepted') {
      try {
        const matched = await matchColorToPhoto(bytes, source);
        bytes = matched.bytes;
        colorMatch = matched.report;
      } catch (error) {
        reportError(error, { renderId: render.id, stage: 'color_match' });
      }
    }
    // Whatever the passes did, the stored file states its metalness (see withStatedMetalness).
    bytes = withStatedMetalness(bytes);
    const artifacts = await assessFidelity(bytes, source, { context, ...correction?.camera });
    artifacts.report.correction = correction;
    artifacts.report.colorMatch = colorMatch;
    artifacts.report.warnings.push(...warnings);
    artifacts.report.isFlagged ||= warnings.length > 0;
    const fidelity: StoredFidelity = { report: artifacts.report };
    try {
      const [comparisonKey, htmlKey, reportKey] = await Promise.all([
        artifacts.comparison
          ? putFile('quality/comparison.png', artifacts.comparison, 'image/png')
          : undefined,
        putFile(
          'quality/report.html',
          new TextEncoder().encode(reportHtml(artifacts.report, artifacts.comparison)),
          'text/html; charset=utf-8',
        ),
        putFile(
          'quality/report.json',
          new TextEncoder().encode(JSON.stringify(artifacts.report)),
          'application/json',
        ),
      ]);
      if (comparisonKey) fidelity.comparisonKey = comparisonKey;
      fidelity.htmlKey = htmlKey;
      fidelity.reportKey = reportKey;
    } catch (error) {
      fidelity.report.isFlagged = true;
      fidelity.report.warnings.push('qa_artifact_storage_failed');
      reportError(error, { renderId: render.id, stage: 'fidelity_artifacts' });
    }
    return { bytes, fidelity };
  } catch (error) {
    reportError(error, { renderId: render.id, stage: 'fidelity_qa' });
    return {
      bytes: withStatedMetalness(bytes),
      fidelity: { report: unavailableReport('fidelity_unavailable_review_manually') },
    };
  }
}
