/*
  Where every photograph on the site comes from.

  Brochure photographs (`page`): taken from the client's own brochure (Brochure/lakshmi lifts -
  brochure 2.pdf, page given below), extracted at the size they are embedded in the PDF. They are
  small: the PDF holds web-size copies (152 to 631 px wide), so they look soft when shown large.
  Ask the client for the original files and replace each slot 1:1 (same file name in
  src/assets/photos). `npm run demo-report` lists every slot narrower than `sharpWidth`. Many of
  these look like supplier or catalogue pictures: the client should confirm they may use them on
  the website before launch.

  Stock photographs (`source`): the home page may also use stock photographs (user decision
  2026-12-09). Only licences that need no credit on the page are used (the Unsplash License), so
  the site still has no credits page; the photographer and page are recorded here all the same.
  They show kinds of lift, not the client's work, and are never captioned as their installations.
  Downloaded at 1600 px wide from images.unsplash.com.

  Credited photographs (`credit: true`): two Wikimedia Commons photographs on the home page whose
  licences need a credit line under each one; their records live in photo-credits.js.
*/
import { photoCredits } from './photo-credits.js';

/** Narrowest source that stays sharp at the site's largest photo size on a 2x screen. */
export const sharpWidth = 1200;

const unsplash = { source: 'Unsplash', license: 'Unsplash License (https://unsplash.com/license)' };

export const photoSources = [
  // Stock, home page only
  {
    slot: 'lobby-steel-doors',
    ...unsplash,
    author: 'Izhak Agency',
    url: 'https://unsplash.com/photos/gray-metal-elevator-door-closed-JwsC35NIU5s',
    width: 1600,
    height: 1067,
  },
  {
    slot: 'maintenance-testing',
    ...unsplash,
    author: 'Toolmash Expo',
    url: 'https://unsplash.com/photos/electrician-testing-electrical-panel-with-multimeter-PkHf7BUWbtk',
    width: 1600,
    height: 1200,
  },
  {
    slot: 'home-lift-wood',
    ...unsplash,
    author: 'Michael Brown',
    url: 'https://unsplash.com/photos/modern-office-with-elevator-and-library-BrO0cutALFU',
    width: 1600,
    height: 1067,
  },
  {
    slot: 'atrium-glass-lifts',
    ...unsplash,
    author: 'Mahad Aamir',
    url: 'https://unsplash.com/photos/interior-of-building-Y-GnrESsjr0',
    width: 1600,
    height: 1280,
  },
  {
    slot: 'lobby-wood',
    ...unsplash,
    author: 'Andy Wang',
    url: 'https://unsplash.com/photos/modern-hotel-lobby-with-elevator-doors-and-artwork-hV1myjiP9yI',
    width: 1600,
    height: 1200,
  },

  // Credited, home page only (the credit line is shown under each photo)
  ...photoCredits,

  // From the client's brochure
  { slot: 'brochure-cover', page: 1, width: 1200, height: 1600, note: 'page render' },
  { slot: 'home-lift-hall', page: 2, width: 631, height: 840 },
  { slot: 'passenger', page: 3, width: 397, height: 353 },
  { slot: 'hospital', page: 3, width: 397, height: 353 },
  { slot: 'goods', page: 3, width: 398, height: 354 },
  { slot: 'commercial', page: 3, width: 398, height: 353, note: 'MRL lift in the brochure' },
  { slot: 'hydraulic', page: 3, width: 398, height: 353 },
  { slot: 'home', page: 3, width: 398, height: 353 },
  { slot: 'cabin-hairline', page: 4, width: 214, height: 265 },
  { slot: 'cabin-mirror', page: 4, width: 266, height: 265 },
  { slot: 'cabin-wooden', page: 4, width: 266, height: 265 },
  { slot: 'cabin-decorative', page: 4, width: 266, height: 266 },
  { slot: 'cabin-painted', page: 4, width: 265, height: 265 },
  { slot: 'cabin-gold', page: 4, width: 265, height: 265 },
  { slot: 'door-imperforate', page: 4, width: 265, height: 265 },
  { slot: 'door-painted-auto', page: 4, width: 266, height: 265 },
  { slot: 'door-steel-centre', page: 4, width: 266, height: 266 },
  { slot: 'door-telescopic', page: 4, width: 264, height: 264 },
  { slot: 'door-glass', page: 4, width: 264, height: 265 },
  { slot: 'door-swing', page: 4, width: 265, height: 265 },
  { slot: 'ceiling-medallion', page: 5, width: 277, height: 199 },
  { slot: 'ceiling-lights', page: 5, width: 240, height: 162 },
  { slot: 'ceiling-lattice', page: 5, width: 240, height: 199 },
  { slot: 'ceiling-sunburst', page: 5, width: 278, height: 161 },
  { slot: 'floor-marble', page: 5, width: 278, height: 171 },
  { slot: 'floor-inlay', page: 5, width: 278, height: 171 },
  { slot: 'handrail-brass', page: 5, width: 278, height: 162 },
  { slot: 'handrail-steel', page: 5, width: 278, height: 161 },
  { slot: 'cop-buttons', page: 6, width: 264, height: 264 },
  { slot: 'cop-red', page: 6, width: 152, height: 265 },
  { slot: 'cop-range', page: 6, width: 264, height: 264 },
  { slot: 'machine-geared', page: 6, width: 228, height: 227 },
  { slot: 'machine-gearless', page: 6, width: 228, height: 227 },
  { slot: 'machine-gearless-blue', page: 6, width: 227, height: 227 },
  { slot: 'governor', page: 6, width: 226, height: 226 },
  { slot: 'controller', page: 6, width: 190, height: 226 },
  { slot: 'guide-rails', page: 6, width: 152, height: 209 },
];
