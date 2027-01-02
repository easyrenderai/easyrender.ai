import { execFileSync } from 'node:child_process';
import { expect, type Locator, type Page, test } from '@playwright/test';
import { APP_ORIGIN } from './paid-flow/endpoints';

test.setTimeout(120_000);

async function waitForDesktopLibrary(page: Page) {
  // SSR cards are visible before hydration. The desktop media query then replaces their
  // subtree, which can detach a link between pointer-down and pointer-up. This filter is
  // portaled into the drawer only after the desktop Library has mounted with its handlers.
  await expect(
    page.getByRole('navigation', { name: 'Library' }).getByRole('button', { name: /^All \d/ }),
  ).toBeVisible();
}

// A breakpoint/hydration change can remount a card while scrolling; measure the current DOM.
async function expectActionClickable(action: Locator) {
  await expect(async () => {
    await action.scrollIntoViewIfNeeded();
    expect(
      await action.evaluate((node) => {
        const rect = node.getBoundingClientRect();
        return [rect.left + 4, rect.right - 4].every((x) =>
          node.contains(document.elementFromPoint(x, rect.top + rect.height / 2)),
        );
      }),
    ).toBe(true);
  }).toPass({ timeout: 15_000 });
}

test.beforeEach(async ({ page, context }) => {
  const signup = await context.request.post(`${APP_ORIGIN}/api/auth/sign-up/email`, {
    headers: {
      origin: APP_ORIGIN,
      'x-forwarded-for': `127.0.0.${Math.floor(Math.random() * 200) + 10}`,
    },
    data: {
      name: 'Library QA',
      email: `library-qa-${crypto.randomUUID()}@example.invalid`,
      password: 'library-qa-fixture-password',
    },
  });
  expect(signup.ok()).toBe(true);
  const { user } = (await signup.json()) as { user: { id: string } };
  execFileSync('bun', ['e2e/seed-library-tidy.ts', user.id], { env: process.env });
  await page.setViewportSize({ width: 1888, height: 951 });
  await page.goto(`${APP_ORIGIN}/library`);
  await waitForDesktopLibrary(page);
  await expect(page.locator('figure').first()).toBeVisible();
});

test('desktop Library readiness waits for hydration even when cards are already visible', async ({
  page,
}) => {
  let releaseScripts = () => {};
  const scripts = new Promise<void>((resolve) => {
    releaseScripts = resolve;
  });
  await page.route('**/_next/static/**/*.js', async (route) => {
    await scripts;
    await route.continue();
  });
  try {
    await page.reload({ waitUntil: 'commit' });
    // The old readiness assertion succeeds with JavaScript still blocked.
    await expect(page.locator('figure').first()).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Library' })).toBeHidden();
  } finally {
    releaseScripts();
  }
  await waitForDesktopLibrary(page);
  await page.getByRole('link', { name: 'Armchair with sheet', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page).toHaveURL(/\/library\/[^/]+$/);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page).toHaveURL(`${APP_ORIGIN}/library`);
});

test('failed cards remain visible in All and in the Failed filter with Retry', async ({ page }) => {
  const failed = page.locator('figure').filter({ hasText: 'Failed vase' });
  await expect(failed).toBeVisible();
  await expect(failed.getByRole('button', { name: 'Retry', exact: true })).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Library' })
    .getByRole('button', { name: /^Failed/ })
    .click();
  await expect(page.locator('figure')).toHaveCount(2);
});

test('desktop filters have width and receive clicks, and remain usable after collapse and resize', async ({
  page,
}, testInfo) => {
  for (const width of [1888, 1248, 1920, 500, 1888]) {
    await page.setViewportSize({ width, height: 951 });
    if (width === 500) {
      await expect(page.getByRole('button', { name: 'Library', exact: true })).toBeVisible();
      continue;
    }
    const drawer = page.getByRole('navigation', { name: 'Library' });
    const panels = await page.locator('[data-panel]').evaluateAll((nodes) =>
      nodes.map((node) => ({
        id: node.id,
        rect: node.getBoundingClientRect().toJSON(),
        style: node.getAttribute('style'),
      })),
    );
    await testInfo.attach(`panels-${width}`, {
      body: JSON.stringify(panels),
      contentType: 'application/json',
    });
    // Playwright waits for painted frames before it clicks, and a busy CI runner takes more than 5 s
    // to paint them right after a resize. Same limit as `expect` in playwright.config.ts.
    await drawer.getByRole('button', { name: /^Needs 3D/ }).click({ timeout: 30_000 });
    await expect(page.locator('figure')).toHaveCount(3);
    await drawer.getByRole('button', { name: /^All \d/ }).click();
  }
  await page.getByRole('button', { name: 'Collapse sidebar' }).click();
  await page.reload();
  await page.locator('header').getByRole('button', { name: 'Expand sidebar' }).click();
  await page
    .getByRole('navigation', { name: 'Library' })
    .getByRole('button', { name: /^Failed/ })
    .click();
  await expect(page.locator('figure')).toHaveCount(2);
});

test('an owner short of credits goes from the tile to the button that sells this model', async ({
  page,
}) => {
  const card = page.locator('figure').filter({ hasText: 'Armchair with sheet' });
  const create = card.getByRole('link', { name: 'Create 3D model', exact: true });
  await expect(create).toBeVisible();
  await expectActionClickable(create);
  await create.click();
  await expect(page).toHaveURL(/\/library\/[^/]+$/);
  await expect(
    page.getByRole('dialog').getByRole('button', { name: /^Create my 3D model for/ }),
  ).toBeInViewport();
});

for (const close of ['Escape', 'Close', 'backdrop'] as const) {
  test(`${close} closes the render and returns the address to the Library`, async ({ page }) => {
    for (const name of ['Armchair with sheet', 'Armchair', 'Armchair with sheet']) {
      await page.getByRole('link', { name, exact: true }).click();
      await expect(page).toHaveURL(/\/library\/[^/]+$/);
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole('button', { name: 'Close', exact: true })).toBeVisible();
      if (close === 'Escape') await page.keyboard.press('Escape');
      else if (close === 'Close')
        await dialog.getByRole('button', { name: 'Close', exact: true }).click();
      else await page.locator('[data-slot="dialog-overlay"]').click({ position: { x: 5, y: 5 } });
      await expect(dialog).toBeHidden();
      await expect(page).toHaveURL(/\/library$/);
    }
  });
}

test('returning from a full render page preserves the filters and modal close behavior', async ({
  page,
}) => {
  await page.getByRole('link', { name: 'Armchair', exact: true }).click();
  await page.getByRole('link', { name: 'Open as a full page' }).click();
  await expect(page).toHaveURL(/\/r\/[^/]+$/);
  await page.getByRole('link', { name: 'Back to Library' }).click();
  await expect(page).toHaveURL(/\/library$/);
  await page
    .getByRole('navigation', { name: 'Library' })
    .getByRole('button', { name: /^Needs 3D/ })
    .click({ timeout: 30_000 });
  await expect(page.locator('figure')).toHaveCount(3);
  await page.getByRole('link', { name: 'Armchair with sheet', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page).toHaveURL(/\/library$/);
});

test('Library actions and filters work on phones and stay dark under either OS preference', async ({
  page,
}, testInfo) => {
  for (const width of [1888, 500, 375, 736]) {
    await page.setViewportSize({ width, height: 951 });
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      const failed = page.locator('figure').filter({ hasText: 'Failed vase' });
      await expect(failed.getByRole('button', { name: 'Retry', exact: true })).toBeVisible();
      const create = page
        .locator('figure')
        .filter({ hasText: 'Armchair with sheet' })
        .getByRole('link', { name: 'Create 3D model', exact: true });
      await expectActionClickable(create);
      const path = testInfo.outputPath(`library-${width}-${colorScheme}.png`);
      await page.screenshot({ path });
      await testInfo.attach(`library-${width}-${colorScheme}`, { path, contentType: 'image/png' });
    }
    if (width < 768) {
      await page.getByRole('button', { name: 'Library', exact: true }).click();
      await page.getByRole('menuitem', { name: /^Failed/ }).click();
      await expect(page.locator('figure')).toHaveCount(2);
      await page.getByRole('button', { name: 'Library', exact: true }).click();
      await page.getByRole('menuitem', { name: /^All \d/ }).click();
      await expect(page.locator('figure')).toHaveCount(8);
      await page.getByRole('link', { name: 'Failed vase', exact: true }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toBeHidden();
      await expect(page).toHaveURL(/\/library$/);
    }
  }
});

test('Retry uses the failed card photo and shows the replacement render', async ({
  page,
  context,
}) => {
  const data = await (await context.request.get(`${APP_ORIGIN}/api/renders`)).json();
  const failed = data.renders.find((item: { name: string }) => item.name === 'Failed vase');
  await page.route('**/api/renders', async (route) => {
    if (route.request().method() !== 'POST') return route.continue();
    expect(route.request().postDataBuffer()?.length).toBeGreaterThan(0);
    await route.fulfill({ json: { ...failed, id: 'local-retry', status: 'drafting' } });
  });
  await page
    .locator('figure')
    .filter({ hasText: 'Failed vase' })
    .getByRole('button', { name: 'Retry', exact: true })
    .click();
  await expect(page.locator('a[href="/library/local-retry"]')).toBeVisible();
  await expect(page.locator(`figure:has(a[href="/library/${failed.id}"])`)).toHaveCount(0);
});

test('a preview that fails during polling stays in All with Retry', async ({ page, context }) => {
  const data = await (await context.request.get(`${APP_ORIGIN}/api/renders`)).json();
  await page.route('**/api/renders', (route) =>
    route.fulfill({
      json: {
        ...data,
        renders: data.renders.map((item: { name: string }) =>
          item.name === 'Coffee table'
            ? { ...item, status: 'failed', failedStep: 'preview', failureReason: 'repeated_views' }
            : item,
        ),
      },
    }),
  );
  const card = page.locator('figure').filter({ hasText: 'Coffee table' });
  await expect(card.getByRole('button', { name: 'Retry', exact: true })).toBeVisible();
  await expect(page.locator('figure')).toHaveCount(8);
  await expect(
    page.getByRole('navigation', { name: 'Library' }).getByRole('button', { name: /^All 8/ }),
  ).toBeVisible();
});

for (const [label, saved] of [
  ['collapsed', '{"left":0,"main":100}'],
  ['stale right sidebar', '{"left":0,"main":80,"right":20}'],
  ['undersized', '{"left":5,"main":95}'],
  ['malformed', '{broken'],
] as const) {
  test(`saved ${label} drawer layout leaves filters discoverable and clickable`, async ({
    page,
  }, testInfo) => {
    await page.evaluate((value) => {
      localStorage.setItem('react-resizable-panels:er-shell:left:main', value);
      // A server/mobile snapshot must not choose this layout on desktop hydration.
      localStorage.setItem('react-resizable-panels:er-shell:main', '{"main":100}');
      localStorage.setItem(
        'react-resizable-panels:er-shell',
        '{"left,main,right":{"layout":[0,80,20]}}',
      );
    }, saved);
    await page.reload();
    if (label === 'collapsed') {
      const reopen = page.locator('header').getByRole('button', { name: 'Expand sidebar' });
      await expectActionClickable(reopen);
      for (const colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
        await page.screenshot({ path: testInfo.outputPath(`collapsed-1888-${colorScheme}.png`) });
      }
      await reopen.click();
    }
    const drawer = page.getByRole('navigation', { name: 'Library' });
    await expect(async () => {
      const bounds = await page.locator('[data-panel][id="left"]').boundingBox();
      expect(bounds?.width).toBeGreaterThanOrEqual(220);
      if (label !== 'collapsed') expect(bounds?.width).toBeCloseTo(288, 0);
    }).toPass({ timeout: 15_000 });
    await drawer.getByRole('button', { name: /^Failed/ }).click();
    await expect(page.locator('figure')).toHaveCount(2);
    await drawer.getByRole('button', { name: /^All \d/ }).click();
    await page.setViewportSize({ width: 500, height: 951 });
    await page.getByRole('button', { name: 'Library', exact: true }).click();
    await page.getByRole('menuitem', { name: /^Failed/ }).click();
    await expect(page.locator('figure')).toHaveCount(2);
  });
}

for (const close of ['Escape', 'Close'] as const) {
  test(`${close} returns to the Library after full-page Back, nested focus and direct entry`, async ({
    page,
  }) => {
    const dialog = page.getByRole('dialog');
    const closeModal = async () => {
      if (close === 'Escape') await page.keyboard.press('Escape');
      else await dialog.getByRole('button', { name: 'Close', exact: true }).click();
      await expect(dialog).toBeHidden();
      await expect(page).toHaveURL(`${APP_ORIGIN}/library?filter=done`);
    };
    await page.goto(`${APP_ORIGIN}/library?filter=done`);
    await waitForDesktopLibrary(page);
    await page.getByRole('link', { name: 'Armchair', exact: true }).click();
    await expect(dialog).toBeVisible();
    await closeModal();
    await page.getByRole('link', { name: 'Bedside table', exact: true }).click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(page).toHaveURL(`${APP_ORIGIN}/library?filter=done`);
    await page.getByRole('link', { name: 'Armchair', exact: true }).click();
    await expect(page).toHaveURL(/\/library\/[^/?]+\?filter=done$/);
    const modalUrl = page.url();
    await page.getByRole('link', { name: 'Open as a full page' }).click();
    await expect(page).toHaveURL(/\/r\/[^/]+$/);
    await page.goBack();
    await expect(dialog).toBeVisible();
    await closeModal();
    await page.getByRole('link', { name: 'Armchair', exact: true }).click();
    await dialog.getByRole('button', { name: 'Actions for Armchair' }).click();
    await expect(page.getByRole('menuitem', { name: 'Rename' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toBeHidden();
    await closeModal();
    // A hard load redirects to /r; the next Library visit still opens/closes normally.
    await page.goto(modalUrl);
    await expect(page).toHaveURL(/\/r\/[^/]+$/);
    await page.goto(`${APP_ORIGIN}/library?filter=done`);
    await waitForDesktopLibrary(page);
    await page.getByRole('link', { name: 'Armchair', exact: true }).click();
    await expect(dialog).toBeVisible();
    await closeModal();
    await expect(page.locator('figure')).toHaveCount(2);
  });

  test(`${close} closes even when the previous history entry is another modal URL`, async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Armchair with sheet', exact: true }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    // Replay a restored/duplicated modal history entry: back() cannot close this entry.
    await page.evaluate(() => history.pushState(history.state, '', location.href));
    if (close === 'Escape') await page.keyboard.press('Escape');
    else await dialog.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(page).toHaveURL(`${APP_ORIGIN}/library`);
    await expect(dialog).toBeHidden();
  });
}

test('Esc from a sheet editor or a focused viewer control closes only the active layer', async ({
  page,
}) => {
  await page.getByRole('link', { name: 'Armchair with sheet', exact: true }).click();
  const render = page.getByRole('dialog', { name: 'Details', exact: true });
  await render.getByRole('button', { name: 'Fix one view' }).click();
  const editor = page.getByRole('dialog', { name: 'Fix a view', exact: true });
  await editor.locator('div.cursor-crosshair').click({ position: { x: 100, y: 100 } });
  await expect(editor.getByRole('textbox', { name: 'What should change here?' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(editor).toBeHidden();
  await expect(render).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(render).toBeHidden();
  await expect(page).toHaveURL(`${APP_ORIGIN}/library`);

  await page.getByRole('link', { name: 'Armchair', exact: true }).click();
  await render.getByRole('button', { name: 'Stone', exact: true }).first().click();
  const slider = render.getByRole('slider').first();
  await slider.focus();
  await expect(slider).toBeFocused();
  // Repeated dismissals while navigation is pending must never pop a second history entry.
  const historyLength = await page.evaluate(() => history.length);
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');
  await expect(render).toBeHidden();
  await expect(page).toHaveURL(`${APP_ORIGIN}/library`);
  expect(await page.evaluate(() => history.length)).toBe(historyLength);
});
