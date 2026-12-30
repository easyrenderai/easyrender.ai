import type { Metadata } from 'next';
import { ImageTo3dView } from '@/components/image-to-3d/image-to-3d-view';
import { setPricingContext } from '@/lib/pricing';
import { JsonLd } from '@/lib/seo/jsonld';
import { imageTo3dGraph, imageTo3dMetadata } from '@/lib/seo/pages';

// The English image-to-3D tool page. Its twins in the other languages are served by
// p/[key]/[lang]/[...path]. Built once per pricing key: the key is the `key` route param, see
// p/[key]/layout.tsx.
export async function generateMetadata({
  params,
}: PageProps<'/p/[key]/image-to-3d'>): Promise<Metadata> {
  setPricingContext((await params).key);
  return imageTo3dMetadata('en');
}

export default async function ImageTo3dPage({ params }: PageProps<'/p/[key]/image-to-3d'>) {
  setPricingContext((await params).key);
  return (
    <>
      <JsonLd graph={await imageTo3dGraph('en')} />
      <ImageTo3dView locale="en" />
    </>
  );
}
