import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { routes } from '../../scripts/routes.mjs';
import { settleEntrances } from './helpers.js';

test.describe('every route', () => {
  for (const route of routes) {
    test(`${route} renders, has one h1 and no serious axe issues`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      const res = await page.goto(route);
      expect(res.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/Lakshmi Lifts/);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('meta[name="description"]')).toHaveCount(1);
      await settleEntrances(page);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact));
      expect(serious.map((v) => [v.id, v.nodes.map((n) => n.target).slice(0, 3)])).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
});

test('prerendered HTML carries the page content and metadata without JavaScript', async ({
  browser,
}) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  for (const [route, h1] of [
    ['/elevators/hospital', 'Hospital lifts'],
    ['/services', 'One team from the first drawing'],
    ['/certificates', 'Our licences and certificates'],
  ]) {
    await page.goto(route);
    await expect(page.locator('h1')).toContainText(h1);
    await expect(page).toHaveTitle(/\| Lakshmi Lifts, Coimbatore/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new RegExp(`${route}$`),
    );
  }
  await ctx.close();
});

test('no internal link anywhere leads to a missing page', async ({ page }) => {
  test.setTimeout(120_000);
  const seen = new Set();
  const hrefs = new Set();
  for (const route of routes) {
    await page.goto(route);
    for (const h of await page.$$eval('a[href^="/"]', (as) =>
      as.map((a) => a.getAttribute('href')),
    ))
      hrefs.add(h.split('#')[0].split('?')[0] || '/');
    expect(await page.locator('a[href="#"], a:not([href])').count(), route).toBe(0);
  }
  for (const h of hrefs) {
    if (seen.has(h)) continue;
    seen.add(h);
    // Files (the brochure PDF) download instead of rendering: fetch them instead of visiting
    if (/\.\w+$/.test(h)) {
      expect((await page.request.get(h)).status(), h).toBe(200);
      continue;
    }
    const res = await page.goto(h);
    expect(res.status(), h).toBe(200);
    await expect(page.locator('h1'), h).not.toContainText('This floor isn’t in the building');
  }
});

test.describe('removed pages', () => {
  for (const [from, to] of [
    ['/designs', /\/elevators$/],
    ['/modernization', /\/services#repair$/],
    ['/journal', /localhost:\d+\/$/],
    ['/journal/what-an-amc-covers', /localhost:\d+\/$/],
    ['/elevators/stretcher', /\/elevators\/hospital$/],
  ]) {
    test(`${from} redirects to its replacement`, async ({ page }) => {
      await page.goto(from);
      await expect(page).toHaveURL(to);
      await expect(page.locator('h1')).not.toContainText('This floor isn’t in the building');
    });
  }
});

test.describe('product page', () => {
  test('gallery thumbnails, arrows and a keyboard lightbox', async ({ page }) => {
    await page.goto('/elevators/home');
    const count = page
      .getByRole('main')
      .getByText(/^\d \/ 4$/)
      .first();
    await expect(count).toHaveText('1 / 4');
    await page.getByRole('button', { name: 'Show photograph 3 of 4' }).click();
    await expect(page.getByRole('button', { name: 'Show photograph 3 of 4' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    await page.getByRole('button', { name: 'Next photograph' }).click();
    await expect(count).toHaveText('4 / 4');

    await page.getByRole('button', { name: /^Open larger/ }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('4 / 4');
    await page.keyboard.press('ArrowRight');
    await expect(dialog).toContainText('1 / 4');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(count).toHaveText('1 / 4');
  });

  test('shows a specification table and no price rows', async ({ page }) => {
    await page.goto('/elevators/hydraulic');
    const table = page.getByRole('table', { name: 'Specification' });
    await expect(table).toContainText('Drive type');
    await expect(table).toContainText('Safety devices');
    await expect(table).not.toContainText(/price|MOQ|FOB/i);
  });

  test('"Send an inquiry" prefills the quote form', async ({ page }) => {
    await page.goto('/elevators/hospital');
    await page.getByRole('main').getByRole('link', { name: 'Send an inquiry' }).click();
    await expect(page).toHaveURL(/\/quote\?type=hospital$/);
    await expect(page.getByRole('radio', { name: 'Hospital lift' })).toBeChecked();
  });

  test('call back request validates, then hands off without a form key', async ({ page }) => {
    await page.goto('/elevators/goods');
    await page.getByRole('button', { name: 'Request a call back' }).click();
    const dialog = page.getByRole('dialog', { name: 'Request a call back' });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Request the call' }).click();
    await expect(dialog.getByRole('alert')).toBeFocused();
    await expect(dialog.getByLabel('Name')).toHaveAttribute('aria-invalid', 'true');

    await dialog.getByLabel('Name').fill('Site Engineer');
    await dialog.getByLabel('Phone').fill('98765 43210');
    await dialog.getByLabel(/Call me about this request/).check();
    await dialog.getByRole('button', { name: 'Request the call' }).click();
    await expect(dialog.getByRole('heading', { name: /WhatsApp or by email/ })).toBeVisible();
    await expect(dialog.getByRole('link', { name: 'Send on WhatsApp' })).toHaveAttribute(
      'href',
      /wa\.me\/.*Site%20Engineer/,
    );
    await expect(dialog.getByText('Request sent')).toHaveCount(0);
  });

  test('call back request sends through Web3Forms', async ({ page }) => {
    let payload;
    await page.route('https://api.web3forms.com/submit', async (route) => {
      payload = route.request().postDataJSON();
      await route.fulfill({ json: { success: true, message: 'Email sent' } });
    });
    await page.goto(`${process.env.E2E_SEND_URL ?? 'http://localhost:4174'}/elevators/passenger`);
    await page.getByRole('button', { name: 'Request a call back' }).click();
    const dialog = page.getByRole('dialog', { name: 'Request a call back' });
    await dialog.getByLabel('Name').fill('Site Engineer');
    await dialog.getByLabel('Phone').fill('98765 43210');
    await dialog.getByLabel(/Call me about this request/).check();
    await dialog.getByRole('button', { name: 'Request the call' }).click();
    await expect(dialog.getByRole('heading', { name: 'Request sent' })).toBeVisible();
    expect(payload.subject).toMatch(/Call back request/);
  });

  test('spec table scrolls inside its own region on phones', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/elevators/passenger');
    const region = page.getByRole('region', { name: /typical sizes/ });
    const sizes = await region.evaluate((el) => [el.scrollWidth, el.clientWidth]);
    expect(sizes[0]).toBeGreaterThan(sizes[1]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
});

test.describe('certificates and brochure', () => {
  test('certificates are view only: no download or file link', async ({ page }) => {
    await page.goto('/certificates');
    await expect(page.getByRole('main').getByRole('heading', { level: 3 })).toHaveCount(3);
    await expect(page.locator('main a[download]')).toHaveCount(0);
    await expect(page.locator('main a[href$=".pdf"], main a[href$=".jpg"]')).toHaveCount(0);
    await expect(page.locator('main img[draggable="true"]')).toHaveCount(0);
  });

  test('brochure downloads the real PDF', async ({ page }) => {
    await page.goto('/brochure');
    const download = page.getByRole('link', { name: 'Download the brochure' });
    await expect(page.locator('#brochure-facts')).toHaveText('PDF, 8 pages, 740 KB');
    await expect(download).toHaveAttribute('download', 'Lakshmi Lifts brochure.pdf');
    const href = await download.getAttribute('href');
    const res = await page.request.get(href);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toMatch(/application\/pdf/);
    expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
    await expect(page.getByRole('link', { name: 'Open it in your browser' })).toHaveAttribute(
      'href',
      href,
    );
    await expect(
      page.getByRole('img', { name: /Cover of the Lakshmi Lifts brochure/ }),
    ).toBeVisible();

    // A real click starts a file download with the friendly name
    const [file] = await Promise.all([page.waitForEvent('download'), download.click()]);
    expect(file.suggestedFilename()).toBe('Lakshmi Lifts brochure.pdf');
  });
});

test.describe('floating actions', () => {
  test('WhatsApp, call and Instagram, hidden where the page already has them', async ({ page }) => {
    await page.goto('/services');
    const bar = page.getByRole('complementary', { name: 'Quick contact' });
    await expect(bar.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      /^https:\/\/wa\.me\/91\d{10}/,
    );
    await expect(bar.getByRole('link', { name: 'Call' })).toHaveAttribute(
      'href',
      'tel:+917339147773',
    );
    await expect(bar.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      /instagram\.com/,
    );
    await page.goto('/contact');
    await expect(page.getByRole('complementary', { name: 'Quick contact' })).toHaveCount(0);
  });
});
