// Screenshots of routes at several widths for visual review.
// Usage: node scripts/shots.mjs [baseUrl] [route,route] [widths] [outDir]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] || 'http://localhost:5173';
const routes = (process.argv[3] || 'home')
  .split(',')
  .map((r) => (r === 'home' ? '/' : '/' + r.replace(/^\/+/, '')));
const widths = (process.argv[4] || '1440,768,390').split(',').map(Number);
const out = process.argv[5] || 'shots';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const errors = [];
for (const w of widths) {
  const page = await browser.newPage({
    viewport: { width: w, height: w < 600 ? 844 : 900 },
    deviceScaleFactor: 1,
  });
  page.on('console', (m) => m.type() === 'error' && errors.push(`${w} ${m.text()}`));
  page.on('pageerror', (e) => errors.push(`${w} ${e.message}`));
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'networkidle' });
    // Load lazy images: scroll through the page
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((res) => setTimeout(res, 150));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1500);
    const name = (r === '/' ? 'home' : r.replace(/\//g, '_').replace(/^_/, '')) + `-${w}`;
    await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
    await page.screenshot({ path: `${out}/${name}-fold.png` });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    if (overflow > 0) errors.push(`${w} ${r} horizontal overflow ${overflow}px`);
  }
  await page.close();
}
await browser.close();
console.log(errors.length ? errors.join('\n') : 'no console errors, no overflow');
