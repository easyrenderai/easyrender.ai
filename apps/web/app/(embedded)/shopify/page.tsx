import type { Metadata } from 'next';
import { ShopifyApp } from '@/components/shopify-app';
import { noindexMetadata } from '@/lib/seo/metadata';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = noindexMetadata('Easy Render 3D & AR');

// The app's page inside the Shopify admin (the app URL in shopify.app.toml). The root layout adds
// the App Bridge script and the API key meta tag for this path.
export default function ShopifyAppPage() {
  return <ShopifyApp />;
}
