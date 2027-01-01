import type { ArPlatform } from '@/lib/ar-device';
import { captureBrowser } from './browser';

// The steps between a visitor's first click and a payment that the server events cannot see.
// Properties are ids, numbers and closed vocabularies only: no names, emails or file names.

/** Where a link into the try flow sits. Stable values: dashboards filter on them. */
export type TryCtaPlacement =
  | 'hero'
  | 'header'
  | 'header_nav'
  | 'header_mobile'
  | 'intro'
  | 'pricing'
  | 'closing'
  | 'ecommerce'
  | 'article'
  | 'article_text'
  | 'render_page'
  | 'how_it_works'
  | 'hub'
  | 'explore'
  | 'tools'
  | 'models'
  | 'footer';

/** The try page itself, or the home's upload anchor that older links still use. */
export function isTryHref(href: string) {
  const [path, hash] = href.split('#');
  return path.split('?')[0] === '/try' || hash === 'try';
}

export function captureTryCta(placement: TryCtaPlacement) {
  return captureBrowser('try_cta_clicked', { placement });
}

/** The sign-up panel opened from a locked preview: to save it, or to build it. */
export function captureGateDialog(renderId: string, trigger: 'save' | 'build') {
  return captureBrowser('gate_dialog_opened', { render_id: renderId, trigger });
}

/** A signed-in owner asked to build and was shown the credit packs instead. */
export function captureBuildBlocked(renderId: string, owed: number, balance: number) {
  return captureBrowser('build_blocked_insufficient_credits', {
    render_id: renderId,
    owed: Number(owed),
    balance: Number(balance),
  });
}

/** A buyer choosing a big credit pack followed the notice to the Pro plan. */
export function captureProOfferClick(credits: number) {
  return captureBrowser('pro_offer_clicked', { credits });
}

/** A shop owner downloaded the plugin zip from the stores page. */
export function capturePluginDownload(platform: 'woocommerce' | 'prestashop') {
  return captureBrowser('plugin_downloaded', { platform });
}

export type ArSource = 'ar_page' | 'render_page';

export function captureArOpened(source: ArSource) {
  return captureBrowser('ar_opened', { source });
}

export function captureArUnavailable(device: ArPlatform) {
  return captureBrowser('ar_unavailable', { device });
}
