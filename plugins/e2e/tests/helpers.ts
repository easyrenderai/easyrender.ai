import { mkdirSync } from 'node:fs';
import { expect, type Page } from '@playwright/test';

export const API_KEY = 'er_e2e_key';
export const API = 'http://127.0.0.1:4010';

export type ApiRequest = {
  method: string;
  path: string;
  platform?: string;
  store?: string;
  maxCredits?: number;
  items?: Array<{ externalId: string; title: string; imageUrl: string }> | number;
};

export async function apiRequests(): Promise<ApiRequest[]> {
  const response = await fetch(`${API}/__requests`);
  return (await response.json()) as ApiRequest[];
}

export async function resetApi(): Promise<void> {
  await fetch(`${API}/__reset`);
}

/** What the account has left. `resetApi` puts it back to more than any run costs. */
export async function setBalance(credits: number): Promise<void> {
  await fetch(`${API}/__balance?credits=${credits}`);
}

export async function shot(page: Page, name: string): Promise<void> {
  mkdirSync('screenshots', { recursive: true });
  await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
}

/** True when an <img> has loaded and has a size, so a broken image does not pass. */
export async function isImageLoaded(page: Page, selector: string): Promise<boolean> {
  return page.locator(selector).evaluate((img) => {
    const image = img as HTMLImageElement;
    return image.complete && image.naturalWidth > 0;
  });
}

/** "View in 3D" opens the model inside the product page on the click, not before, and closes it. */
export async function checkModelOpensInPage(page: Page, name: string): Promise<void> {
  const button = page.locator('.easyrender-ar__open');
  const frame = page.locator('iframe.easyrender-ar__viewer');
  await expect(button).toHaveText('View in 3D');
  await expect(frame).toHaveCount(0);
  await button.click();
  await expect(frame).toHaveAttribute('src', /\/embed\/r_[0-9a-f]+\?lang=en$/);
  await expect(page.frameLocator('iframe.easyrender-ar__viewer').locator('h1')).toHaveText('3D en');
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  const box = await frame.boundingBox();
  expect(box?.width ?? 0).toBeGreaterThan(200);
  expect(Math.abs((box?.width ?? 0) - (box?.height ?? 0))).toBeLessThan(3);
  await shot(page, name);
  await button.click();
  await expect(frame).toHaveCount(0);
  await expect(button).toHaveAttribute('aria-expanded', 'false');
}

/** What the page shows, for the CI log when a step fails (the screenshots are only in the artifact). */
export async function describePage(page: Page): Promise<string> {
  const text = await page
    .locator('body')
    // biome-ignore lint/performance/useDomNodeTextContent: innerText is the visible text, textContent would add hidden script and style text to the CI log.
    .innerText()
    .catch(() => '(no body)');
  const links = await page
    .locator('a')
    .evaluateAll((anchors) =>
      anchors
        .slice(0, 40)
        .map((a) => `${a.textContent?.trim()} -> ${(a as HTMLAnchorElement).href}`),
    )
    .catch(() => []);
  return [
    `URL: ${page.url()}`,
    `TITLE: ${await page.title().catch(() => '')}`,
    `TEXT: ${text.replace(/\s+/g, ' ').slice(0, 1200)}`,
    `LINKS: ${links.join(' | ').slice(0, 1500)}`,
  ].join('\n');
}
