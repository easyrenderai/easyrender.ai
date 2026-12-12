import { expect, type Page, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';
import { productPhoto } from './paid-flow/png';

// The Chrome extension opens /try?image=<address of the photo the shopper right-clicked>. The page
// shows that photo and starts the free preview only on a click, by sending the address (never a
// file) to POST /api/renders. The photo's site and the API answer are stood in for here: the server
// fetch of a public HTTPS address is covered by the API's own image_url tests.
const PHOTO = 'https://cdn.shop.example/products/oak-table.png';

async function servePhoto(page: Page) {
  await page.route(PHOTO, (route) =>
    route.fulfill({ status: 200, contentType: 'image/png', body: productPhoto() }),
  );
}

function recordPreviews(page: Page) {
  const bodies: unknown[] = [];
  page.on('request', (request) => {
    if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/renders')
      bodies.push(request.postDataJSON());
  });
  return bodies;
}

test('a photo handed over by address is shown and starts only on a click', async ({ page }) => {
  await servePhoto(page);
  const previews = recordPreviews(page);
  await page.route(`${APP_ORIGIN}/api/renders`, (route) =>
    route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Could not fetch a public image', code: 'bad_url' }),
    }),
  );
  await page.goto(`${APP_ORIGIN}/try?image=${encodeURIComponent(PHOTO)}`, {
    waitUntil: 'domcontentloaded',
  });

  const photo = page.locator(`figure img[src="${PHOTO}"]`);
  await expect(photo).toBeVisible();
  await expect
    .poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBe(640);
  await expect(page.locator('figcaption')).toHaveText('Photo from cdn.shop.example');
  await expect(page.getByRole('button', { name: 'Replace photo' })).toBeVisible();
  expect(previews).toHaveLength(0);

  // `next dev` paints before it hydrates: retry the click until the request goes out.
  const start = page.getByRole('button', { name: 'Create free preview' });
  await expect(async () => {
    await start.click();
    expect(previews.length).toBeGreaterThan(0);
  }).toPass();
  expect(previews[0]).toMatchObject({ image_url: PHOTO, prompt: '', isPublic: false });
  // The address the server could not fetch ends on a way forward, not a dead end.
  await expect(page.locator('[data-slot="alert"]')).toContainText(
    'Save it to your device and upload it here.',
  );
});

test('an address the server would refuse opens the plain upload', async ({ page }) => {
  await page.goto(
    `${APP_ORIGIN}/try?image=${encodeURIComponent('http://cdn.shop.example/a.png')}`,
    {
      waitUntil: 'domcontentloaded',
    },
  );
  await expect(page.getByRole('button', { name: 'Upload a photo' })).toBeVisible();
  await expect(page.locator('figure img')).toHaveCount(0);
});
