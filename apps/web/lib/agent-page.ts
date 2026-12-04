import { isSettingsPath } from '@/components/app-shell/nav';

// Which page the Agent sidebar is open on. The chat sends the kind (and a render's id) so the agent
// knows what "this" means, and the sidebar names it in a chip and suggests things that fit it.
export const AGENT_PAGE_KINDS = [
  'overview',
  'library',
  'render',
  'credits',
  'account',
  'connectors',
  'admin',
  'other',
] as const;
export type AgentPageKind = (typeof AGENT_PAGE_KINDS)[number];
export type AgentPage = { kind: AgentPageKind; renderId?: string };

const startsWith = (pathname: string, base: string) =>
  pathname === base || pathname.startsWith(`${base}/`);

export function agentPage(pathname: string): AgentPage {
  if (startsWith(pathname, '/admin')) return { kind: 'admin' };
  if (startsWith(pathname, '/dashboard')) return { kind: 'overview' };
  if (startsWith(pathname, '/library') || startsWith(pathname, '/views')) {
    return { kind: 'library' };
  }
  if (startsWith(pathname, '/r')) {
    const id = pathname.split('/')[2];
    return id ? { kind: 'render', renderId: id } : { kind: 'other' };
  }
  if (startsWith(pathname, '/credits')) return { kind: 'credits' };
  if (startsWith(pathname, '/connectors')) return { kind: 'connectors' };
  if (isSettingsPath(pathname)) return { kind: 'account' };
  return { kind: 'other' };
}

// Message keys under Agent.suggestions, per page. Each one is something the agent can really do
// with its tools, so a suggestion is never a promise it cannot keep.
export type AgentSuggestion = 'latest' | 'credits' | 'building' | 'status' | 'next' | 'balance';
export const AGENT_SUGGESTIONS: Record<AgentPageKind, readonly AgentSuggestion[]> = {
  overview: ['latest', 'credits'],
  library: ['building', 'latest'],
  render: ['status', 'next'],
  credits: ['balance', 'credits'],
  account: ['balance', 'latest'],
  connectors: ['balance', 'latest'],
  admin: ['latest', 'balance'],
  other: ['latest', 'balance'],
};
