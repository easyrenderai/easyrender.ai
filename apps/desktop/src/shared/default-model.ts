import type { StudioJobMode, StudioModelId } from './studio-types';

/** The engine a new job starts with: both agents for a build when both are ready to run. */
export function defaultModel(
  mode: StudioJobMode,
  hasClaude: boolean,
  hasCodex: boolean,
): StudioModelId {
  if (mode === 'generate' && hasClaude && hasCodex) return 'dual-opus-astra';
  if (mode === 'cleanup' && !hasClaude && !hasCodex) return 'blender-only';
  return hasCodex && !hasClaude ? 'gpt-6.3-astra' : 'claude-opus-5-6';
}
