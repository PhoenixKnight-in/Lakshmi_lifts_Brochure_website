import { test, expect } from '@playwright/test';

/* The home landing (user requests 2026-12-09): slide timing and the finish tiles that flip. */

const card = (page, slot) => page.locator(`picture[data-slot="${slot}"]`).locator('xpath=..'); // the turning card
const turned = (locator) =>
  locator.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m11 < -0.99);

test('slides advance every 4.5 seconds', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  const shown = page.locator('[aria-roledescription="slide"]:not([aria-hidden])');
  await expect(shown).toHaveAttribute('aria-label', '1 of 4');
  // Still on slide 1 after 3s (it used to be 6s per slide), on slide 2 by 4.6s
  await page.clock.runFor(3000);
  await expect(shown).toHaveAttribute('aria-label', '1 of 4');
  await page.clock.runFor(1600);
  await expect(shown).toHaveAttribute('aria-label', '2 of 4');
});

test('a finish tile turns over on hover and back when the pointer leaves', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'hover only: touch screens see the front');
  await page.goto('/');
  const front = card(page, 'ceiling-medallion');
  await expect(page.locator('picture[data-slot="ceiling-sunburst"]')).toBeAttached();
  expect(await turned(front)).toBe(false);
  await front.hover();
  await expect.poll(() => turned(front)).toBe(true);
  await page.mouse.move(10, 10);
  await expect.poll(() => turned(front)).toBe(false);
});

test('touch screens never show or load the backs of the tiles', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'touch only');
  await page.goto('/');
  const back = page.locator('picture[data-slot="floor-marble"]');
  await expect(back).toBeHidden();
  expect(await back.locator('img').evaluate((img) => img.naturalWidth)).toBe(0);
});
