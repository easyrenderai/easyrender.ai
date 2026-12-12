import { SITE_URL, tryLink } from './try-link';

// The site the build points at: production by default, a local dev server for testing
// (EASYRENDER_EXTENSION_SITE_URL at build time, see scripts/build.mjs).
declare const __SITE_URL__: string | undefined;
const site = typeof __SITE_URL__ === 'string' && __SITE_URL__ ? __SITE_URL__ : SITE_URL;

const MENU_ID = 'easyrender-turn-into-3d';

// Menus persist across service worker restarts, so they are created once, on install and update.
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: chrome.i18n.getMessage('menuTitle'),
    contexts: ['image'],
  });
});

function open(url: string, tab?: chrome.tabs.Tab) {
  // Next to the page the shopper was on, so closing it brings them back there.
  void chrome.tabs.create({
    url,
    ...(tab?.index === undefined ? {} : { index: tab.index + 1 }),
    ...(tab?.id === undefined || tab.id < 0 ? {} : { openerTabId: tab.id }),
  });
}

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === MENU_ID)
    open(tryLink(info.srcUrl, site, chrome.i18n.getUILanguage()), tab);
});

// The toolbar button has no popup: it opens /try to upload a photo.
chrome.action.onClicked.addListener((tab) =>
  open(tryLink(undefined, site, chrome.i18n.getUILanguage()), tab),
);
