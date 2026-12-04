import { expect, it } from 'vitest';
import { isPrefetchSkipped, needsDocumentNavigation } from './locale-navigation';

it('reloads locale layouts across the Hub boundary and a home redirect', () => {
  expect(needsDocumentNavigation('/hub', 'es', '/es')).toBe(true);
  expect(needsDocumentNavigation('/', 'en', '/hub')).toBe(true);
  expect(needsDocumentNavigation('/#try', 'en', '/pricing')).toBe(true);
  expect(needsDocumentNavigation('/es', 'en', '/hub')).toBe(true);
  expect(needsDocumentNavigation('/sign-up', 'fr', '/fr/tarifs')).toBe(true);
});
it('keeps same-language navigation and in-page anchors on the client router', () => {
  expect(needsDocumentNavigation('#try', 'es', '/es')).toBe(false);
  expect(needsDocumentNavigation('/es/precios', 'es', '/es')).toBe(false);
  expect(needsDocumentNavigation('/#try', 'en', '/')).toBe(false);
});
it('sends a route handler to the browser, not the client router', () => {
  expect(needsDocumentNavigation('/api/openapi.json', 'en', '/image-to-3d-api')).toBe(true);
});
it('skips prefetching the current page and the priced pages', () => {
  expect(isPrefetchSkipped('/image-to-3d-api', '/image-to-3d-api')).toBe(true);
  expect(isPrefetchSkipped('/image-to-3d-api#connect', '/image-to-3d-api')).toBe(true);
  expect(isPrefetchSkipped('/mcp', '/image-to-3d-api')).toBe(false);
  expect(isPrefetchSkipped('/mcp/', '/mcp')).toBe(true);
  expect(isPrefetchSkipped('/ecommerce', '/image-to-3d-api')).toBe(true);
  expect(isPrefetchSkipped('/pricing', '/mcp')).toBe(true);
  expect(isPrefetchSkipped('/explore', '/mcp')).toBe(false);
  expect(isPrefetchSkipped('https://example.com/mcp', '/mcp')).toBe(false);
});
