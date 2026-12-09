import { test, expect } from '@playwright/test';

/* Automated browsers skip the splash unless a test opts in, which keeps every other spec fast. */
const allowSplash = (page) =>
  page.addInitScript(() => sessionStorage.setItem('ll-intro-allow', '1'));

test.describe('splash before the home page', () => {
  test('plays for about eight seconds once, then removes itself', async ({ page }) => {
    await allowSplash(page);
    await page.addInitScript(() =>
      window.addEventListener('ll:intro-end', () => {
        window.__introEnd = performance.now();
      }),
    );
    await page.goto('/');
    const splash = page.locator('#intro');
    await expect(splash).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-intro', 'on');
    await expect(splash).toHaveCount(0, { timeout: 12000 });
    await expect(page.locator('html')).toHaveAttribute('data-intro', 'done');
    // The user asked for at least 7 to 8 seconds; the doors finish parting at 8s
    expect(await page.evaluate(() => window.__introEnd)).toBeGreaterThan(7500);
    await expect(page.locator('h1')).toBeVisible();

    await page.reload();
    await expect(page.locator('#intro')).toHaveCount(0);
  });

  test('skips by button', async ({ page }) => {
    await allowSplash(page);
    await page.goto('/');
    await page.getByRole('button', { name: 'Skip intro' }).click();
    await expect(page.locator('#intro')).toHaveCount(0, { timeout: 1000 });
  });

  test('skips with Escape', async ({ page }) => {
    await allowSplash(page);
    await page.goto('/');
    await expect(page.locator('#intro')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#intro')).toHaveCount(0, { timeout: 1000 });
  });

  test('never shows on other routes', async ({ page }) => {
    await allowSplash(page);
    await page.goto('/services');
    await expect(page.locator('#intro')).toHaveCount(0);
  });

  test('never shows under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await allowSplash(page);
    await page.goto('/');
    await expect(page.locator('#intro')).toHaveCount(0);
  });
});

test('the old credits page is gone', async ({ page }) => {
  await page.goto('/credits');
  await expect(page.locator('h1')).toContainText(/not found|floor/i);
  await expect(page.locator('a[href="/credits"]')).toHaveCount(0);
});
