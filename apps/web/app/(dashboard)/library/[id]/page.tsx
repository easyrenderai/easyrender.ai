import { redirect } from 'next/navigation';

// The dialog's address. Opened directly or refreshed, it shows the same render as a full page.
export default async function LibraryRenderPage({ params }: PageProps<'/library/[id]'>) {
  const { id } = await params;
  redirect(`/r/${encodeURIComponent(id)}`);
}
