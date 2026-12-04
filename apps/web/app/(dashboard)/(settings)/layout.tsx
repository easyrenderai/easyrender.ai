import type { ReactNode } from 'react';
import { SettingsSwitcher } from '@/components/app-shell/settings-switcher';
import { currentUser } from '@/lib/actor';

// Everything behind the profile: Account, Credits and Connectors. Signed in, their list is in the
// left drawer, and the same pages sit at the top of the page on phones as a segmented row, where the drawers are
// hidden. A visitor can still open Credits, inside the marketing frame, and gets no settings list
// because there are no other settings to reach.
export default async function SettingsLayout({ children }: { children: ReactNode }) {
  const user = await currentUser().catch(() => null);
  return (
    <>
      {user && <SettingsSwitcher className="mb-6 md:hidden" />}
      {children}
    </>
  );
}
