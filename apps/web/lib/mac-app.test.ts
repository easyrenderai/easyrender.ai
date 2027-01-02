import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { MacActions } from '@/components/mac/mac-actions';
import { appBuildLink, MAC_DOWNLOAD_URL } from './mac-app';
import { isMacComputer } from './use-is-mac';

const SAFARI =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15';

it('offers the app on a Mac, not on an iPad, a phone or a PC', () => {
  const at = (userAgent: string, maxTouchPoints = 0) =>
    isMacComputer({ userAgent, maxTouchPoints });
  expect(at(SAFARI)).toBe(true);
  expect(at(SAFARI, 5)).toBe(false);
  expect(at('Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)', 5)).toBe(false);
  expect(at('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe(false);
});

it('writes the link the app reads', () => {
  const signature = 'ab'.repeat(32);
  expect(appBuildLink('cm1_x-2', { expires: 1798848000, signature })).toBe(
    `easyrender://build?render=cm1_x-2&expires=1798848000&signature=${signature}`,
  );
});

it('has the download in the page before any script runs', () => {
  const copy = {
    download: 'Download for Mac',
    needs: 'Needs',
    openPhoto: 'Open my photo',
    openFailed: 'Failed',
    notMac: 'Not a Mac',
    tryWeb: 'Try it free',
  };
  const html = renderToStaticMarkup(createElement(MacActions, { copy }));
  expect(html).toContain(`href="${MAC_DOWNLOAD_URL}"`);
  expect(html).not.toContain('Open my photo');
});
