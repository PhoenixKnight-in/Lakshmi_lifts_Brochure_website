import { expect } from '@playwright/test';

/**
 * Bring scroll-triggered entrances to rest before an audit. axe scrolls elements into view while
 * it measures colour contrast; on `/` that starts the testimonials rise-in (useRiseIn), and axe
 * would then read the quotes half faded in. Letting them finish first means axe sees the page
 * the way a reader does once it has settled.
 */
export async function settleEntrances(page) {
  const armed = page.locator('[data-rise="armed"]');
  for (let n = await armed.count(); n > 0; n = await armed.count()) {
    await armed.first().scrollIntoViewIfNeeded();
    await expect(armed).toHaveCount(n - 1);
  }
  await page.waitForFunction(() =>
    [...document.querySelectorAll('[data-rise]')].every(
      (el) => el.getAnimations({ subtree: true }).length === 0,
    ),
  );
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
}
