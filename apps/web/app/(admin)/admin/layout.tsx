import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { AdminFrame } from '@/components/admin-shell/admin-frame';
import { IntlBoundary } from '@/components/intl-boundary';
import { requireAdmin } from '@/lib/admin-analytics/auth';
export const dynamic = 'force-dynamic';
// Every admin tab reads "Page · Easy Render", like the app: the pages give the first part.
export const metadata: Metadata = {
  title: { template: '%s · Easy Render', default: 'Admin · Easy Render' },
  robots: { index: false, follow: false },
  icons: {
    icon: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22%3E%3Cpath d=%22M12 3 3 8v8l9 5 9-5V8Z M3 8l9 5 9-5 M12 13v8%22/%3E%3C/svg%3E',
  },
};
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requireAdmin();
  // The admin's own frame, with its own navigation: never the app's rail or the marketing header.
  // The guard above has already sent anyone who is not a verified admin away.
  if (!user) notFound();
  return (
    <IntlBoundary scope="admin">
      <AdminFrame userId={user.id}>{children}</AdminFrame>
    </IntlBoundary>
  );
}
