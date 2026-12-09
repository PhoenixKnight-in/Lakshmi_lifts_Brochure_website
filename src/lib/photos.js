/*
  Photo slots. Each slot is one file in src/assets/photos/<slot>.jpg. Where each one comes from
  (the client's brochure, or a stock or credited photograph on the home page) is recorded in
  src/data/photo-sources.js; to use a better copy, replace the file with the same name. Alt text
  and focal point live here. The header's menu photo is imported on its own (see Header.jsx), so
  this table stays out of the first JavaScript download.
  vite-imagetools turns each file into AVIF/WebP/JPEG at several widths. It never enlarges, so a
  small source repeats its own width for every larger step; those repeats are dropped from srcset.
*/

const files = import.meta.glob('../assets/photos/*.jpg', {
  query: { w: '240;480;800;1200;1600', format: 'avif;webp;jpg', as: 'picture' },
  import: 'default',
  eager: true,
});

/** Keep the first candidate for each width descriptor ("a.avif 240w, b.avif 398w, c.avif 398w"). */
function uniqueWidths(srcset) {
  const seen = new Set();
  return srcset
    .split(', ')
    .filter((candidate) => {
      const width = candidate.slice(candidate.lastIndexOf(' ') + 1);
      if (seen.has(width)) return false;
      seen.add(width);
      return true;
    })
    .join(', ');
}

const bySlot = Object.fromEntries(
  Object.entries(files).map(([path, pic]) => [
    path.split('/').pop().replace('.jpg', ''),
    {
      ...pic,
      sources: Object.fromEntries(
        Object.entries(pic.sources).map(([type, set]) => [type, uniqueWidths(set)]),
      ),
    },
  ]),
);

/** Alt text for each slot: what the picture shows, never where it was taken. */
const meta = {
  // The cover of the client's brochure (page 1 of the PDF), shown on /brochure.
  'brochure-cover': {
    alt: 'Cover of the Lakshmi Lifts brochure: a glass home lift beside a staircase, with new lift installation, modernization, all lift maintenance and material supply listed',
    focus: '50% 50%',
  },

  // Stock photographs for the home page only (Unsplash License; sources in data/photo-sources.js).
  // They illustrate kinds of lift; never caption or describe them as the client's installations.
  'lobby-steel-doors': {
    alt: 'Two stainless lift entrances in a stone-clad lobby wall, with a large floor number 2 beside them',
    focus: '55% 50%',
  },
  'maintenance-testing': {
    alt: 'Gloved hands testing the contactors of a control panel with meter probes',
    focus: '35% 50%',
  },
  'home-lift-wood': {
    alt: 'Home lift with a wood-panelled car, its doors open onto a study',
    focus: '80% 55%',
  },
  'atrium-glass-lifts': {
    alt: 'Two glass lift cars rising through a steel and glass atrium',
    focus: '50% 45%',
  },
  'lobby-wood': {
    alt: 'Lift lobby with wood-panelled walls, lanterns and a lift entrance on each side',
    focus: '50% 50%',
  },

  // Wikimedia Commons photographs on the home page; their licences need the credit that
  // <PhotoCredit> shows under each one (see data/photo-sources.js).
  installation: {
    alt: 'Two technicians in hard hats fitting a lift in its shaft, seen from above',
    focus: '50% 55%',
  },
  'car-top': {
    alt: 'Top of a lift car showing the sling frame, ropes and door operator',
    focus: '50% 50%',
  },

  // Scenes and products (brochure pages 2 and 3)
  'home-lift-hall': {
    alt: 'Black-framed glass home lift rising through a double-height living room beside a steel staircase',
    focus: '70% 50%',
  },
  passenger: {
    alt: 'Passenger lift lobby in dark granite, with one car open to show its wood-panelled walls',
    focus: '30% 50%',
  },
  hospital: {
    alt: 'Nurse with a patient on a stretcher beside a wide stainless steel hospital lift',
    focus: '50% 50%',
  },
  goods: {
    alt: 'Goods lift with its swing doors open onto a plain steel car with timber bump rails',
    focus: '40% 55%',
  },
  commercial: { alt: 'Glass lift cars running up a skylit glass atrium', focus: '50% 50%' },
  hydraulic: { alt: 'Round glass lift in a warmly lit hall', focus: '35% 50%' },
  home: { alt: 'Home lift with glass doors beside a curved staircase', focus: '65% 50%' },

  // Cabins and doors (page 4)
  'cabin-hairline': {
    alt: 'Lift car with hairline-finish stainless steel walls and a lit ceiling',
    focus: '50% 50%',
  },
  'cabin-mirror': { alt: 'Lift car with mirror-finish stainless steel walls', focus: '50% 50%' },
  'cabin-wooden': { alt: 'Lift car with wood-grain walls and steel handrails', focus: '50% 50%' },
  'cabin-decorative': {
    alt: 'Decorative lift car with an etched medallion panel and an inlaid stone floor',
    focus: '50% 50%',
  },
  'cabin-painted': {
    alt: 'Spray-painted mild steel lift car with red and white panels',
    focus: '50% 50%',
  },
  'cabin-gold': {
    alt: 'Gold-finish stainless steel lift car with an etched wave pattern',
    focus: '50% 50%',
  },
  'door-imperforate': {
    alt: 'Black imperforate manual lift door beside a landing call button',
    focus: '55% 50%',
  },
  'door-painted-auto': {
    alt: 'Centre-opening spray-painted automatic lift doors with two vision panels',
    focus: '50% 50%',
  },
  'door-steel-centre': {
    alt: 'Centre-opening stainless steel lift doors with a landing call button',
    focus: '45% 50%',
  },
  'door-telescopic': {
    alt: 'Yellow spray-painted telescopic lift door with a vision panel',
    focus: '50% 50%',
  },
  'door-glass': { alt: 'Stainless steel framed glass lift doors', focus: '50% 50%' },
  'door-swing': {
    alt: 'Mild steel swing door with a narrow vision panel in a marble wall',
    focus: '55% 50%',
  },

  // Ceilings, floors and handrails (page 5)
  'ceiling-medallion': { alt: 'Lift car ceiling with a lit cut-metal medallion', focus: '50% 40%' },
  'ceiling-lights': {
    alt: 'Stainless steel lift car ceiling with recessed spot lights',
    focus: '50% 40%',
  },
  'ceiling-lattice': { alt: 'Lift car ceiling with a lit geometric lattice', focus: '50% 30%' },
  'ceiling-sunburst': {
    alt: 'Dark lift car ceiling with a lit brass sunburst medallion',
    focus: '50% 35%',
  },
  'floor-marble': { alt: 'Polished marble floor inside a lift car', focus: '50% 60%' },
  'floor-inlay': {
    alt: 'Lift car floor with a stone inlay of scrolling leaves',
    focus: '50% 60%',
  },
  'handrail-brass': { alt: 'Brass handrail on a gold-finish lift car wall', focus: '40% 50%' },
  'handrail-steel': {
    alt: 'Round stainless steel handrail on a patterned car wall',
    focus: '50% 50%',
  },

  // Operating panels and components (page 6)
  'cop-buttons': {
    alt: 'Car and landing operating panels with digital floor displays and push buttons',
    focus: '50% 50%',
  },
  'cop-red': {
    alt: 'Black glass car operating panel with a red floor display and buttons',
    focus: '50% 40%',
  },
  'cop-range': {
    alt: 'A range of car and landing operating panels with floor displays',
    focus: '50% 50%',
  },
  'machine-geared': {
    alt: 'Geared traction machine with an orange sheave on a steel base',
    focus: '50% 50%',
  },
  'machine-gearless': { alt: 'Gearless traction machine with a yellow sheave', focus: '50% 50%' },
  'machine-gearless-blue': { alt: 'Gearless traction machine in a blue frame', focus: '50% 50%' },
  governor: { alt: 'Two overspeed governors with yellow pulleys', focus: '50% 50%' },
  controller: {
    alt: 'Open lift controller cabinet with its wiring and circuit boards',
    focus: '50% 40%',
  },
  'guide-rails': { alt: 'Steel T-section lift guide rails', focus: '50% 50%' },
};

export function photo(slot) {
  const pic = bySlot[slot];
  if (!pic) throw new Error(`Unknown photo slot: ${slot}`);
  return { ...pic, ...(meta[slot] || { alt: '', focus: '50% 50%' }), slot };
}

export const photoSlots = Object.keys(bySlot);
