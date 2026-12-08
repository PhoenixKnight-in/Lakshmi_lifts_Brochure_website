// Viewport screenshot at a scroll offset: node scripts/view-shot.mjs url out [scrollY] [width] [height]
import { chromium } from '@playwright/test';
const [url, out, y = '0', w = '1440', h = '900'] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto(url, { waitUntil: 'networkidle' });
await p.evaluate((y) => window.scrollTo(0, y), +y);
await p.waitForTimeout(1500);
await p.screenshot({ path: out });
await b.close();
