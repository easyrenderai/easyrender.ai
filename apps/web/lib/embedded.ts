import { isShopDomain } from '@easyrender/core/shopify-domain';

/** The Shopify app's own page. /shopify/connect opens in a normal tab, so it is not embedded. */
export const EMBEDDED_PATH = /^\/shopify\/?$/;

/**
 * Who may put a Shopify page in a frame, as a Content-Security-Policy value. Shopify's review wants
 * the admin of the one shop that opened the app, never a wildcard: Shopify sends that shop in the
 * address each time it loads the frame. Without a real one, and on the connect page, whose button
 * moves a store's credits, nobody may.
 */
export function shopifyFrameAncestors(pathname: string, shop: string | null): string | null {
  if (pathname !== '/shopify' && !pathname.startsWith('/shopify/')) return null;
  return EMBEDDED_PATH.test(pathname) && isShopDomain(shop)
    ? `frame-ancestors https://${shop} https://admin.shopify.com`
    : "frame-ancestors 'none'";
}
