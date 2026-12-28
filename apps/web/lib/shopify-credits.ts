type Pack = { credits: number };

/**
 * What the merchant has to buy before the ticked products can be made. Products already sent but
 * not built yet still have to be paid from the same balance, so they count first. `pack` is the
 * smallest one that covers the shortfall, or the largest when none does alone.
 */
export function creditShortfall<P extends Pack>({
  selected,
  waiting,
  creditsPerModel,
  balance,
  packs,
}: {
  selected: number;
  waiting: number;
  creditsPerModel: number;
  balance: number;
  packs: readonly P[];
}): { missing: number; pack: P | null } {
  const missing = Math.max(0, (selected + waiting) * creditsPerModel - balance);
  if (missing === 0) return { missing, pack: null };
  const bySize = [...packs].sort((a, b) => a.credits - b.credits);
  return { missing, pack: bySize.find((pack) => pack.credits >= missing) ?? bySize.at(-1) ?? null };
}

// Paying leaves the app for a Shopify page, so the ticked products are kept for the way back. The
// storage can be blocked inside a frame: then the merchant ticks them again.
const SELECTION_KEY = 'er_shopify_selection';

export function savedSelection(): ReadonlySet<string> {
  try {
    const saved: unknown = JSON.parse(window.sessionStorage.getItem(SELECTION_KEY) ?? '[]');
    return new Set(Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}

export function saveSelection(ids: readonly string[]) {
  try {
    if (ids.length > 0) window.sessionStorage.setItem(SELECTION_KEY, JSON.stringify(ids));
    else window.sessionStorage.removeItem(SELECTION_KEY);
  } catch {
    /* Blocked storage. */
  }
}
