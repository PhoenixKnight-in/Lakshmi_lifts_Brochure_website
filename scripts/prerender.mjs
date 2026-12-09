/*
  Post-build prerender: renders every route in a real browser and writes static HTML, so crawlers
  and first paint get the page content, title and metadata without running JavaScript.
  Also writes 404.html (the not-found page, served by static hosts for unknown URLs),
  sitemap.xml and robots.txt.

  Run after `vite build`: node scripts/prerender.mjs
*/
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { routes, lastmod } from './routes.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const siteUrl = (process.env.VITE_SITE_URL || 'https://www.lakshmilifts.example').replace(
  /\/$/,
  '',
);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};

// The untouched app shell: every route is rendered from it, never from an earlier prerender.
const shell = await readFile(join(dist, 'index.html'), 'utf8');
if (shell.includes('data-prerendered')) {
  throw new Error('dist/index.html is already prerendered. Run `vite build` first.');
}

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const file = join(dist, path);
  try {
    if (file.startsWith(dist) && (await stat(file)).isFile()) {
      res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
      return res.end(await readFile(file));
    }
  } catch {
    /* fall through to the shell */
  }
  res.writeHead(200, { 'Content-Type': types['.html'] });
  res.end(shell);
});
await new Promise((ok) => server.listen(0, ok));
const origin = `http://localhost:${server.address().port}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
// Prerendered pages must not depend on a session draft or a previous visit.
await page.addInitScript(() => sessionStorage.clear());

async function render(route) {
  await page.goto(origin + route, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.querySelector('main h1') && document.title);
  const html = await page.evaluate(() => {
    // Tag the head elements React rendered so the client can replace them on start.
    const hoisted = document.head.querySelectorAll(
      'title, meta[name="description"], meta[name="robots"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]',
    );
    hoisted.forEach((el) => el.setAttribute('data-prerendered', ''));
    // Pour headings ship as plain text: the letters are split in the browser only.
    document.querySelectorAll('[data-pour]').forEach((el) => {
      el.textContent = el.dataset.pour;
      el.removeAttribute('data-pour');
    });
    // Rise-in lists (useRiseIn) ship in place: only the browser arms them.
    document.querySelectorAll('[data-rise]').forEach((el) => el.removeAttribute('data-rise'));
    document.documentElement.removeAttribute('data-travel');
    document.documentElement.removeAttribute('data-intro');
    document.getElementById('intro')?.remove();
    document.documentElement.classList.remove('show-demo');
    if (!document.documentElement.getAttribute('class'))
      document.documentElement.removeAttribute('class');
    return '<!doctype html>\n' + document.documentElement.outerHTML;
  });
  // Vite's preloader writes absolute URLs; make them site-relative.
  return html.replaceAll(`${origin}/`, '/');
}

const problems = [];
for (const route of routes) {
  const html = await render(route);
  if (html.includes(origin)) problems.push(`${route}: absolute dev-server URL left in HTML`);
  if (!/<h1[\s>]/.test(html)) problems.push(`${route}: no h1`);
  if (html.includes('This floor isn’t in the building'))
    problems.push(`${route}: rendered the 404 page`);
  const dir = join(dist, route);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html);
}

// Not-found page for static hosts (Netlify, Vercel, GitHub Pages serve /404.html with a 404 status).
await writeFile(join(dist, '404.html'), await render('/this-page-does-not-exist'));

await browser.close();
server.close();

// Sitemap and robots
const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .map(
    (r) =>
      `  <url><loc>${siteUrl}${r === '/' ? '/' : r}</loc><lastmod>${lastmod[r] ?? today}</lastmod></url>`,
  )
  .join('\n');
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(
  `Prerendered ${routes.length} routes + 404.html; wrote sitemap.xml (${routes.length} URLs) and robots.txt`,
);
