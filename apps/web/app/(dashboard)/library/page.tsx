import {
  getBalance,
  listFolders,
  listLibrary,
  listViewSets,
  toLibraryView,
  toViewSetView,
} from '@easyrender/core';
import { RENDER_CREDITS, SHEET_CREDITS } from '@easyrender/harness';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { CatalogLibrary } from '@/components/catalog-library';
import { currentUser } from '@/lib/actor';
import { localizedSignInPath } from '@/lib/app-locale';
import { isLibraryFilter } from '@/lib/library-filter';
import { libraryKey } from '@/lib/library-key';

export const dynamic = 'force-dynamic';
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Library');
  return { title: t('metaTitle') };
}

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const user = await currentUser();
  if (!user) redirect(localizedSignInPath(await getLocale(), '/library'));
  const [renders, balance, folders, photoSets] = await Promise.all([
    listLibrary(user.id),
    getBalance(user.id),
    listFolders(user.id),
    // A failed read leaves the renders without their photo sets, not the page broken.
    listViewSets(user.id).catch(() => []),
  ]);
  return (
    <CatalogLibrary
      // A new filter in the address starts the page over, and so does a render that was renamed,
      // built or deleted from its dialog: the list is read again from the server.
      key={libraryKey(filter, renders)}
      initialFilter={isLibraryFilter(filter) ? filter : 'all'}
      initial={renders.map(toLibraryView)}
      initialFolders={folders}
      initialBalance={balance}
      photoSets={photoSets.map(toViewSetView)}
      renderCredits={RENDER_CREDITS}
      sheetCredits={SHEET_CREDITS}
    />
  );
}
