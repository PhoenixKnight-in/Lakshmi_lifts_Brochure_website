import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

/**
 * Makes `vite preview` serve the prerendered build the way static hosts do:
 * /about → about/index.html, unknown pages → 404.html with a 404 status.
 * Builds without prerendered files fall through to Vite's usual SPA fallback.
 */
function staticHostPreview() {
  let outDir = 'dist';
  return {
    name: 'static-host-preview',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    configurePreviewServer(server) {
      // 301 rules from _redirects (Netlify/Cloudflare format), so preview behaves like the host.
      const rulesFile = join(outDir, '_redirects');
      const moved = existsSync(rulesFile)
        ? readFileSync(rulesFile, 'utf8')
            .split(/\r?\n/)
            .map((l) => l.trim().split(/\s+/))
            .filter(([from, , status]) => from && status === '301')
            .map(([from, to]) => ({ from, to }))
        : [];
      const matchMoved = (path) =>
        moved.find(({ from }) =>
          from.endsWith('/*')
            ? path.startsWith(from.slice(0, -1))
            : path.replace(/\/+$/, '') === from,
        );

      server.middlewares.use((req, res, next) => {
        const path = decodeURIComponent(req.url.split('?')[0]);
        if (req.method !== 'GET' || /\.[a-z0-9]+$/i.test(path)) return next();
        const rule = matchMoved(path);
        if (rule) {
          res.statusCode = 301;
          res.setHeader('Location', rule.to);
          return res.end();
        }
        const page = join(outDir, path, 'index.html');
        if (path !== '/' && existsSync(page)) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          return res.end(readFileSync(page));
        }
        const notFound = join(outDir, '404.html');
        if (path !== '/' && existsSync(notFound) && existsSync(join(outDir, 'sitemap.xml'))) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          return res.end(readFileSync(notFound));
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), imagetools(), staticHostPreview()],
  css: { modules: { localsConvention: 'camelCaseOnly' } },
  // ngrok tunnels arrive with their own Host header; Vite blocks unknown hosts otherwise.
  server: { port: 5173, allowedHosts: ['.ngrok-free.dev'] },
  preview: { port: 4173, allowedHosts: ['.ngrok-free.dev'] },
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.{js,jsx}'],
    setupFiles: ['tests/unit/setup.js'],
  },
});
