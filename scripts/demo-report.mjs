// Lists every placeholder (demo: true) still in the site's business data and content.
// Launch rule: this report must print nothing before the site goes live.
import { site } from '../src/config/site.js';
import { elevators } from '../src/data/elevators.js';
import { testimonials, clients } from '../src/data/proof.js';
import { locations } from '../src/data/locations.js';
import { faqs } from '../src/data/faqs.js';
import { photoSources, sharpWidth } from '../src/data/photo-sources.js';
import { story, purpose } from '../src/data/about.js';
import { privacy } from '../src/data/privacy.js';
import { certificates } from '../src/data/certificates.js';

const found = [];
const walk = (node, path) => {
  if (Array.isArray(node))
    return node.forEach((v, i) => walk(v, `${path}[${v?.id ?? v?.slug ?? i}]`));
  if (node && typeof node === 'object') {
    if (node.demo === true) found.push(path);
    for (const [k, v] of Object.entries(node)) if (k !== 'demo') walk(v, `${path}.${k}`);
  }
};

walk(site, 'site');
walk(elevators, 'elevators');
walk(testimonials, 'testimonials');
walk(clients, 'clients');
walk(locations, 'locations');
walk(story, 'about.story');
walk(purpose, 'about.purpose');
walk({ demo: privacy.demo }, 'privacy');
walk(faqs, 'faqs');
walk(certificates, 'certificates');

// Brochure photographs too small to stay sharp: ask the client for the original files.
const lowRes = photoSources
  .filter((p) => p.page && p.width < sharpWidth)
  .map((p) => `photo slot ${p.slot} (${p.width} × ${p.height} px, brochure page ${p.page})`);

// Stock photographs (home page): licensed without credit, but not the client's own work.
const stock = photoSources
  .filter((p) => p.source && !p.credit)
  .map((p) => `photo slot ${p.slot}: ${p.source}, ${p.author}, ${p.license} – ${p.url}`);

// Credited photographs (home page): their licence needs the credit line shown under each one.
const credited = photoSources
  .filter((p) => p.credit)
  .map(
    (p) =>
      `photo slot ${p.slot}: ${p.source}, “${p.title}” by ${p.author}, ${p.license} – ${p.url}`,
  );

console.log(`Placeholder data (${found.length}):`);
for (const p of found) console.log(`  - ${p}`);
console.log(`\nLow-resolution photographs from the brochure PDF (${lowRes.length}):`);
for (const p of lowRes) console.log(`  - ${p}`);
if (found.length || lowRes.length) {
  console.log(
    '\nReplace these with the client’s real data and original photographs before launch.',
  );
}
console.log(
  `\nStock photographs on the home page (${stock.length}); no credit needed, may stay, or swap for the client’s own installations:`,
);
for (const p of stock) console.log(`  - ${p}`);
console.log(
  `
Credited photographs on the home page (${credited.length}); the credit line under each must stay while they are used:`,
);
for (const p of credited) console.log(`  - ${p}`);
