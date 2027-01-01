// The messages the browser needs. NextIntlClientProvider would otherwise serialise every
// namespace into every page's RSC payload, including copy that only server components read
// (the home and landing sections, metadata, the FAQ, the connectors roadmap). Server components
// keep reading the full catalogue through getTranslations; only `useTranslations` calls, which
// can run in the browser, read from this subset. client-messages.test.ts scans the source and
// fails when a `useTranslations` namespace is missing here.

type Messages = { [key: string]: string | Messages };

export const CLIENT_NAMESPACES = [
  'ActivationErrors',
  'Agent',
  'Analytics',
  'AppState',
  'AdminCustomers',
  'AdminGift',
  'AdminInventory',
  'ShopifyApp',
  'ShopifyConnect',
  'Ar',
  'Auth',
  'BuildQuality',
  'BuyButton',
  'Catalog',
  'ConnectorsPanel',
  'ConnectionCheck',
  'Converter.app',
  'AppShell',
  'DashboardNav',
  'Gallery',
  'Hub',
  'Library',
  'LocaleSwitcher',
  'McpSetup',
  'ModelFeedback',
  'PaygPicker',
  'Pricing.calculator',
  'ProductViews',
  'Upscale',
  'Viewer.app',
  'PromptBar',
  'Render',
  'FirstModel',
  'Showcase',
  'Studio.hero',
  'Studio.industries',
  'Studio.lens',
  'Studio.pipeline',
  'Studio.shelf',
  'Studio.tools',
  'Studio.wheel',
] as const;

export type ClientMessageScope =
  | 'all'
  | 'marketing'
  | 'app'
  | 'auth'
  | 'account'
  | 'embedded'
  | 'admin';

// Static marketing, pricing, tool and blog pages: excludes dashboard, library, agent, shopify,
// admin and render-editor copy so edge-cached HTML stays lean.
const MARKETING_CLIENT_NAMESPACES = [
  'ActivationErrors',
  'Analytics',
  'Auth',
  'BuyButton',
  'Catalog',
  'Converter.app',
  'Gallery',
  'Hub',
  'LocaleSwitcher',
  'McpSetup',
  'PaygPicker',
  'Pricing.calculator',
  'PromptBar',
  'Render.modelLoading',
  'Render.modelLoadError',
  'Render.modelNoWebgl',
  'Render.modelNoWebglHint',
  'Render.nextSteps',
  'Showcase',
  'Studio.hero',
  'Studio.industries',
  'Studio.lens',
  'Studio.pipeline',
  'Studio.shelf',
  'Studio.tools',
  'Studio.wheel',
  'Viewer.app',
] as const;

const ADMIN_ONLY_NAMESPACES = new Set(['AdminCustomers', 'AdminGift', 'AdminInventory']);
const STUDIO_ONLY_NAMESPACES = new Set([
  'Studio.hero',
  'Studio.industries',
  'Studio.lens',
  'Studio.pipeline',
  'Studio.shelf',
  'Studio.tools',
  'Studio.wheel',
]);

// Signed-in app, render, auth and account routes: omits admin-only and landing studio strings.
const APP_CLIENT_NAMESPACES = CLIENT_NAMESPACES.filter(
  (path) => !ADMIN_ONLY_NAMESPACES.has(path) && !STUDIO_ONLY_NAMESPACES.has(path),
);

// Sign in and sign up: the app's namespaces plus the stage that sits beside the form.
const AUTH_CLIENT_NAMESPACES = [...APP_CLIENT_NAMESPACES, 'Studio.lens'] as const;

// The per-request pages inside the marketing frame (hub, explorer, AR view, consent screen): the
// app's namespaces plus the studio sections the hub and the explorer draw.
const ACCOUNT_CLIENT_NAMESPACES = [...APP_CLIENT_NAMESPACES, ...STUDIO_ONLY_NAMESPACES] as const;

// Admin routes: only the shell, switcher, agent sidebar, analytics consent and admin panels. The
// render inventory opens the 3D viewer (`ModelView`), whose labels live under `Render`.
const ADMIN_CLIENT_NAMESPACES = [
  'Agent',
  'Analytics',
  'AppShell',
  'AppState',
  'AdminCustomers',
  'AdminGift',
  'AdminInventory',
  'DashboardNav',
  'LocaleSwitcher',
  'Render',
] as const;

// The page inside the Shopify admin: its own copy and nothing about the site's prices.
const EMBEDDED_CLIENT_NAMESPACES = ['ShopifyApp'] as const;

const SCOPED_NAMESPACES: Record<ClientMessageScope, readonly string[]> = {
  all: CLIENT_NAMESPACES,
  marketing: MARKETING_CLIENT_NAMESPACES,
  app: APP_CLIENT_NAMESPACES,
  auth: AUTH_CLIENT_NAMESPACES,
  account: ACCOUNT_CLIENT_NAMESPACES,
  embedded: EMBEDDED_CLIENT_NAMESPACES,
  admin: ADMIN_CLIENT_NAMESPACES,
};

// Copies each listed path (a top-level namespace or a dotted sub-namespace) into a new tree.
export function pickClientMessages(
  messages: Messages,
  pathsOrScope: readonly string[] | ClientMessageScope = CLIENT_NAMESPACES,
) {
  const paths = typeof pathsOrScope === 'string' ? SCOPED_NAMESPACES[pathsOrScope] : pathsOrScope;
  const picked: Messages = {};
  for (const path of paths) {
    const keys = path.split('.');
    let source: string | Messages | undefined = messages;
    for (const key of keys) source = typeof source === 'object' ? source[key] : undefined;
    if (source === undefined) continue;
    let target = picked;
    for (const key of keys.slice(0, -1)) {
      const next = target[key];
      if (typeof next === 'object') {
        target = next;
      } else {
        const branch: Messages = {};
        target[key] = branch;
        target = branch;
      }
    }
    target[keys[keys.length - 1]] = source;
  }
  return picked;
}
