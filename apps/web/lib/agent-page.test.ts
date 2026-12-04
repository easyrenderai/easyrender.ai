import { describe, expect, it } from 'vitest';
import { AGENT_PAGE_KINDS, AGENT_SUGGESTIONS, agentPage } from './agent-page';

describe('agentPage', () => {
  it('names the render on its page', () => {
    expect(agentPage('/r/cmx82ye7m0000abc')).toEqual({
      kind: 'render',
      renderId: 'cmx82ye7m0000abc',
    });
  });

  it('reads the app pages, admin and settings by their kind', () => {
    expect(agentPage('/dashboard').kind).toBe('overview');
    expect(agentPage('/library').kind).toBe('library');
    expect(agentPage('/views/abc').kind).toBe('library');
    expect(agentPage('/credits').kind).toBe('credits');
    expect(agentPage('/account').kind).toBe('account');
    expect(agentPage('/connectors').kind).toBe('connectors');
    expect(agentPage('/admin/analytics/revenue').kind).toBe('admin');
    expect(agentPage('/somewhere-else').kind).toBe('other');
  });

  it('does not take /render-like paths for a render', () => {
    expect(agentPage('/rates').kind).toBe('other');
  });

  it('offers suggestions for every kind', () => {
    for (const kind of AGENT_PAGE_KINDS) {
      expect(AGENT_SUGGESTIONS[kind].length).toBeGreaterThan(0);
    }
  });
});
