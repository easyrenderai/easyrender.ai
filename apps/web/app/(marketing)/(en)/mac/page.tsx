import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MacView } from '@/components/mac/mac-view';
import { JsonLd } from '@/lib/seo/jsonld';
import { macGraph, macMetadata } from '@/lib/seo/pages';
import { isPublished } from '@/lib/seo/routes';

// The download page of the Mac app. The other languages are served by app/[lang]/[...path].
export const generateMetadata = (): Promise<Metadata> => macMetadata('en');

export default async function MacPage() {
  if (!isPublished('mac', 'en')) notFound();
  return (
    <>
      <JsonLd graph={await macGraph('en')} />
      <MacView locale="en" />
    </>
  );
}
