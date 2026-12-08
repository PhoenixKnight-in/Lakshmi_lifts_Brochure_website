/*
  The building directory. Every public route is a floor; the floor indicator, page travel
  direction and section markers read from here. `level` orders floors for travel direction.
*/

export const floors = [
  { id: 'lobby', path: '/', code: 'G', level: 0, label: 'Lobby', nav: 'Home' },
  { id: 'about', path: '/about', code: '1', level: 1, label: 'About', nav: 'About' },
  {
    id: 'elevators',
    path: '/elevators',
    code: '2',
    level: 2,
    label: 'Elevators',
    nav: 'Elevators',
  },
  { id: 'designs', path: '/designs', code: '3', level: 3, label: 'Designs', nav: 'Designs' },
  { id: 'services', path: '/services', code: '4', level: 4, label: 'Services', nav: 'Services' },
  {
    id: 'modernization',
    path: '/modernization',
    code: '5',
    level: 5,
    label: 'Modernization',
    nav: 'Modernization',
  },
  { id: 'journal', path: '/journal', code: '6', level: 6, label: 'Journal', nav: 'Journal' },
  {
    id: 'service-areas',
    path: '/service-areas',
    code: '7',
    level: 7,
    label: 'Service areas',
    nav: 'Service areas',
  },
  { id: 'contact', path: '/contact', code: '8', level: 8, label: 'Contact', nav: 'Contact' },
];

const extra = [
  { prefix: '/elevators/', base: 'elevators' },
  { prefix: '/journal/', base: 'journal' },
  { prefix: '/quote', base: 'contact', code: '8', label: 'Quote' },
];

const service = { id: 'service', code: 'B1', level: -1, label: 'Service floor' };

/** Returns the floor for any pathname, including sub-pages and the service floor. */
export function floorFor(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const exact = floors.find((f) => f.path === clean);
  if (exact) return exact;
  for (const e of extra) {
    if (clean.startsWith(e.prefix)) {
      const base = floors.find((f) => f.id === e.base);
      return { ...base, code: e.code ?? base.code, label: e.label ?? base.label };
    }
  }
  return service;
}

/** 'up' | 'down' | 'none' between two pathnames. */
export function travelDirection(from, to) {
  const a = floorFor(from).level;
  const b = floorFor(to).level;
  if (a === b) return 'none';
  return b > a ? 'up' : 'down';
}

export const navFloors = floors.filter((f) =>
  ['about', 'elevators', 'designs', 'services', 'modernization', 'journal', 'contact'].includes(
    f.id,
  ),
);
