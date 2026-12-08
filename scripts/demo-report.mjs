// Lists every placeholder (demo: true) still in the site's business data and content.
// Launch rule: this report must print nothing before the site goes live.
import { site } from '../src/config/site.js';
import { elevators } from '../src/data/elevators.js';
import { amcPlans } from '../src/data/services.js';
import { testimonials, clients, milestones } from '../src/data/proof.js';
import { locations } from '../src/data/locations.js';
import { faqs } from '../src/data/faqs.js';
import { posts } from '../src/data/posts.js';
import { credits } from '../src/data/credits.js';
import { story, purpose } from '../src/data/about.js';
import { privacy } from '../src/data/privacy.js';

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
walk(amcPlans, 'amcPlans');
walk(testimonials, 'testimonials');
walk(clients, 'clients');
walk(milestones, 'milestones');
walk(locations, 'locations');
walk(story, 'about.story');
walk(purpose, 'about.purpose');
walk({ demo: privacy.demo }, 'privacy');
walk(faqs, 'faqs');
walk(
  posts.map(({ body: _b, ...p }) => p),
  'posts',
);

const standIns = credits.filter((c) => c.standIn).map((c) => `photo slot ${c.slot}`);

console.log(`Placeholder data (${found.length}):`);
for (const p of found) console.log(`  - ${p}`);
console.log(`\nStand-in photographs (${standIns.length}):`);
for (const p of standIns) console.log(`  - ${p}`);
if (found.length || standIns.length) {
  console.log('\nReplace these with the client’s real data and photographs before launch.');
}
