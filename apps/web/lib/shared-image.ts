// A photo handed to /try by address (`/try?image=https://…`), as the Chrome extension does when a
// shopper picks "Turn into 3D" on an image. The server fetches it again and re-checks everything
// (public address, type, size), so this only keeps an address the server would refuse off the page.
const MAX_URL_LENGTH = 2048;

export function sharedImageUrl(value: string | string[] | undefined): string | null {
  if (typeof value !== 'string' || !value || value.length > MAX_URL_LENGTH) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  // The same address rules as fetchRemoteImage in packages/core: HTTPS on the default port, no
  // credentials in the address.
  if (url.protocol !== 'https:' || url.username || url.password || (url.port && url.port !== '443'))
    return null;
  return url.href;
}
