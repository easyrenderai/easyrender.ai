import type { StudioAgentId, StudioToolsStatus, ToolInfo } from './studio-types';

export type SetupState = 'ready' | 'signed-out' | 'missing';

/** What someone runs in their own terminal: the app never handles a Claude or ChatGPT login. */
export const SIGN_IN_COMMANDS: Record<StudioAgentId, string> = {
  claude: 'claude auth login',
  codex: 'codex login',
};

/**
 * Reads `claude auth status --json` or `codex login status`. Only a clear "no" counts: an older CLI
 * without the command, or an answer nobody has seen before, must not block someone who is signed in.
 */
export function isSignedOutAnswer(agent: StudioAgentId, output: string): boolean {
  return agent === 'claude'
    ? /"loggedIn"\s*:\s*false/.test(output)
    : /^not logged in/im.test(output);
}

export function setupState(tool: ToolInfo): SetupState {
  if (!tool.isAvailable) return 'missing';
  return tool.isSignedIn ? 'ready' : 'signed-out';
}

/** A build needs Blender and one agent. */
export function canBuild(status: StudioToolsStatus): boolean {
  return (
    setupState(status.blender) === 'ready' &&
    [status.claude, status.codex].some((agent) => setupState(agent) === 'ready')
  );
}

/** Nothing left to fix. A second agent that was never installed is a choice, not a fault. */
export function isSetupDone(status: StudioToolsStatus): boolean {
  return (
    canBuild(status) &&
    [status.claude, status.codex].every((agent) => setupState(agent) !== 'signed-out')
  );
}
