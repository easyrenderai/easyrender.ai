// Pure helper, importable from the edge proxy: no database, no Node-only modules.

const SHOP_PATTERN = /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/;
export const isShopDomain = (value: unknown): value is string =>
  typeof value === 'string' && SHOP_PATTERN.test(value);
