// The store plugins, packed from their source in this repo, so a shop owner downloads one file and
// uploads it to their back office. Each zip holds one folder with the name the store expects.
export const PLUGIN_ZIPS = {
  'easyrender-3d.zip': 'woocommerce/easyrender-3d',
  'easyrender3d.zip': 'prestashop/easyrender3d',
} as const;

export type PluginZip = keyof typeof PLUGIN_ZIPS;

export const pluginZipPath = (file: PluginZip) => `/downloads/${file}`;

export const isPluginZip = (file: string): file is PluginZip => Object.hasOwn(PLUGIN_ZIPS, file);
