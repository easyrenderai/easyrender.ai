import { listRenders, previewAllowance } from '@easyrender/core';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { HomeComposer } from '@/components/app-shell/home-composer';
import { RecentRenders } from '@/components/app-shell/recent-renders';
import { currentUser } from '@/lib/actor';
import { localizedSignInPath } from '@/lib/app-locale';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Dashboard');
  return { title: t('metaTitle') };
}

// Home: one job, add a photo and get a free preview. Under it, the last three renders (an agent's
// too) and the link to connect an agent; the rest is in the Library. The numbers are in the rail
// previews, and the email series opt-in is on the Account page.
export default async function DashboardPage() {
  const user = await currentUser();
  if (!user) redirect(localizedSignInPath(await getLocale(), '/dashboard'));
  // Shown before the limit is hit, not only in the error after it. A failed read just hides it.
  // Both reads are extras: a failure hides them and keeps the uploader.
  const [allowance, recent] = await Promise.all([
    previewAllowance({ userId: user.id }).catch(() => null),
    listRenders(user.id, 3, { isFailedHidden: true }).catch(() => []),
  ]);
  return (
    <HomeComposer
      freePreviews={allowance?.isFree ? { left: allowance.left, limit: allowance.limit } : null}
    >
      <RecentRenders
        renders={recent.map((render) => ({
          id: render.id,
          name: render.name,
          prompt: render.prompt,
          status: render.status,
          createdAt: render.createdAt.toISOString(),
        }))}
      />
    </HomeComposer>
  );
}
