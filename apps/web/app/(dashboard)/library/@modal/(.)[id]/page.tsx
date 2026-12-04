import { RenderModal } from '@/components/render-modal';
import { RenderScreen } from '@/components/render-screen';

export const dynamic = 'force-dynamic';

// A Library tile opens its render in a dialog over the Library, at /library/{id}. This route only
// answers when someone clicks through from inside the Library: a direct load or a refresh of the
// address goes to the full page instead (see ../../[id]/page.tsx).
export default async function RenderModalPage({ params }: PageProps<'/library/[id]'>) {
  const { id } = await params;
  return (
    <RenderModal>
      <RenderScreen id={id} layout="modal" />
    </RenderModal>
  );
}
