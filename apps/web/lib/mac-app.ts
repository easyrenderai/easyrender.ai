/** Always the newest version: `bun run release` in apps/desktop replaces this file. */
export const MAC_DOWNLOAD_URL =
  'https://github.com/easyrenderai/easyrender.ai/releases/download/desktop-latest/easy-render-mac.dmg';

/** Opens the app on the photo of one render. apps/desktop/src/shared/app-url.ts reads it. */
export function appBuildLink(id: string, link: { expires: number; signature: string }): string {
  const query = new URLSearchParams({
    render: id,
    expires: String(link.expires),
    signature: link.signature,
  });
  return `easyrender://build?${query}`;
}
