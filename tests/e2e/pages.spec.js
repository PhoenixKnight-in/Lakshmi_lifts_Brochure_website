import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { routes } from '../../scripts/routes.mjs';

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
    ['/elevators/stretcher', 'Stretcher lifts'],
    ['/services', 'One team from the first drawing'],
    ['/journal/what-an-amc-covers', 'What an annual maintenance contract covers'],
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
    const res = await page.goto(h);
    expect(res.status(), h).toBe(200);
    await expect(page.locator('h1'), h).not.toContainText('This floor isn’t in the building');
  }
});

test.describe('interactions', () => {
  test('designs filter, lightbox and add to quote', async ({ page }) => {
    await page.goto('/designs');
    const items = page.locator('main li[id]');
    const all = await items.count();
    await page.getByRole('button', { name: /^Manual doors/ }).click();
    await expect(page.getByRole('button', { name: /^Manual doors/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(page).toHaveURL(/#manual-doors$/);
    expect(await items.count()).toBeLessThan(all);

    await page.getByRole('button', { name: 'Add to quote: Collapsible gate' }).click();
    await expect(
      page.getByRole('button', { name: 'Added to quote: Collapsible gate' }),
    ).toBeFocused();
    await expect(page.getByRole('link', { name: 'Request a quote with these' })).toHaveAttribute(
      'href',
      '/quote?design=collapsible-gate',
    );

    await page.getByRole('button', { name: 'View larger: Imperforate gate' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading')).toHaveText('Imperforate gate');
    await page.keyboard.press('ArrowRight');
    await expect(dialog.getByRole('heading')).toHaveText('Collapsible gate');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('design links from a product page open the full catalogue at that option', async ({
    page,
  }) => {
    await page.goto('/designs#wood-car');
    await expect(page.getByRole('button', { name: /^All options/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(page.locator('#wood-car')).toBeInViewport();
  });

  test('product gallery opens a keyboard lightbox', async ({ page }) => {
    await page.goto('/elevators/home');
    await page
      .getByRole('button', { name: /^Open larger/ })
      .first()
      .click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('1 / 4');
    await page.keyboard.press('ArrowLeft');
    await expect(dialog).toContainText('4 / 4');
    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toBeHidden();
  });

  test('spec table scrolls inside its own region on phones', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only');
    await page.goto('/elevators/passenger');
    const region = page.getByRole('region', { name: /typical sizes/ });
    const sizes = await region.evaluate((el) => [el.scrollWidth, el.clientWidth]);
    expect(sizes[0]).toBeGreaterThan(sizes[1]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });

  test('journal filter shows one category', async ({ page }) => {
    await page.goto('/journal');
    await page.getByRole('button', { name: 'Maintenance' }).click();
    await expect(
      page.getByRole('main').getByRole('link', { name: /maintenance contract covers/ }),
    ).toBeVisible();
    await expect(page.getByRole('main').getByRole('link', { name: /home lift/ })).toHaveCount(0);
  });

  test('article has a table of contents that links to its sections', async ({ page }) => {
    await page.goto('/journal/mrl-or-hydraulic-home-lift');
    const toc = page.getByRole('navigation', { name: 'In this article' });
    const first = toc.getByRole('link').first();
    const target = (await first.getAttribute('href')).slice(1);
    await expect(page.locator(`h2#${target}`)).toHaveCount(1);
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(JSON.parse(ld)[0]['@type']).toBe('Article');
  });

  test('product quote buttons prefill the quote form', async ({ page }) => {
    await page.goto('/elevators/stretcher');
    await page.getByRole('main').getByRole('link', { name: 'Request a quote' }).first().click();
    await expect(page).toHaveURL(/\/quote\?type=stretcher$/);
    await expect(page.getByRole('radio', { name: 'Stretcher lift' })).toBeChecked();
  });
});
