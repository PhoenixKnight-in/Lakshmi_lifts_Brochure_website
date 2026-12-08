// Every public route, for the prerender step and the sitemap. A new route registers here too.
import { elevators } from '../src/data/elevators.js';
import { posts } from '../src/data/posts.js';

export const staticRoutes = [
  '/',
  '/about',
  '/elevators',
  '/designs',
  '/services',
  '/modernization',
  '/journal',
  '/service-areas',
  '/contact',
  '/quote',
  '/privacy',
  '/credits',
];

export const routes = [
  ...staticRoutes,
  ...elevators.map((e) => `/elevators/${e.slug}`),
  ...posts.map((p) => `/journal/${p.slug}`),
];

/** Last-modified dates where the content carries one. */
export const lastmod = Object.fromEntries(posts.map((p) => [`/journal/${p.slug}`, p.date]));
