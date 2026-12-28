import { createHmac } from 'node:crypto';
import { db } from '@easyrender/db';
import { RENDER_CREDITS } from '@easyrender/harness';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

// Runs against a real Postgres: set TEST_DATABASE_URL (a scratch database with the schema pushed).
// Shopify's API is faked with a small in-memory store; Replicate and storage are faked as in
// catalog.integration.test.ts. The queue, credits, encryption and links are the real code.
const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

const fake = vi.hoisted(() => ({ start: vi.fn(), upload: vi.fn(), image: vi.fn() }));
vi.mock('@easyrender/harness', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@easyrender/harness')>()),
  checkPhoto: async () => ({
    ok: true,
    warnings: [],
    measures: { width: 1200, height: 900, spread: 40, sharpness: 120 },
  }),
  cutCells: async () => Array.from({ length: 9 }, () => new Uint8Array([1])),
  createReplicate: () => ({
    upload: fake.upload,
    start: fake.start,
    get: async () => ({ status: 'processing' }),
  }),
}));
vi.mock('./storage', () => ({
  getFile: async () => new Uint8Array([1, 2, 3]),
  putFile: async (path: string) => `fake:${path}`,
}));
vi.mock('./remote-image', () => ({
  fetchRemoteImage: (...args: unknown[]) => fake.image(...args),
}));

const run = describe.skipIf(!url);

const KEY = 'client-id-123';
const SECRET = 'shpss_test_secret';
const SHOP = 'my-store.myshopify.com';

function sessionToken() {
  const part = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const body = `${part({ alg: 'HS256' })}.${part({
    iss: `https://${SHOP}/admin`,
    dest: `https://${SHOP}`,
    aud: KEY,
    exp: Math.floor(Date.now() / 1000) + 60,
  })}`;
  return `${body}.${createHmac('sha256', SECRET).update(body).digest('base64url')}`;
}

// A shop with products; records the metafields written and the token exchanges.
function fakeShopify(products: { id: number; title: string; image: string | null }[]) {
  const written: { ownerId: string; value: string }[] = [];
  const exchanges: unknown[] = [];
  const metafields = new Map<string, string>();
  // Admin API tokens Shopify still accepts: expire them with clear().
  const live = new Set<string>();
  // Set `deletes` to have Shopify refuse to take a metafield off a product.
  const refuse = { deletes: false };
  const impl = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const target = String(input);
    const body = JSON.parse(String(init?.body ?? '{}'));
    if (target.endsWith('/admin/oauth/access_token')) {
      exchanges.push(body);
      const token = `shpat_live_${exchanges.length}`;
      live.add(token);
      return Response.json({
        access_token: token,
        scope: 'read_products,write_products',
        ...(body.expiring === '1' || body.grant_type === 'refresh_token'
          ? { expires_in: 3600, refresh_token: `shprt_${exchanges.length}` }
          : {}),
      });
    }
    if (
      !live.has(((init?.headers ?? {}) as Record<string, string>)['x-shopify-access-token'] ?? '')
    ) {
      return new Response('no', { status: 401 });
    }
    if (String(body.query).includes('metafieldsSet')) {
      for (const field of body.variables.metafields) {
        written.push(field);
        metafields.set(field.ownerId, field.value);
      }
      return Response.json({ data: { metafieldsSet: { userErrors: [] } } });
    }
    if (String(body.query).includes('metafieldsDelete')) {
      if (refuse.deletes) {
        return Response.json({
          data: { metafieldsDelete: { userErrors: [{ message: 'Try again later' }] } },
        });
      }
      for (const field of body.variables.metafields) metafields.delete(field.ownerId);
      return Response.json({ data: { metafieldsDelete: { userErrors: [] } } });
    }
    return Response.json({
      data: {
        products: {
          nodes: products.map((product) => ({
            id: `gid://shopify/Product/${product.id}`,
            title: product.title,
            featuredMedia: product.image ? { image: { url: product.image } } : null,
            metafield: metafields.has(`gid://shopify/Product/${product.id}`)
              ? { value: metafields.get(`gid://shopify/Product/${product.id}`) }
              : null,
          })),
          pageInfo: { hasNextPage: false, endCursor: null },
        },
      },
    });
  }) as typeof fetch;
  return { impl, written, exchanges, metafields, live, refuse };
}

run('shopify app (real database)', () => {
  const newUser = async (credits: number) => {
    const id = `u_${Math.random().toString(36).slice(2)}`;
    await db().user.create({ data: { id, name: 'T', email: `${id}@example.com`, credits } });
    return id;
  };

  beforeEach(async () => {
    process.env.SHOPIFY_API_KEY = KEY;
    process.env.SHOPIFY_API_SECRET = SECRET;
    process.env.BETTER_AUTH_SECRET = 'test-secret-test-secret-test-secret';
    process.env.REPLICATE_API_TOKEN = 'test';
    fake.upload.mockReset().mockResolvedValue('https://replicate.test/file');
    fake.start.mockReset().mockImplementation(async () => ({ id: `pred_${Math.random()}` }));
    fake.image
      .mockReset()
      .mockResolvedValue({ bytes: new Uint8Array([1]), contentType: 'image/jpeg' });
    await db().shopifyShop.deleteMany({ where: { shop: SHOP } });
    await db().catalogItem.deleteMany({ where: { platform: 'shopify', store: SHOP } });
    await db().shopifyPurchase.deleteMany({ where: { shop: SHOP } });
    // Each test starts as a fresh install: the account an earlier test made for the shop is let go.
    await db().user.updateMany({ where: { shopifyShop: SHOP }, data: { shopifyShop: null } });
  });

  const ownAccount = async () => db().user.findUniqueOrThrow({ where: { shopifyShop: SHOP } });

  afterAll(async () => {
    await db().$disconnect();
  });

  const products = [
    { id: 1, title: 'Oak chair', image: 'https://cdn.shopify.com/1.jpg' },
    { id: 2, title: 'Walnut table', image: 'https://cdn.shopify.com/2.jpg' },
    { id: 3, title: 'Gift card', image: null },
  ];

  it('gives a new store its own account, offers connecting an existing one, and stores the token encrypted', async () => {
    const { shopifyOverview } = await import('./shopify-app');
    const shopify = fakeShopify(products);
    const overview = await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    // The merchant can use the app at once: no sign-up anywhere, no free credits either.
    expect(overview).toMatchObject({ account: 'shop', balance: 0, eligible: 2, noPhoto: 1 });
    expect(overview.linkUrl).toContain('/shopify/connect?shop=my-store.myshopify.com&state=');
    expect(shopify.exchanges).toHaveLength(1);
    const own = await ownAccount();
    expect(own.email).toMatch(/@shopify\.easyrender\.invalid$/);
    const row = await db().shopifyShop.findUniqueOrThrow({ where: { shop: SHOP } });
    expect(row.userId).toBe(own.id);
    expect(row.accessToken).not.toContain('shpat_live');
    // A second open reuses the stored token and the same account.
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    expect(shopify.exchanges).toHaveLength(1);
    expect(await db().user.count({ where: { shopifyShop: SHOP } })).toBe(1);
  });

  it('asks for a token that expires, and swaps an old or expired one when the app opens', async () => {
    const { shopifyOverview } = await import('./shopify-app');
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    expect(shopify.exchanges).toEqual([expect.objectContaining({ expiring: '1' })]);
    const stored = () => db().shopifyShop.findUniqueOrThrow({ where: { shop: SHOP } });
    const first = await stored();
    expect(first.tokenExpiresAt?.getTime()).toBeGreaterThan(Date.now() + 50 * 60 * 1000);
    expect(first.refreshToken).not.toContain('shprt_');

    // An hour later Shopify no longer accepts it. A shop from before this change has no expiry.
    for (const tokenExpiresAt of [new Date(Date.now() - 1000), null]) {
      const before = shopify.exchanges.length;
      shopify.live.clear();
      await db().shopifyShop.update({ where: { shop: SHOP }, data: { tokenExpiresAt } });
      expect(await shopifyOverview(SHOP, sessionToken(), shopify.impl)).toMatchObject({
        eligible: 2,
      });
      expect(shopify.exchanges).toHaveLength(before + 1);
    }
    expect((await stored()).userId).toBe(first.userId);
  });

  it('renews the token for a webhook, with nobody in the app', async () => {
    const { shopifyOverview } = await import('./shopify-app');
    const { shopAccessToken } = await import('./shopify');
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    expect(await shopAccessToken(SHOP, shopify.impl)).toBe('shpat_live_1');
    await db().shopifyShop.update({
      where: { shop: SHOP },
      data: { tokenExpiresAt: new Date(Date.now() - 1000) },
    });
    expect(await shopAccessToken(SHOP, shopify.impl)).toBe('shpat_live_2');
    expect(shopify.exchanges[1]).toMatchObject({
      grant_type: 'refresh_token',
      refresh_token: 'shprt_1',
    });
    // The new pair is stored: the next call uses it as it is.
    expect(await shopAccessToken(SHOP, shopify.impl)).toBe('shpat_live_2');
    expect(shopify.exchanges).toHaveLength(2);
  });

  it('keeps the store account and its credits through an uninstall and a reinstall', async () => {
    const { shopifyOverview } = await import('./shopify-app');
    const { removeShop } = await import('./shopify');
    const { grantCredits } = await import('./credits');
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    const own = await ownAccount();
    await grantCredits({ userId: own.id, amount: 7, key: `test:${own.id}`, reason: 'test' });
    await removeShop(SHOP);
    const again = await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    expect(shopify.exchanges).toHaveLength(2);
    expect(again).toMatchObject({ account: 'shop', balance: 7 });
    expect((await db().shopifyShop.findUniqueOrThrow({ where: { shop: SHOP } })).userId).toBe(
      own.id,
    );
  });

  it('connecting an existing account moves the store credits and a waiting pack to it', async () => {
    const { shopifyOverview } = await import('./shopify-app');
    const { linkShop } = await import('./shopify');
    const { grantCredits } = await import('./credits');
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    const own = await ownAccount();
    await grantCredits({ userId: own.id, amount: 9, key: `test:${own.id}`, reason: 'test' });
    await db().shopifyPurchase.create({
      data: {
        shop: SHOP,
        userId: own.id,
        chargeId: `gid://shopify/AppPurchaseOneTime/wait-${own.id}`,
        credits: 9,
        amountCents: 900,
      },
    });
    const userId = await newUser(5);
    await linkShop(SHOP, userId);

    const overview = await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    expect(overview).toMatchObject({ account: 'linked', linkUrl: null, balance: 14 });
    expect((await ownAccount()).credits).toBe(0);
    const moves = await db().creditLedger.findMany({
      where: { reason: 'shopify_account_moved', userId: { in: [own.id, userId] } },
    });
    expect(moves.map((row) => [row.userId, row.delta]).sort()).toEqual(
      [
        [own.id, -9],
        [userId, 9],
      ].sort(),
    );
    // The pack Shopify has not confirmed yet is credited to the connected account, and a refund
    // would take credits back from there.
    expect((await db().shopifyPurchase.findFirstOrThrow({ where: { shop: SHOP } })).userId).toBe(
      userId,
    );
    // Connecting again changes nothing.
    await linkShop(SHOP, userId);
    expect(
      await db().creditLedger.count({ where: { reason: 'shopify_account_moved', userId } }),
    ).toBe(1);
  });

  it('refuses to connect an account while the store account is making models', async () => {
    const { shopifyOverview } = await import('./shopify-app');
    const { linkShop } = await import('./shopify');
    const { grantCredits } = await import('./credits');
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    const own = await ownAccount();
    await grantCredits({ userId: own.id, amount: 3, key: `test:${own.id}`, reason: 'test' });
    await db().catalogItem.create({
      data: {
        userId: own.id,
        platform: 'shopify',
        store: SHOP,
        externalId: '1',
        title: 'Oak chair',
        imageUrl: 'https://cdn.shopify.com/1.jpg',
        state: 'building',
      },
    });
    const userId = await newUser(0);
    await expect(linkShop(SHOP, userId)).rejects.toMatchObject({ code: 'shop_busy' });
    expect((await ownAccount()).credits).toBe(3);
    expect((await db().shopifyShop.findUniqueOrThrow({ where: { shop: SHOP } })).userId).toBe(
      own.id,
    );
  });

  it('shows the price of a whole-catalogue run and skips products without a photo', async () => {
    const { shopifyOverview } = await import('./shopify-app');
    const { linkShop } = await import('./shopify');
    const userId = await newUser(RENDER_CREDITS * 5);
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    await linkShop(SHOP, userId);
    const overview = await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    expect(overview).toMatchObject({
      account: 'linked',
      eligible: 2,
      noPhoto: 1,
      balance: RENDER_CREDITS * 5,
      quote: { totalCredits: RENDER_CREDITS * 2, missingCredits: 0 },
    });
    // The master grid has one row per product, whether or not it can be built.
    const rows = (overview as { products: { id: string; status: string; isSelectable: boolean }[] })
      .products;
    expect(rows.map((row) => [row.id, row.status, row.isSelectable])).toEqual([
      ['1', 'missing', true],
      ['2', 'missing', true],
      ['3', 'no_photo', false],
    ]);
  });

  it('builds only the ticked products, shows their stage, and never rebuilds a ready one', async () => {
    const { shopifyOverview, shopifyGenerate } = await import('./shopify-app');
    const { linkShop } = await import('./shopify');
    const userId = await newUser(RENDER_CREDITS * 5);
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    await linkShop(SHOP, userId);

    // The price is for the ticked product alone.
    await expect(
      shopifyGenerate(
        SHOP,
        sessionToken(),
        { approvedCredits: 0, isFirst: true, externalIds: ['2'] },
        shopify.impl,
      ),
    ).rejects.toMatchObject({ code: 'quote_changed' });
    expect(
      await shopifyGenerate(
        SHOP,
        sessionToken(),
        { approvedCredits: RENDER_CREDITS, isFirst: true, externalIds: ['2'] },
        shopify.impl,
      ),
    ).toEqual({ sent: 1, remaining: 0 });
    expect(
      (await db().catalogItem.findMany({ where: { userId } })).map((item) => item.externalId),
    ).toEqual(['2']);

    // It is now running, with its real stage, and no longer offered for building.
    const running = (await shopifyOverview(SHOP, sessionToken(), shopify.impl)) as {
      products: { id: string; status: string; stage: string | null; isSelectable: boolean }[];
    };
    expect(
      running.products.map((row) => [row.id, row.status, row.stage, row.isSelectable]),
    ).toEqual([
      ['1', 'missing', null, true],
      ['2', 'building', 'sheet', false],
      ['3', 'no_photo', null, false],
    ]);

    // Ticking it again, with product 1, only builds product 1.
    expect(
      await shopifyGenerate(
        SHOP,
        sessionToken(),
        { approvedCredits: RENDER_CREDITS, isFirst: true, externalIds: ['1', '2'] },
        shopify.impl,
      ),
    ).toEqual({ sent: 1, remaining: 0 });
    expect(await db().catalogItem.count({ where: { userId } })).toBe(2);
  });

  it('refuses a stale price, queues the products on the next click and writes finished models to the product', async () => {
    const { shopifyOverview, shopifyGenerate } = await import('./shopify-app');
    const { linkShop } = await import('./shopify');
    const userId = await newUser(RENDER_CREDITS * 5);
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    await linkShop(SHOP, userId);

    await expect(
      shopifyGenerate(
        SHOP,
        sessionToken(),
        { approvedCredits: RENDER_CREDITS, isFirst: true },
        shopify.impl,
      ),
    ).rejects.toMatchObject({ code: 'quote_changed' });
    expect(await db().catalogItem.count({ where: { userId } })).toBe(0);

    const result = await shopifyGenerate(
      SHOP,
      sessionToken(),
      { approvedCredits: RENDER_CREDITS * 2, isFirst: true },
      shopify.impl,
    );
    expect(result).toEqual({ sent: 2, remaining: 0 });
    const items = await db().catalogItem.findMany({
      where: { userId },
      orderBy: { externalId: 'asc' },
    });
    expect(items.map((item) => [item.externalId, item.state])).toEqual([
      ['1', 'drafting'],
      ['2', 'drafting'],
    ]);

    // Nothing left to send: the products are on their way.
    expect(
      await shopifyGenerate(
        SHOP,
        sessionToken(),
        { approvedCredits: 0, isFirst: false },
        shopify.impl,
      ),
    ).toEqual({ sent: 0, remaining: 0 });

    // Product 1 finishes: the next overview puts its render id on the Shopify product.
    await db().render.update({
      where: { id: items[0]?.renderId ?? '' },
      data: { status: 'ready', glbKey: 'fake:model.glb' },
    });
    const after = await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    expect(shopify.written).toEqual([
      expect.objectContaining({ ownerId: 'gid://shopify/Product/1', value: items[0]?.renderId }),
    ]);
    expect(after).toMatchObject({ account: 'linked', summary: { ready: 1, drafting: 1 } });
    // Written once: a later overview does not rewrite it.
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    expect(shopify.written).toHaveLength(1);
  });

  // A store whose product 1 has a finished model, as the app and Shopify both see it.
  async function readyModel() {
    const { shopifyOverview } = await import('./shopify-app');
    const { linkShop } = await import('./shopify');
    const userId = await newUser(RENDER_CREDITS * 5);
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    await linkShop(SHOP, userId);
    const render = await db().render.create({
      data: {
        userId,
        status: 'ready',
        glbKey: 'fake:model.glb',
        sourceKey: 'fake:photo.jpg',
        isPublic: false,
        isLinkShared: true,
      },
    });
    await db().catalogItem.create({
      data: {
        userId,
        platform: 'shopify',
        store: SHOP,
        externalId: '1',
        title: 'Oak chair',
        imageUrl: 'https://cdn.shopify.com/1.jpg',
        state: 'ready',
        renderId: render.id,
      },
    });
    const row = async () =>
      (await shopifyOverview(SHOP, sessionToken(), shopify.impl)).products.find(
        (product) => product.id === '1',
      );
    return { userId, shopify, render, row };
  }

  it('links a finished model to its public page, and only while a visitor can open it', async () => {
    const { render, row } = await readyModel();
    expect(await row()).toMatchObject({
      status: 'ready',
      modelUrl: expect.stringMatching(new RegExp(`/ar/${render.id}$`)),
    });
    await db().render.update({ where: { id: render.id }, data: { isLinkShared: false } });
    // Still a model that was paid for: no link, and never offered again.
    expect(await row()).toMatchObject({ status: 'ready', modelUrl: null, isSelectable: false });
  });

  it('offers a product again once its model was deleted, and builds it', async () => {
    const { shopifyGenerate, shopifyOverview } = await import('./shopify-app');
    const { userId, shopify, render, row } = await readyModel();
    expect((await row())?.status).toBe('ready');
    await db().render.update({
      where: { id: render.id },
      data: { deletedAt: new Date(), isLinkShared: false },
    });
    // Neither the metafield still on the product nor the queue's "ready" keeps it stuck.
    expect(shopify.metafields.get('gid://shopify/Product/1')).toBe(render.id);
    expect(await row()).toMatchObject({ status: 'missing', modelUrl: null, isSelectable: true });
    // The theme block shows its buttons while the id is there, and they would open nothing.
    expect(shopify.metafields.has('gid://shopify/Product/1')).toBe(false);

    const generate = () =>
      shopifyGenerate(
        SHOP,
        sessionToken(),
        { approvedCredits: RENDER_CREDITS, isFirst: true, externalIds: ['1'] },
        shopify.impl,
      );
    expect(await generate()).toEqual({ sent: 1, remaining: 0 });
    expect(await generate()).toEqual({ sent: 0, remaining: 0 });
    expect((await row())?.status).toBe('building');

    const item = await db().catalogItem.findFirstOrThrow({ where: { userId, externalId: '1' } });
    expect(item.renderId).not.toBe(render.id);
    await db().render.update({
      where: { id: item.renderId ?? '' },
      data: { status: 'ready', glbKey: 'fake:new.glb' },
    });
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    expect(shopify.metafields.get('gid://shopify/Product/1')).toBe(item.renderId);
  });

  it('still opens the app when Shopify refuses to take a deleted model off its product', async () => {
    const { shopify, render, row } = await readyModel();
    await row();
    await db().render.update({ where: { id: render.id }, data: { deletedAt: new Date() } });
    shopify.refuse.deletes = true;
    expect(await row()).toMatchObject({ status: 'missing', isSelectable: true });
    shopify.refuse.deletes = false;
    await row();
    expect(shopify.metafields.has('gid://shopify/Product/1')).toBe(false);
  });

  it('never offers or charges for a finished model while the database cannot be read', async () => {
    const { shopifyGenerate, shopifyOverview } = await import('./shopify-app');
    const { userId, shopify, row } = await readyModel();
    await row();
    // Reinstalled since: only the id on the product says that it has a model.
    await db().catalogItem.deleteMany({ where: { userId } });
    const outage = vi
      .spyOn(db().render, 'findMany')
      .mockRejectedValue(new Error('connection refused'));
    try {
      await expect(shopifyOverview(SHOP, sessionToken(), shopify.impl)).rejects.toThrow();
      await expect(
        shopifyGenerate(
          SHOP,
          sessionToken(),
          { approvedCredits: RENDER_CREDITS, isFirst: true, externalIds: ['1'] },
          shopify.impl,
        ),
      ).rejects.toThrow('connection refused');
    } finally {
      outage.mockRestore();
    }
    expect(await db().catalogItem.count({ where: { userId } })).toBe(0);
    expect(shopify.metafields.has('gid://shopify/Product/1')).toBe(true);
    expect(await row()).toMatchObject({ status: 'ready', isSelectable: false });
  });

  it('forgets the shop and its products when the app is uninstalled', async () => {
    const { shopifyOverview } = await import('./shopify-app');
    const { linkShop, removeShop } = await import('./shopify');
    const userId = await newUser(RENDER_CREDITS);
    const shopify = fakeShopify(products);
    await shopifyOverview(SHOP, sessionToken(), shopify.impl);
    await linkShop(SHOP, userId);
    await db().catalogItem.create({
      data: {
        userId,
        platform: 'shopify',
        store: SHOP,
        externalId: '1',
        title: 'x',
        imageUrl: 'https://x/1.jpg',
      },
    });
    await removeShop(SHOP);
    expect(await db().shopifyShop.count({ where: { shop: SHOP } })).toBe(0);
    expect(await db().catalogItem.count({ where: { platform: 'shopify', store: SHOP } })).toBe(0);
  });
});
