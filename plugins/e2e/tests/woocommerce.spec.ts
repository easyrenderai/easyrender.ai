import { expect, test } from '@playwright/test';
import {
  API_KEY,
  apiRequests,
  checkModelOpensInPage,
  isImageLoaded,
  resetApi,
  setBalance,
  shot,
} from './helpers';

const THEME = process.env.THEME ?? 'storefront';

test.describe(`WooCommerce plugin on a real shop (${THEME} theme)`, () => {
  test.beforeAll(resetApi);

  test('connect, price, generate the catalogue, show the button and QR', async ({ page }) => {
    // Sign in to the back office.
    await page.goto('/wp-login.php');
    await page.fill('#user_login', 'admin');
    await page.fill('#user_pass', 'admin');
    await page.click('#wp-submit');
    await expect(page.locator('#wpadminbar')).toBeVisible();

    // The plugin page asks to connect first. The key form is there, folded.
    await page.goto('/wp-admin/admin.php?page=easyrender-3d');
    await expect(page.getByRole('heading', { name: '3D & AR' })).toBeVisible();
    const connect = page.getByRole('button', { name: 'Connect with Easy Render' });
    await expect(connect).toBeVisible();
    await expect(page.locator('#easyrender_api_key')).toBeHidden();
    await shot(page, `woocommerce-${THEME}-1-settings`);

    // Cancelling on easyrender comes back with a message and saves no key.
    await connect.click();
    await expect(page.getByRole('heading', { name: 'Is localhost:8080 your shop?' })).toBeVisible();
    await page.getByRole('link', { name: 'Cancel' }).click();
    await expect(page.locator('.notice-warning')).toContainText('The connection was cancelled.');
    await expect(page.locator('#easyrender-run')).toHaveCount(0);

    await connect.click();
    await page.getByRole('link', { name: 'Yes, connect my shop' }).click();
    await expect(page.locator('.notice-success')).toContainText('Your shop is connected.');
    await expect(connect).toHaveCount(0);

    // Connected: the button states the count and the price before anything is charged.
    const generate = page.locator('#easyrender-generate');
    await expect(generate).toHaveText(/Generate 3D for 3 products \(192 credits\)/);
    await expect(page.locator('#easyrender-detail')).toContainText('1 have no https photo');
    await shot(page, `woocommerce-${THEME}-2-price-before-click`);

    // Saving the form again without touching the key must keep the key.
    const saveKey = async (key?: string) => {
      await page.locator('#easyrender-key summary').click();
      if (key !== undefined) await page.fill('#easyrender_api_key', key);
      await page.locator('#easyrender-key-form #submit').click();
    };
    await saveKey();
    await expect(generate).toHaveText(/Generate 3D for 3 products \(192 credits\)/);

    // Emptying the field disconnects the shop, and a pasted key connects it like the button does.
    await saveKey('');
    await expect(connect).toBeVisible();
    await saveKey(API_KEY);
    await expect(generate).toHaveText(/Generate 3D for 3 products \(192 credits\)/);

    // A short balance says how far it goes and where to top it up.
    await setBalance(64);
    await page.reload();
    const balance = page.locator('#easyrender-balance');
    await expect(balance).toContainText('Balance: 64 credits. Your balance covers 1 of 3 models.');
    await expect(balance.getByRole('link', { name: 'Add credits' })).toHaveAttribute(
      'href',
      /\/credits$/,
    );
    await shot(page, `woocommerce-${THEME}-2b-short-balance`);

    // Start with one product: nothing picked cannot be sent, one picked costs one model.
    await page.getByLabel('Choose products').check();
    await expect(generate).toBeDisabled();
    await expect(generate).toHaveText('Choose at least one product');
    await page.locator('#easyrender-search').fill('oak');
    await expect(page.locator('#easyrender-list label')).toHaveCount(1);
    await page.getByLabel('Oak chair').check();
    await expect(generate).toHaveText('Generate 3D for 1 product (64 credits)');
    await expect(balance.getByRole('link')).toHaveCount(0);
    await shot(page, `woocommerce-${THEME}-2c-one-product`);
    await generate.click();
    await expect(page.locator('#easyrender-status')).toContainText(/1 ready/, { timeout: 90_000 });

    // The rest from the Products list: one by its row link, two by the bulk action.
    await setBalance(1_000_000);
    await page.goto('/wp-admin/edit.php?post_type=product');
    const row = (name: string) => page.locator('#the-list tr', { hasText: name });
    await expect(row('Oak chair').locator('.easyrender_3d a')).toHaveAttribute('href', /\/ar\/r_/);
    await expect(row('Oak chair').locator('.row-actions .easyrender_3d')).toHaveCount(0);
    await expect(row('Walnut table').locator('.row-actions .easyrender_3d a')).toHaveAttribute(
      'href',
      /page=easyrender-3d&products=\d+$/,
    );
    await row('Walnut table').locator('input[type="checkbox"]').check();
    await row('Linen sofa').locator('input[type="checkbox"]').check();
    await page.selectOption('#bulk-action-selector-top', { label: 'Generate 3D' });
    await page.click('#doaction');
    await expect(page.getByLabel('Walnut table')).toBeChecked();
    await expect(generate).toHaveText('Generate 3D for 2 products (128 credits)');
    await shot(page, `woocommerce-${THEME}-2d-picked-in-products-list`);
    await generate.click();
    await expect(page.locator('#easyrender-status')).toContainText(/3 ready/, { timeout: 90_000 });
    await shot(page, `woocommerce-${THEME}-3-after-generate`);

    // What the API received.
    const posts = (await apiRequests()).filter((request) => request.method === 'POST');
    for (const post of posts) {
      expect(post.platform).toBe('woocommerce');
      expect(post.store).toBe('localhost');
    }
    const sent = posts.map(
      (post) => post.items as Array<{ externalId: string; title: string; imageUrl: string }>,
    );
    expect(sent.map((run) => run.map((item) => item.title).sort())).toEqual([
      ['Oak chair'],
      ['Linen sofa', 'Walnut table'],
    ]);
    expect(posts.map((post) => post.maxCredits)).toEqual([64, 128]);
    const items = sent.flat();
    for (const item of items)
      expect(item.imageUrl).toMatch(/^https:\/\/localhost:8080\/wp-content\/uploads\/.+chair/);

    // The Products list shows each state.
    await page.goto('/wp-admin/edit.php?post_type=product');
    await expect(row('Oak chair').locator('td.easyrender_3d')).toHaveText('3D ready');
    await expect(row('Bare shelf').locator('td.easyrender_3d')).toHaveText('–');
    // The table has fixed columns: without a width of its own the column collapsed to nothing.
    const column = await row('Oak chair').locator('td.easyrender_3d').boundingBox();
    expect(column?.width).toBeGreaterThan(40);
    await shot(page, `woocommerce-${THEME}-4-products-list`);
  });

  test('the product page shows "View in your room" and a working QR code', async ({ page }) => {
    await page.goto('/?product=oak-chair');
    // One block, not one per placement.
    await expect(page.locator('.easyrender-ar')).toHaveCount(1);
    const button = page.locator('.easyrender-ar__room');
    await expect(button).toBeVisible();
    await expect(button).toHaveText('View in your room');
    await expect(button).toHaveAttribute('href', /^http:\/\/api\.test:4010\/ar\/r_[0-9a-f]+$/);

    const qr = page.locator('.easyrender-ar__qr img');
    await expect(qr).toBeVisible();
    await expect(qr).toHaveAttribute(
      'src',
      /^http:\/\/api\.test:4010\/api\/renders\/r_[0-9a-f]+\/qr$/,
    );
    await expect.poll(() => isImageLoaded(page, '.easyrender-ar__qr img')).toBe(true);

    await page.locator('.easyrender-ar').scrollIntoViewIfNeeded();
    await shot(page, `woocommerce-${THEME}-5-product-page`);
    await page
      .locator('.easyrender-ar')
      .screenshot({ path: `screenshots/woocommerce-${THEME}-6-button-and-qr.png` });

    await checkModelOpensInPage(page, `woocommerce-${THEME}-7-model-in-page`);

    // The button opens the AR page.
    const href = (await button.getAttribute('href')) as string;
    const popup = page.waitForEvent('popup');
    await button.click();
    const ar = await popup;
    await expect(ar).toHaveURL(href);
    await expect(ar.locator('h1')).toHaveText('View in your room');
  });

  test('a product without a photo has no AR block', async ({ page }) => {
    await page.goto('/?product=bare-shelf');
    await expect(page.locator('h1')).toContainText('Bare shelf');
    await expect(page.locator('.easyrender-ar')).toHaveCount(0);
  });

  test('the shortcode shows the block anywhere', async ({ page }) => {
    // Added by setup-woocommerce.sh: a page that holds [easyrender_ar id=...].
    await page.goto('/?pagename=ar-shortcode');
    await expect(page.locator('.easyrender-ar__room')).toBeVisible();
  });
});
