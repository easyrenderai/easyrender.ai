import { BOTID_PROTECTED_ROUTES } from './botid-routes';

// The browser half of lib/turnstile.ts: it adds a proof to the protected requests, the same ones
// BotID guards on Vercel, so no form or upload has to know about it. Nearly every visitor sees
// nothing; Cloudflare shows a checkbox in the corner only when it is unsure.
const HEADER = 'x-easyrender-browser-proof';
const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
// Long enough to tick the box. After it the request goes out without a proof and is refused with
// a message that says what to do.
const PROOF_TIMEOUT_MS = 30_000;

type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string | undefined;
  remove: (widget: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let loading: Promise<Turnstile> | undefined;
function load(): Promise<Turnstile> {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.async = true;
    script.onload = () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile did not start'));
    script.onerror = () => reject(new Error('Turnstile did not load'));
    document.head.append(script);
  }).catch((error) => {
    // The next protected request tries again.
    loading = undefined;
    throw error;
  });
  return loading;
}

async function newProof(siteKey: string): Promise<string | null> {
  const turnstile = await load();
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647';
  document.body.append(box);
  let widget: string | undefined;
  try {
    return await new Promise<string | null>((resolve) => {
      setTimeout(() => resolve(null), PROOF_TIMEOUT_MS);
      widget = turnstile.render(box, {
        sitekey: siteKey,
        theme: 'dark',
        appearance: 'interaction-only',
        callback: resolve,
        'error-callback': () => resolve(null),
      });
    });
  } finally {
    if (widget) turnstile.remove(widget);
    box.remove();
  }
}

function isProtected(input: RequestInfo | URL, init?: RequestInit): boolean {
  const isRequest = typeof Request !== 'undefined' && input instanceof Request;
  const method = (init?.method ?? (isRequest ? input.method : 'GET')).toUpperCase();
  const url = new URL(isRequest ? input.url : String(input), window.location.href);
  return (
    url.origin === window.location.origin &&
    BOTID_PROTECTED_ROUTES.some((route) => route.path === url.pathname && route.method === method)
  );
}

/** Adds a proof to every protected request the page makes from now on. */
export function initTurnstile(
  siteKey: string,
  prove: (siteKey: string) => Promise<string | null> = newProof,
): void {
  const send = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    if (!isProtected(input, init)) return send(input, init);
    const proof = await prove(siteKey).catch(() => null);
    if (!proof) return send(input, init);
    const headers = new Headers(
      init?.headers ?? (input instanceof Request ? input.headers : undefined),
    );
    headers.set(HEADER, proof);
    return send(input, { ...init, headers });
  };
}
