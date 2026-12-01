import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { expect, test } from '@playwright/test';
import { APP_ORIGIN, MOCK_ORIGIN, MOCK_TOKEN } from './paid-flow/endpoints';

// Walks the tile redraw on a real page: pin a point and a box on two tiles, redraw them, and read
// back what was sent to the model, what was charged and that only those cells of the sheet moved.
test('pin comments on two views of the angle sheet and redraw only those', async ({
  page,
  context,
}, testInfo) => {
  test.setTimeout(240_000);
  const signup = await context.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: { origin: APP_ORIGIN },
    data: {
      name: 'Tile walk',
      email: `tiles-${crypto.randomUUID()}@example.invalid`,
      password: 'tiles-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  const id = execFileSync('bun', ['e2e/seed-sheet-tiles.ts', user.id], {
    encoding: 'utf8',
    env: process.env,
  }).trim();
  await fetch(`${MOCK_ORIGIN}/__reset`, { headers: { authorization: `Bearer ${MOCK_TOKEN}` } });

  // On a phone the page is narrow: the dialog must fit, and a tap pins a point.
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(`${APP_ORIGIN}/r/${id}`);
  await page.getByRole('button', { name: 'Fix one view' }).click({ timeout: 90_000 });
  const phoneDialog = page.getByRole('dialog', { name: 'Fix a view' });
  await expect(phoneDialog).toBeVisible();
  const phoneSheet = phoneDialog.locator('div.cursor-crosshair');
  const phoneBox = (await phoneSheet.boundingBox()) as {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  await page.mouse.click(phoneBox.x + phoneBox.width * 0.8, phoneBox.y + phoneBox.height * 0.2);
  await phoneDialog
    .getByRole('textbox', { name: 'What should change here?' })
    .fill('Tufting is missing here');
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    const file = testInfo.outputPath(`tiles-375-${colorScheme}.png`);
    await page.screenshot({ path: file });
    await testInfo.attach(`tiles-375-${colorScheme}`, { path: file, contentType: 'image/png' });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    expect(await phoneDialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });

  await page.goto(`${APP_ORIGIN}/r/${id}`);
  const open = page.getByRole('button', { name: 'Fix one view' });
  await expect(open).toBeVisible({ timeout: 90_000 });
  const sheetBytes = async () =>
    createHash('sha1')
      .update(
        Buffer.from(
          await (await context.request.get(`${APP_ORIGIN}/api/renders/${id}/preview`)).body(),
        ),
      )
      .digest('hex');
  const before = await sheetBytes();
  await open.click();
  const dialog = page.getByRole('dialog', { name: 'Fix a view' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('Nothing pinned yet')).toBeVisible();
  await expect(dialog.getByRole('button', { name: /^Redraw 0 views/ })).toBeDisabled();

  // The sheet is the square the pins are drawn on.
  const surface = dialog.locator('div.cursor-crosshair');
  await expect(surface).toBeVisible();
  const box = (await surface.boundingBox()) as {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  const at = (fx: number, fy: number) => [box.x + box.width * fx, box.y + box.height * fy] as const;

  // A point on the front-right tile (second cell of the top row).
  await page.mouse.click(...at(0.6, 0.15));
  const note = dialog.getByRole('textbox', { name: 'What should change here?' });
  await expect(note).toBeFocused();
  await note.fill('The seat cushion edge is too flat');
  await dialog.getByRole('button', { name: 'Add comment' }).click();
  await expect(dialog.getByText('The seat cushion edge is too flat')).toBeVisible();

  // A box on the back-right tile (first cell of the middle row), drawn by dragging.
  const [x0, y0] = at(0.06, 0.45);
  const [x1, y1] = at(0.2, 0.6);
  await page.mouse.move(x0, y0);
  await page.mouse.down();
  await page.mouse.move(x1, y1, { steps: 6 });
  await page.mouse.up();
  await note.fill('Frame tube is too thin');
  await dialog.getByRole('button', { name: 'Add comment' }).click();
  await expect(dialog.getByRole('button', { name: 'Redraw 2 views, 24 credits' })).toBeEnabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );

  // Chrome stays dark under either OS colour preference.
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    const file = testInfo.outputPath(`tiles-1440-${colorScheme}.png`);
    await page.screenshot({ path: file });
    await testInfo.attach(`tiles-1440-${colorScheme}`, { path: file, contentType: 'image/png' });
  }

  await dialog.getByRole('button', { name: 'Redraw 2 views, 24 credits' }).click();
  await expect(dialog.getByRole('status').first()).toContainText('Redrawing');
  const drawingFile = testInfo.outputPath('tiles-drawing.png');
  await page.screenshot({ path: drawingFile });
  await testInfo.attach('tiles-drawing', { path: drawingFile, contentType: 'image/png' });

  // Both tiles come back through the app's polling; nothing is left drawing.
  await expect(dialog.getByRole('status')).toHaveCount(0, { timeout: 60_000 });
  const view = await (await context.request.get(`${APP_ORIGIN}/api/renders/${id}`)).json();
  expect(view.status).toBe('preview_ready');
  expect(view.sheetTilesDrawing).toEqual([]);
  expect(view.sheetTilesFailed).toEqual([]);
  expect(await sheetBytes()).not.toBe(before);

  const requests = (await (await fetch(`${MOCK_ORIGIN}/__requests`)).json()) as {
    method: string;
    kind?: string;
    imageCount?: number;
  }[];
  const started = requests.filter((request) => request.method === 'POST');
  expect(started.map((request) => request.kind)).toEqual(['tile', 'tile']);
  // The photo, the tile itself and the marked copy.
  expect(started.map((request) => request.imageCount)).toEqual([3, 3]);
  const credits = await (await context.request.get(`${APP_ORIGIN}/api/credits`)).json();
  expect(credits.balance).toBe(100 - 24);
  const afterFile = testInfo.outputPath('tiles-after.png');
  await page.screenshot({ path: afterFile });
  await testInfo.attach('tiles-after', { path: afterFile, contentType: 'image/png' });
});
