import { expect, it } from 'bun:test';
import { canBuild, isSetupDone, isSignedOutAnswer, type SetupState } from './setup';
import type { StudioToolsStatus, ToolInfo } from './studio-types';

function tool(id: ToolInfo['id'], state: SetupState): ToolInfo {
  const isAvailable = state !== 'missing';
  return {
    id,
    label: id,
    modelLabel: '',
    isAvailable,
    isSignedIn: state === 'ready',
    binaryPath: isAvailable ? id : null,
    version: null,
  };
}
const tools = (claude: SetupState, codex: SetupState, blender: SetupState): StudioToolsStatus => ({
  claude: tool('claude', claude),
  codex: tool('codex', codex),
  blender: tool('blender', blender),
});

it('builds with one ready agent and Blender', () => {
  expect(canBuild(tools('ready', 'missing', 'ready'))).toBe(true);
  expect(canBuild(tools('missing', 'ready', 'ready'))).toBe(true);
  expect(canBuild(tools('signed-out', 'missing', 'ready'))).toBe(false);
  expect(canBuild(tools('ready', 'ready', 'missing'))).toBe(false);
});

it('stops asking once nothing is broken', () => {
  expect(isSetupDone(tools('ready', 'missing', 'ready'))).toBe(true);
  expect(isSetupDone(tools('ready', 'signed-out', 'ready'))).toBe(false);
  expect(isSetupDone(tools('ready', 'ready', 'missing'))).toBe(false);
});

it('calls someone signed out only on a clear answer', () => {
  expect(isSignedOutAnswer('claude', '{\n  "loggedIn": false,\n  "authMethod": "none"\n}')).toBe(
    true,
  );
  expect(isSignedOutAnswer('claude', '{ "loggedIn": true }')).toBe(false);
  expect(isSignedOutAnswer('claude', "error: unknown command 'auth'")).toBe(false);
  expect(isSignedOutAnswer('codex', 'Not logged in\n')).toBe(true);
  expect(isSignedOutAnswer('codex', 'Logged in using ChatGPT')).toBe(false);
  expect(isSignedOutAnswer('codex', '')).toBe(false);
});
