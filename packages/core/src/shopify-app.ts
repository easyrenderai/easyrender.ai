import { db } from '@easyrender/db';
import {
  type CatalogInput,
  type CatalogQuote,
  type CatalogScope,
  type CatalogSummary,
  listCatalog,
  MAX_CATALOG_BATCH,
  quoteCatalog,
  submitCatalog,
} from './catalog';
import { config } from './config';
import { AppError } from './errors';
import { storedQuality } from './render-quality';
import { isListed, isShared } from './renders-shared';
import { reportError } from './report';
import {
  clearRenderMetafields,
  decryptToken,
  ensureShop,
  isShopAccount,
  listShopProducts,
  type ShopifyProduct,
  shopifyEnv,
  signLinkState,
  writeRenderMetafields,
} from './shopify';
import { type ShopifyPack, settlePendingPurchases, shopifyPacks } from './shopify-billing';

// What the embedded Shopify page does, step by step. Every call is for one shop, proven by a
// session token (see ./shopify). The shop's products are read from Shopify each time; the 3D work
// is the shared catalogue queue, with platform "shopify" and the shop's domain as the store.

type Fetch = typeof fetch;

// Where a product is in the pipeline, as the merchant sees it. `missing` has no model and nothing
// running; `no_photo` cannot be built until the product gets a photo.
export type ShopifyProductStatus =
  | 'missing'
  | 'no_photo'
  | 'queued'
  | 'building'
  | 'ready'
  | 'needs_credits'
  | 'needs_info'
  | 'failed';

// The real step a running product is on, read from its render (never a made-up percentage).
export type ShopifyProductStage = 'waiting' | 'sheet' | 'final_sheet' | 'model' | 'starting_build';

export type ShopifyProductRow = {
  id: string;
  title: string;
  // A small thumbnail of the product photo.
  imageUrl: string | null;
  status: ShopifyProductStatus;
  stage: ShopifyProductStage | null;
  error: string | null;
  // The public 3D and AR page of a finished model. Null while it cannot be opened by a visitor.
  modelUrl: string | null;
  // True when "generate" would build this product: missing, or failed and worth another try.
  isSelectable: boolean;
};

export type ShopifyOverview = {
  // Who pays: the account the app made for the shop, or an easyrender account a merchant connected.
  account: 'shop' | 'linked';
  // Where an existing easyrender customer connects their account. Only offered on the shop's own
  // account: it never sells credits, so the app sends nobody off Shopify to pay.
  linkUrl: string | null;
  // Products that still need a model and have a photo, what that costs and the owner's balance.
  eligible: number;
  noPhoto: number;
  quote: CatalogQuote;
  summary: CatalogSummary;
  balance: number;
  // The credit packs sold through Shopify billing, and whether one is waiting for Shopify.
  packs: ShopifyPack[];
  hasPendingPurchase: boolean;
  // Opens the theme editor on the product template with the "View in your room" block to add.
  themeEditorUrl: string;
  // One row per active product: the master grid.
  products: ShopifyProductRow[];
};

// A product is done, or on its way, in these states; failed and needs_info are retried.
const SETTLED = new Set(['ready', 'queued', 'drafting', 'building', 'needs_credits']);

async function open(shop: string, sessionToken: string, fetchImpl: Fetch) {
  const row = await ensureShop(shop, sessionToken, fetchImpl);
  if (!row.userId) throw new AppError('This store has no account yet', 500, 'no_account');
  return { row, userId: row.userId, accessToken: decryptToken(row.accessToken) };
}

type FinishedItem = { externalId: string; renderId: string | null; state: string };

// Takes the models that no longer exist off the products and the catalogue, so a product whose model
// was deleted is missing one again and can be rebuilt, instead of staying "ready" for ever.
// A model only counts as gone when the database answered and it is not there, or its owner deleted
// it. A failed read throws, so an outage never offers to charge for a model that exists; one that
// exists but is busy or no longer shared is still a model. The ids come from the products, whoever
// paid for them, so the lookup is not scoped to one account and only tells whether a model exists
// and, for a public one, its address.
async function dropDeletedModels<T extends FinishedItem>(products: ShopifyProduct[], items: T[]) {
  const finished = items.filter((item) => item.state === 'ready');
  const ids = [...products, ...finished].flatMap((row) => (row.renderId ? [row.renderId] : []));
  const renders = await db().render.findMany({
    where: { id: { in: [...new Set(ids)] }, deletedAt: null },
    select: {
      id: true,
      status: true,
      glbKey: true,
      isPublic: true,
      isLinkShared: true,
      deletedAt: true,
    },
  });
  const held = new Set(renders.map((render) => render.id));
  const isGone = (renderId: string | null) => renderId !== null && !held.has(renderId);
  return {
    products: products.map((product) =>
      isGone(product.renderId) ? { ...product, renderId: null } : product,
    ),
    items: items.filter((item) => item.state !== 'ready' || !isGone(item.renderId)),
    goneItems: finished.filter((item) => isGone(item.renderId)),
    viewable: new Set(
      renders.filter((render) => isShared(render) || isListed(render)).map((render) => render.id),
    ),
  };
}

function plan(
  products: ShopifyProduct[],
  catalogItems: readonly { externalId: string; state: string }[],
  only?: ReadonlySet<string>,
) {
  const states = new Map(catalogItems.map((item) => [item.externalId, item.state]));
  const items: CatalogInput[] = [];
  let noPhoto = 0;
  for (const product of products) {
    if (only && !only.has(product.id)) continue;
    const state = states.get(product.id);
    if (product.renderId || (state && SETTLED.has(state))) continue;
    if (!product.imageUrl) noPhoto += 1;
    else items.push({ externalId: product.id, title: product.title, imageUrl: product.imageUrl });
  }
  return { items, noPhoto };
}

// Shopify's CDN resizes an image with ?width=, so the grid loads small files.
function thumbnail(url: string | null): string | null {
  if (!url) return null;
  try {
    const resized = new URL(url);
    resized.searchParams.set('width', '120');
    return resized.toString();
  } catch {
    return null;
  }
}

async function stagesOf(
  items: { externalId: string; renderId: string | null; state: string }[],
): Promise<Map<string, ShopifyProductStage>> {
  const running = items.filter((item) => ['drafting', 'building'].includes(item.state));
  const renders = await db().render.findMany({
    where: { id: { in: running.flatMap((item) => (item.renderId ? [item.renderId] : [])) } },
    select: { id: true, status: true, buildPredictionId: true, quality: true },
  });
  const byRender = new Map(renders.map((render) => [render.id, render]));
  const stages = new Map<string, ShopifyProductStage>();
  for (const item of running) {
    const render = item.renderId ? byRender.get(item.renderId) : undefined;
    let stage: ShopifyProductStage = 'sheet';
    if (render?.status === 'preview_ready') stage = 'starting_build';
    else if (render?.status === 'rendering') {
      stage =
        render.buildPredictionId || storedQuality(render).buildFallback ? 'model' : 'final_sheet';
    }
    stages.set(item.externalId, stage);
  }
  return stages;
}

export function buildProductRows(
  products: ShopifyProduct[],
  items: { externalId: string; renderId: string | null; state: string; error: string | null }[],
  selectable: ReadonlySet<string>,
  stages: ReadonlyMap<string, ShopifyProductStage>,
  viewable: ReadonlySet<string> = new Set(),
): ShopifyProductRow[] {
  const byId = new Map(items.map((item) => [item.externalId, item]));
  return products.map((product) => {
    const item = byId.get(product.id);
    let status: ShopifyProductStatus;
    if (product.renderId || item?.state === 'ready') status = 'ready';
    else if (item?.state === 'queued') status = 'queued';
    else if (item?.state === 'drafting' || item?.state === 'building') status = 'building';
    else if (item?.state === 'needs_credits') status = 'needs_credits';
    else if (item?.state === 'needs_info') status = 'needs_info';
    else if (item?.state === 'failed') status = 'failed';
    else status = product.imageUrl ? 'missing' : 'no_photo';
    // A product without a photo cannot be retried, whatever its last state was.
    if (!product.imageUrl && status !== 'ready') status = 'no_photo';
    const stage =
      status === 'queued'
        ? 'waiting'
        : status === 'building'
          ? (stages.get(product.id) ?? 'sheet')
          : null;
    const modelId = item?.state === 'ready' ? item.renderId : product.renderId;
    return {
      id: product.id,
      title: product.title,
      imageUrl: thumbnail(product.imageUrl),
      status,
      stage,
      error: status === 'ready' ? null : (item?.error ?? null),
      modelUrl:
        status === 'ready' && modelId && viewable.has(modelId)
          ? `${config.appUrl()}/ar/${modelId}`
          : null,
      isSelectable: selectable.has(product.id),
    };
  });
}

// Shopify's app block deep link: {api key}/{the block's Liquid file name}, added to the main section
// of the product template. The merchant still saves it there. Shopify adds it to the template
// instead when the theme's main section takes no app blocks.
export function themeEditorUrl(shop: string): string {
  const query = [
    'template=product',
    `addAppBlockId=${encodeURIComponent(shopifyEnv.apiKey())}/view-in-room`,
    'target=mainSection',
  ].join('&');
  return `https://${shop}/admin/themes/current/editor?${query}`;
}

export async function shopifyOverview(
  shop: string,
  sessionToken: string,
  fetchImpl: Fetch = fetch,
): Promise<ShopifyOverview> {
  const { userId, accessToken } = await open(shop, sessionToken, fetchImpl);
  const scope: CatalogScope = { userId, platform: 'shopify', store: shop };
  // A pack the merchant just approved in Shopify is credited before the balance is read.
  const [isOwn, waitingPurchases] = await Promise.all([
    isShopAccount(shop, userId),
    settlePendingPurchases(shop, fetchImpl),
  ]);
  const [listed, catalog] = await Promise.all([
    listShopProducts(shop, accessToken, fetchImpl),
    // Reading the catalogue also moves its queue forward.
    listCatalog(scope),
  ]);
  const {
    products,
    items: catalogItems,
    viewable,
  } = await dropDeletedModels(listed, catalog.items);

  // Finished models go onto their product, where the theme block reads them.
  const byId = new Map(products.map((product) => [product.id, product]));
  const finished = catalogItems.flatMap((item) => {
    const product = byId.get(item.externalId);
    return product && item.renderId && item.state === 'ready' && product.renderId !== item.renderId
      ? [{ gid: product.gid, renderId: item.renderId }]
      : [];
  });
  if (finished.length > 0) await writeRenderMetafields(shop, accessToken, finished, fetchImpl);

  // Deleted models come off theirs, unless a new one just took the place. The app opens either way:
  // the next visit tries again.
  const rewritten = new Set(finished.map((item) => item.gid));
  const cleared = listed.flatMap(({ id, gid, renderId }) =>
    renderId && !byId.get(id)?.renderId && !rewritten.has(gid) ? [gid] : [],
  );
  if (cleared.length > 0) {
    await clearRenderMetafields(shop, accessToken, cleared, fetchImpl).catch((error) =>
      reportError(error, { stage: 'shopify-clear-metafields' }),
    );
  }

  const { items, noPhoto } = plan(products, catalogItems);
  const [quote, stages] = await Promise.all([
    quoteCatalog(userId, items.length),
    stagesOf(catalogItems),
  ]);
  return {
    account: isOwn ? 'shop' : 'linked',
    linkUrl: isOwn
      ? `${config.appUrl()}/shopify/connect?${new URLSearchParams({ shop, state: signLinkState(shop) })}`
      : null,
    eligible: items.length,
    noPhoto,
    quote,
    summary: catalog.summary,
    balance: catalog.balance,
    packs: shopifyPacks(),
    hasPendingPurchase: waitingPurchases > 0,
    themeEditorUrl: themeEditorUrl(shop),
    products: buildProductRows(
      products,
      catalogItems,
      new Set(items.map((item) => item.externalId)),
      stages,
      viewable,
    ),
  };
}

// Queues the next batch of products. The page calls it until `remaining` is 0, passing the credits
// the merchant saw on the button; a price that went up since stops the run before anything is queued.
// With `externalIds` only those products are considered, so ready and running ones are never
// rebuilt: a product that has a model or is on its way is skipped even when it is listed.
export async function shopifyGenerate(
  shop: string,
  sessionToken: string,
  input: { approvedCredits: number; isFirst: boolean; externalIds?: string[] },
  fetchImpl: Fetch = fetch,
): Promise<{ sent: number; remaining: number }> {
  const { userId, accessToken } = await open(shop, sessionToken, fetchImpl);
  const scope: CatalogScope = { userId, platform: 'shopify', store: shop };
  const [listed, stored] = await Promise.all([
    listShopProducts(shop, accessToken, fetchImpl),
    db().catalogItem.findMany({
      where: scope,
      select: { id: true, externalId: true, renderId: true, state: true },
    }),
  ]);
  const current = await dropDeletedModels(listed, stored);
  const { items } = plan(
    current.products,
    current.items,
    input.externalIds ? new Set(input.externalIds) : undefined,
  );
  if (items.length === 0) return { sent: 0, remaining: 0 };

  const quote = await quoteCatalog(userId, items.length);
  if (input.isFirst && quote.totalCredits > input.approvedCredits) {
    throw new AppError(
      'The price changed. Reload the page and check it again.',
      409,
      'quote_changed',
    );
  }
  const batch = items.slice(0, MAX_CATALOG_BATCH);
  // The queue leaves a finished product alone, so one whose model was deleted is reopened first.
  // Matching the state and the model makes it a no-op when another click got there before.
  const inBatch = new Set(batch.map((item) => item.externalId));
  for (const item of current.goneItems) {
    if (!inBatch.has(item.externalId)) continue;
    await db().catalogItem.updateMany({
      where: { id: item.id, state: 'ready', renderId: item.renderId },
      data: { state: 'failed', error: 'The render was removed' },
    });
  }
  const { queued } = await submitCatalog(scope, batch, batch.length * quote.creditsPerModel);
  return { sent: queued, remaining: items.length - batch.length };
}
