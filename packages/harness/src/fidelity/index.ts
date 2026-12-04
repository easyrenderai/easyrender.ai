export { type ColorMatchReport, matchColorToPhoto } from './color-match';
export { type CorrectionReport, correctFidelity } from './correction';
export { assertGeometryUnchanged, geometryHash } from './glb-document';
export { improveMaterials, MaterialBudgetError } from './materials';
export {
  assessFidelity,
  FIDELITY_THRESHOLDS,
  type FidelityArtifacts,
  type FidelityReport,
  reportHtml,
  unavailableReport,
} from './qa';
