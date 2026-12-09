// Responsive audit: walks routes at many viewports and reports layout problems.
// Usage: node scripts/responsive-audit.mjs [baseUrl] [route,route,...]
// Checks: horizontal overflow (and the elements causing it), tap targets under 44px,
// text under 12px, fixed elements covering more than a fifth of the screen.
import { chromium } from '@playwright/test';

const base = process.argv[2] || 'http://localhost:4173';
const routes = (process.argv[3] || 'home')
  .split(',')
  .map((r) => (r === 'home' ? '/' : '/' + r.replace(/^\/+/, '')));
const viewports = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [844, 390], // phone landscape
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
];

const browser = await chromium.launch();
let problems = 0;
for (const [w, h] of viewports) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: w < 1024 });
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: 'networkidle' });
    const report = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const out = { overflow: 0, wide: [], small: [], tiny: [], cover: [] };
      out.overflow = document.documentElement.scrollWidth - vw;
      const visible = (el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return (
          s.visibility !== 'hidden' &&
          s.display !== 'none' &&
          r.width > 0 &&
          r.height > 0 &&
          !el.closest('dialog:not([open]),[hidden],[aria-hidden="true"]')
        );
      };
      const name = (el) =>
        `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}"`;
      for (const el of document.querySelectorAll('body *')) {
        if (!visible(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.right > vw + 1 && !el.closest('[data-allow-overflow]')) {
          // report only the outermost offender
          const parent = el.parentElement?.getBoundingClientRect();
          if (!parent || parent.right <= vw + 1)
            out.wide.push(`${name(el)} right=${Math.round(r.right)}`);
        }
      }
      for (const el of document.querySelectorAll(
        'a, button, input, select, textarea, [role="button"]',
      )) {
        if (!visible(el)) continue;
        // Links inside running text are exempt (WCAG 2.5.8 inline exception), photo credits included
        if (
          el.tagName === 'A' &&
          el.closest('p, li p, dd, label, figcaption') &&
          getComputedStyle(el).display === 'inline'
        )
          continue;
        // A radio or checkbox counts its label as the target (clicking the label toggles it)
        if (el.type === 'radio' || el.type === 'checkbox') {
          const lab =
            el.closest('label') || (el.id && document.querySelector(`label[for="${el.id}"]`));
          const lr = lab?.getBoundingClientRect();
          if (lr && lr.height >= 44 && lr.width >= 44) continue;
          const r0 = el.getBoundingClientRect();
          // WCAG 2.5.8 minimum (24px) when a text label sits beside it
          if (lab && r0.width >= 24 && r0.height >= 24) continue;
        }
        const r = el.getBoundingClientRect();
        if (el.type === 'range' || el.type === 'hidden') continue;
        if (r.height < 44 || r.width < 44)
          out.small.push(`${name(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const seen = new Set();
      while (walker.nextNode()) {
        const el = walker.currentNode.parentElement;
        if (!el || seen.has(el) || !walker.currentNode.textContent.trim() || !visible(el)) continue;
        seen.add(el);
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs < 12) out.tiny.push(`${name(el)} ${fs}px`);
      }
      for (const el of document.querySelectorAll('body *')) {
        const s = getComputedStyle(el);
        if ((s.position === 'fixed' || s.position === 'sticky') && visible(el)) {
          const r = el.getBoundingClientRect();
          // Sticky elements inside a column scroll with the layout and cover nothing
          if (s.position === 'sticky' && r.width < vw * 0.8) continue;
          const share = (r.width * r.height) / (vw * window.innerHeight);
          if (share > 0.2) out.cover.push(`${name(el)} ${Math.round(share * 100)}%`);
        }
      }
      return out;
    });
    const issues = [];
    if (report.overflow > 0)
      issues.push(`overflow ${report.overflow}px: ${report.wide.slice(0, 5).join('; ')}`);
    if (report.small.length)
      issues.push(
        `targets <44: ${[...new Set(report.small)].slice(0, 8).join('; ')}${report.small.length > 8 ? ` (+${report.small.length - 8})` : ''}`,
      );
    if (report.tiny.length) issues.push(`text <12px: ${report.tiny.slice(0, 5).join('; ')}`);
    if (report.cover.length) issues.push(`fixed cover: ${report.cover.join('; ')}`);
    if (issues.length) {
      problems += issues.length;
      console.log(`\n${w}x${h} ${route}\n  - ${issues.join('\n  - ')}`);
    }
  }
  await page.close();
}
await browser.close();
console.log(problems ? `\n${problems} issue group(s)` : 'Responsive audit: no issues');
process.exit(problems ? 1 : 0);
