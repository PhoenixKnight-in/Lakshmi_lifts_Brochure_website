/*
  Photo slots. Each slot is one file in src/assets/photos/<slot>.jpg. To use the client's own
  photograph, replace the file with the same name; alt text and focal point live here.
  vite-imagetools turns each file into AVIF/WebP/JPEG at several widths.
*/

const files = import.meta.glob('../assets/photos/*.jpg', {
  query: { w: '480;800;1200;1600;1920', format: 'avif;webp;jpg', as: 'picture' },
  import: 'default',
  eager: true,
});

const bySlot = Object.fromEntries(
  Object.entries(files).map(([path, pic]) => [path.split('/').pop().replace('.jpg', ''), pic]),
);

/** Alt text written for each slot (describes what the picture shows, not where it was taken). */
const meta = {
  'hero-lobby': {
    alt: 'Lift lobby with stainless steel doors, marble walls and warm wall lights',
    focus: '50% 55%',
  },
  passenger: { alt: 'Hairline stainless lift doors set in a dark granite frame', focus: '50% 50%' },
  goods: { alt: 'Wide four-panel stainless doors of a large-capacity lift', focus: '50% 50%' },
  hospital: { alt: 'Stainless lift entrance in a marble lobby wall', focus: '50% 50%' },
  hydraulic: {
    alt: 'Glass lift travelling up an atrium towards a skylight',
    focus: '50% 30%',
  },
  commercial: {
    alt: 'Building lobby with a row of lift entrances and a polished floor',
    focus: '50% 50%',
  },
  'modernize-after': {
    alt: 'Stainless lift entrance in a marble lobby wall after modernization',
    focus: '50% 50%',
  },
  'hero-home': { alt: 'Glass-walled lift car inside a building atrium', focus: '50% 50%' },
  // The client's own brochure cover (page 1 of the PDF), not a stand-in: no credit needed.
  'brochure-cover': {
    alt: 'Cover of the Lakshmi Lifts brochure: a glass home lift beside a staircase, with new lift installation, modernization, all lift maintenance and material supply listed',
    focus: '50% 50%',
  },
  'hero-buildings': {
    alt: 'Lift car interior with wood-grain panels and a steel handrail',
    focus: '50% 50%',
  },
  'hero-service': {
    alt: 'Technician fitting rails inside a lift shaft during installation',
    focus: '50% 40%',
  },
  'home-glass': { alt: 'Glass-walled lift car inside a building atrium', focus: '50% 50%' },
  'home-residence': { alt: 'Compact home lift beside the steps of a house', focus: '50% 60%' },
  'cabin-wood': {
    alt: 'Lift car interior with wood-grain panels and a steel handrail',
    focus: '50% 50%',
  },
  'cabin-decorative': {
    alt: 'Decorative lift car with green panels and a patterned frieze',
    focus: '50% 40%',
  },
  'cabin-glass': {
    alt: 'Glass lift car with a patterned glass wall and steel rails',
    focus: '50% 50%',
  },
  'door-brass': { alt: 'Brass-finished lift doors with an ornamented header', focus: '50% 40%' },
  'door-deco': { alt: 'Ornamented metal lift doors in a stone lobby', focus: '50% 50%' },
  'door-heritage': { alt: 'Copper-toned panelled lift doors framed in marble', focus: '50% 50%' },
  'cop-classic': {
    alt: 'Lift landing panel with floor indicator and call buttons',
    focus: '50% 50%',
  },
  'cop-modern': { alt: 'Car operating panel with round stainless floor buttons', focus: '50% 50%' },
  'car-top': {
    alt: 'Top of a lift car showing the sling frame, ropes and door operator',
    focus: '50% 50%',
  },
  'roller-guide': { alt: 'Roller guide shoe running on a lift guide rail', focus: '50% 50%' },
  'machine-room': {
    alt: 'Lift machine room with traction machines and controller',
    focus: '50% 50%',
  },
  installation: {
    alt: 'Technician fitting rails inside a lift shaft during installation',
    focus: '50% 40%',
  },
  'modernize-before': { alt: 'Worn lift entrance before modernization', focus: '50% 50%' },
  'about-lobby': {
    alt: 'Building lobby with a row of lift entrances and a polished floor',
    focus: '50% 50%',
  },
  'glass-atrium': {
    alt: 'Glass lift travelling up an atrium towards a skylight',
    focus: '50% 30%',
  },
  'cabin-heritage': { alt: 'Wood-panelled heritage lift car with an open gate', focus: '50% 50%' },
};

export function photo(slot) {
  const pic = bySlot[slot];
  if (!pic) throw new Error(`Unknown photo slot: ${slot}`);
  return { ...pic, ...(meta[slot] || { alt: '', focus: '50% 50%' }), slot };
}

export const photoSlots = Object.keys(bySlot);
