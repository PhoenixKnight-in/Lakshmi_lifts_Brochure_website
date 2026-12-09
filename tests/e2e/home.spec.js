import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { heroSlides, heroTiles } from '../../src/data/hero-slides.js';
import { settleEntrances } from './helpers.js';

test.describe('home page', () => {
  test('renders hero, metadata and one h1', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Lakshmi Lifts/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Coimbatore');
    await expect(page.locator('meta[name="description"]').first()).toHaveAttribute(
      'content',
      /lifts/i,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  });

  test('has no serious accessibility violations', async ({ page }) => {
    await page.goto('/');
    await settleEntrances(page);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact));
    expect(
      serious,
      JSON.stringify(
        serious.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        null,
        1,
      ),
    ).toEqual([]);
  });

  test('every internal link on the page resolves to a real route', async ({ page }) => {
    await page.goto('/');
    const hrefs = await page.$$eval('a[href^="/"]', (as) => [
      ...new Set(as.map((a) => a.getAttribute('href').split('#')[0])),
    ]);
    expect(hrefs.length).toBeGreaterThan(10);
    for (const href of hrefs) {
      await page.goto(href);
      await expect(page.locator('h1'), href).not.toContainText('This floor isn’t in the building');
    }
    await page.goto('/');
    // No dead "#" links anywhere
    await expect(page.locator('a[href="#"]')).toHaveCount(0);
  });

  test('our six products sit directly below the hero', async ({ page }) => {
    await page.goto('/');
    const products = page.locator('#products');
    await expect(products.getByRole('heading', { name: 'Our products' })).toBeVisible();
    await expect(products.locator('li a[href^="/elevators/"]')).toHaveCount(6);
    const next = await page.evaluate(
      () => document.querySelector('[aria-roledescription="carousel"]').nextElementSibling?.id,
    );
    expect(next).toBe('products');
  });

  test('vision and mission come just before the closing contact band', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Our vision', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Our mission', exact: true })).toBeVisible();
    // The last section in main is the quote band; vision and mission sit right before it
    const ids = await page.$$eval('main > section', (s) => s.map((el) => el.id));
    expect(ids.at(-2)).toBe('vision-mission');
  });

  test('contact links use tel, wa.me and mailto', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('a[href^="tel:+91"]').first()).toBeAttached();
    await expect(page.locator('a[href^="https://wa.me/"]').first()).toBeAttached();
    await expect(page.locator('a[href^="mailto:"]').first()).toBeAttached();
  });
});

test.describe('hero slider', () => {
  const dot = (page, n) => page.getByRole('button', { name: new RegExp(`^Show slide ${n}:`) });

  test('arrows and dots change the slide; only the current slide is exposed', async ({ page }) => {
    await page.goto('/');
    const carousel = page.locator('[aria-roledescription="carousel"]');
    await expect(carousel.locator('[aria-roledescription="slide"]')).toHaveCount(4);
    await expect(dot(page, 1)).toHaveAttribute('aria-current', 'true');
    await page.getByRole('button', { name: 'Pause the slides' }).click();
    await page.getByRole('button', { name: 'Next slide' }).click();
    await expect(dot(page, 2)).toHaveAttribute('aria-current', 'true');
    await expect(carousel.getByRole('group', { name: '2 of 4' })).not.toHaveAttribute(
      'aria-hidden',
      'true',
    );
    await expect(
      carousel.getByRole('group', { name: '1 of 4', includeHidden: true }),
    ).toHaveAttribute('aria-hidden', 'true');
    await page.getByRole('button', { name: 'Previous slide' }).click();
    await page.getByRole('button', { name: 'Previous slide' }).click();
    await expect(dot(page, 4)).toHaveAttribute('aria-current', 'true');
    await dot(page, 3).click();
    await expect(dot(page, 3)).toHaveAttribute('aria-current', 'true');
    // Every slide offers "Contact us"
    await expect(
      carousel.getByRole('group', { name: '3 of 4' }).getByRole('link', { name: 'Contact us' }),
    ).toHaveAttribute('href', '/contact');
  });

  test('moves on its own by default, even with the pointer over it', async ({ page }) => {
    await page.goto('/');
    await page.locator('h1').hover();
    await expect(dot(page, 2)).toHaveAttribute('aria-current', 'true', { timeout: 8000 });
  });

  test('keeps moving after navigating back to the home page', async ({ page }) => {
    await page.goto('/about');
    await page.getByRole('link', { name: 'Lakshmi Lifts' }).first().click();
    await expect(page).toHaveURL(/localhost:\d+\/$/);
    await expect(dot(page, 2)).toHaveAttribute('aria-current', 'true', { timeout: 8000 });
  });

  test('shows no figures line in the hero', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.locator('[aria-roledescription="carousel"]').getByText('happy customers'),
    ).toHaveCount(0);
  });

  test('the pause button stops the slides advancing', async ({ page }) => {
    await page.goto('/');
    const pause = page.getByRole('button', { name: 'Pause the slides' });
    await pause.click();
    await expect(page.getByRole('button', { name: 'Play the slides' })).toBeVisible();
    await page.mouse.move(0, 0);
    await page.waitForTimeout(7000);
    await expect(dot(page, 1)).toHaveAttribute('aria-current', 'true');
  });

  test('does not autoplay under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Play the slides' })).toBeVisible();
    await page.waitForTimeout(7000);
    await expect(dot(page, 1)).toHaveAttribute('aria-current', 'true');
  });
});

test.describe('services', () => {
  test('repair chapter has a keyboard before/after slider', async ({ page }) => {
    await page.goto('/services#repair');
    const range = page.locator('#repair').getByLabel(/Compare before and after/);
    await range.focus();
    await page.keyboard.press('End');
    await expect(range).toHaveValue('100');
    await page.keyboard.press('Home');
    await expect(range).toHaveValue('0');
    await expect(
      page.locator('#repair').getByRole('link', { name: 'Plan a repair or upgrade' }),
    ).toHaveAttribute('href', '/quote?type=modernization');
  });
});

test.describe('navigation chrome', () => {
  test('products menu opens, closes with Escape and navigates', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop menu');
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Products' });
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await expect(btn).toBeFocused();
    await btn.click();
    await page
      .locator('#elevators-menu')
      .getByRole('link', { name: /Goods lifts/ })
      .click();
    await expect(page).toHaveURL(/\/elevators\/goods$/);
    await expect(page.locator('h1')).toHaveText('Goods lifts');
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('mobile menu opens as a dialog and navigates', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile menu');
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    const dialog = page.getByRole('dialog', { name: 'Site menu' });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('link', { name: /Certificates/ }).click();
    await expect(page).toHaveURL(/\/certificates$/);
    await expect(dialog).toBeHidden();
  });

  test('floor indicator follows the route', async ({ page }) => {
    await page.goto('/services');
    await expect(page.getByRole('status')).toContainText('Floor 3, Services');
  });

  test('unknown routes show the service floor page', async ({ page }) => {
    await page.goto('/no-such-floor');
    await expect(page.locator('h1')).toContainText('This floor isn’t in the building');
  });
});

test.describe('pour headings', () => {
  test('letters pour in with scroll and settle as plain text', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Escape');
    const head = page.locator('#intro-title');
    await expect(head).toHaveAccessibleName('We are Lakshmi Lifts');
    const pour = head.locator('[data-pour]');
    await expect(pour).toHaveCount(1);
    const vh = page.viewportSize().height;
    const top = await head.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    // Heading just entering from below: the last letters are still unpoured.
    await page.evaluate((y) => window.scrollTo(0, y), top - vh * 0.9);
    await expect
      .poll(() =>
        pour
          .locator('[data-pour-letter]')
          .last()
          .evaluate((l) => l.style.opacity),
      )
      .toBe('0');
    // Heading in the upper half: every letter is at rest, no inline style left.
    await page.evaluate((y) => window.scrollTo(0, y), top - vh * 0.3);
    await expect
      .poll(() =>
        pour.evaluate((el) =>
          [...el.querySelectorAll('[data-pour-letter]')].every(
            (l) => l.style.opacity === '' && l.style.transform === '',
          ),
        ),
      )
      .toBe(true);
  });

  test('reduced motion keeps plain headings', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('#products-title')).toHaveText('Our products');
    await expect(page.locator('[data-pour]')).toHaveCount(0);
    await ctx.close();
  });

  test('prerendered HTML carries no split letters', async ({ request }) => {
    const html = await (await request.get('/')).text();
    expect(html).not.toContain('data-pour');
    expect(html).toContain('Our products');
  });
});

test.describe('stacked services and shaft rail', () => {
  test('service chapters stack on desktop and a focused link is never covered', async ({
    page,
  }, info) => {
    test.skip(info.project.name !== 'desktop', 'stacking is desktop-only');
    await page.goto('/');
    await page.keyboard.press('Escape');
    const items = page.locator('#services ol > li');
    await expect(items.first()).toHaveCSS('position', 'sticky');
    for (let i = 0; i < 4; i++) {
      const link = items.nth(i).getByRole('link');
      await link.focus();
      const clear = await link.evaluate((a) => {
        const r = a.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return Boolean(hit && (hit === a || a.contains(hit)));
      });
      expect(clear, `chapter ${i + 1} link visible when focused`).toBe(true);
    }
  });

  test('the shaft rail tracks scroll on wide screens and stays out of the way', async ({
    page,
  }, info) => {
    await page.goto('/');
    await page.keyboard.press('Escape');
    const rail = page.locator('[class*="rail"][aria-hidden="true"]');
    if (info.project.name !== 'desktop') {
      await expect(rail).toBeHidden();
      return;
    }
    await expect(rail).toBeVisible();
    await expect(rail.locator('[data-tick]')).toHaveCount(7);
    const car = rail.locator('[class*="car"]');
    const before = await car.boundingBox();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect.poll(async () => (await car.boundingBox()).y).toBeGreaterThan(before.y + 100);
    await expect(rail.locator('[data-reached]')).toHaveCount(7);
  });
});

/* User requests 2026-12-09: the short quotes rise in, credited photos, one photo per slide */
test.describe('testimonials rise in', () => {
  const quotes = (page) => page.locator('#testimonials ul[role="list"]').first();

  test('the short quotes rise into place once, when they scroll into view', async ({ page }) => {
    await page.goto('/');
    const list = quotes(page);
    const items = list.locator(':scope > li');
    await expect(list).toHaveAttribute('data-rise', 'armed');
    await expect.poll(() => items.last().evaluate((li) => getComputedStyle(li).opacity)).toBe('0');
    await list.scrollIntoViewIfNeeded();
    await expect(list).toHaveAttribute('data-rise', 'in');
    // Every quote and its rule come to rest
    await expect
      .poll(() =>
        items.evaluateAll((lis) =>
          lis.every((li) => {
            const s = getComputedStyle(li);
            const rule = getComputedStyle(li, '::after');
            return s.opacity === '1' && s.transform === 'none' && rule.transform === 'none';
          }),
        ),
      )
      .toBe(true);
    // Once only: scrolling away and back leaves them in place
    await page.evaluate(() => window.scrollTo(0, 0));
    await list.scrollIntoViewIfNeeded();
    await expect(list).toHaveAttribute('data-rise', 'in');
  });

  test('reduced motion shows the quotes in place', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/');
    const items = quotes(page).locator(':scope > li');
    await expect(items).toHaveCount(3);
    await expect(quotes(page)).not.toHaveAttribute('data-rise');
    expect(await items.last().evaluate((li) => getComputedStyle(li).opacity)).toBe('1');
    await ctx.close();
  });

  test('prerendered HTML ships the quotes in place', async ({ request }) => {
    const html = await (await request.get('/')).text();
    expect(html).not.toContain('data-rise');
  });
});

test.describe('home photographs', () => {
  test('each credited photo shows the credit its licence asks for', async ({ page }) => {
    await page.goto('/');
    for (const slot of ['installation', 'car-top']) {
      const credit = page.locator(`figure:has(picture[data-slot="${slot}"]) figcaption`);
      await expect(credit).toHaveText(/^Photo: .+ by .+, CC BY/);
      await expect(
        credit.locator('a[href^="https://commons.wikimedia.org/wiki/File:"]'),
      ).toHaveCount(1);
      await expect(
        credit.locator('a[rel~="license"][href^="https://creativecommons.org/licenses/"]'),
      ).toHaveCount(1);
    }
  });

  test('each slide shows a single photograph', async ({ page }) => {
    await page.goto('/');
    const carousel = page.locator('section[aria-roledescription="carousel"]');
    for (const s of heroSlides) {
      expect(s.photos, s.id).toBeUndefined();
      await expect(carousel.locator(`picture[data-slot="${s.photo}"]`)).toHaveCount(1);
    }
    // The slides' photos plus the front and back of each finish tile, nothing more
    await expect(carousel.locator('picture')).toHaveCount(heroSlides.length + heroTiles.length * 2);
  });
});
