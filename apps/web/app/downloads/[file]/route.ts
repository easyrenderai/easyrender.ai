import { notFound } from 'next/navigation';
import { isPluginZip, PLUGIN_ZIPS } from '@/lib/plugin-downloads';
import { buildPluginZip } from '@/lib/plugin-zip';

// The WooCommerce and PrestaShop plugins as the zip a shop owner uploads. Built once per release,
// from the source in plugins/, and served as a static file.
export const dynamic = 'force-static';
export const dynamicParams = false;

export const generateStaticParams = () => Object.keys(PLUGIN_ZIPS).map((file) => ({ file }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!isPluginZip(file)) notFound();
  return new Response(buildPluginZip(file), {
    headers: {
      'content-type': 'application/zip',
      'content-disposition': `attachment; filename="${file}"`,
      'x-robots-tag': 'noindex',
    },
  });
}
