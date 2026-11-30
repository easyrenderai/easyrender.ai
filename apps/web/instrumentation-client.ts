import * as Sentry from '@sentry/nextjs';
import { initBotId } from 'botid/client/core';
import { BOTID_PROTECTED_ROUTES } from './lib/botid-routes';
import { type DomMismatch, guardDomMutations, isPageTranslated } from './lib/dom-mutation-guard';
import {
  BLOB_URL_SPANS,
  BROWSER_ABORT_ERRORS,
  BROWSER_EXTENSION_ERRORS,
  BROWSER_EXTENSION_URLS,
  WEBGL_UNAVAILABLE_ERRORS,
} from './lib/sentry-noise';
import { browserPrivacyOptions } from './lib/sentry-privacy';

// No session replay: shoppers upload product photos and we do not record the screen.
Sentry.init({
  ...browserPrivacyOptions(() => window.location.href),
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  ignoreErrors: [...BROWSER_ABORT_ERRORS, ...BROWSER_EXTENSION_ERRORS, ...WEBGL_UNAVAILABLE_ERRORS],
  ignoreSpans: BLOB_URL_SPANS,
  denyUrls: BROWSER_EXTENSION_URLS,
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.NODE_ENV,
  tracesSampleRate: 0.1,
});

// Before React hydrates: a translated page must not crash on React's next update (see the module).
// Each recovery leaves a breadcrumb. When the page is not translated the cause is unknown (another
// script moving React's nodes, or a bug of ours), so the first one per page is also reported.
let hasReportedDomMismatch = false;
function reportDomMismatch(mismatch: DomMismatch) {
  const isTranslated = isPageTranslated(document.documentElement);
  Sentry.addBreadcrumb({
    category: 'dom.guard',
    level: 'warning',
    message: `${mismatch.operation} recovered`,
    data: { ...mismatch, isTranslated },
  });
  if (isTranslated || hasReportedDomMismatch) return;
  hasReportedDomMismatch = true;
  Sentry.captureMessage(`DOM ${mismatch.operation} recovered: node was not a child`, {
    level: 'warning',
    tags: { dom_operation: mismatch.operation },
    extra: { parent: mismatch.parent, node: mismatch.node },
  });
}
// The unit tests load this file in Node, which has no DOM.
if (typeof Node !== 'undefined') guardDomMutations(Node.prototype, reportDomMismatch);

// Attaches the BotID proof to sign-up, sign-in and the free-preview upload (see lib/botid-routes.ts).
initBotId({ protect: BOTID_PROTECTED_ROUTES });

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
