import { expect, it } from 'bun:test';
import { defaultModel } from './default-model';

it('starts a build with both agents only when both are ready', () => {
  expect(defaultModel('generate', true, true)).toBe('dual-opus-astra');
  expect(defaultModel('generate', true, false)).toBe('claude-opus-5-6');
  expect(defaultModel('generate', false, true)).toBe('gpt-6.3-astra');
  // Clean-up runs one agent.
  expect(defaultModel('cleanup', true, true)).toBe('claude-opus-5-6');
  // Blender can clean up without any agent.
  expect(defaultModel('cleanup', false, false)).toBe('blender-only');
});
