import { agentAvailable } from '@easyrender/mcp/agent';
import { getMessages, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { AccountMenu } from '@/components/account-menu';
import { loadHeaderAccount } from '@/lib/header-account';
import { AdminShell, type AdminShellLabels } from './admin-shell';
import { ADMIN_NAV } from './nav';

// The frame for every admin page. The layout has already checked that the visitor is a verified
// admin, so the user is always present. Labels are read here so the shell ships no catalogue.
export async function AdminFrame({ userId, children }: { userId: string; children: ReactNode }) {
  const [account, messages, nav] = await Promise.all([
    loadHeaderAccount(userId),
    getMessages(),
    getTranslations('DashboardNav'),
  ]);
  const all = messages.AdminAnalytics.labels as Record<string, string>;
  const labels = Object.fromEntries([
    ...ADMIN_NAV.map((item) => [item.key, all[item.key]]),
    ['nav', all.adminNav],
    ['backToApp', all.backToApp],
    ['more', all.more],
    ['admin', nav('admin')],
  ]) as AdminShellLabels;
  return (
    <AdminShell
      labels={labels}
      isAgentAvailable={agentAvailable()}
      account={<AccountMenu placement="app" copy={account} />}
    >
      {children}
    </AdminShell>
  );
}
