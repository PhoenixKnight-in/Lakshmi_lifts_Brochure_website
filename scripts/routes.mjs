// Every public route, for the prerender step and the sitemap. A new route registers here too.
import { elevators } from '../src/data/elevators.js';

export const staticRoutes = [
  '/',
  '/about',
  '/elevators',
  '/services',
  '/certificates',
  '/brochure',
  '/service-areas',
  '/contact',
  '/quote',
  '/privacy',
  '/credits',
];

export const routes = [...staticRoutes, ...elevators.map((e) => `/elevators/${e.slug}`)];

/** Last-modified dates where the content carries one (none since the journal was removed). */
export const lastmod = {};
