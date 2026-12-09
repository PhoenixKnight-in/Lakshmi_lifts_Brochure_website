import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { photoSources } from '../../src/data/photo-sources.js';
import { elevators } from '../../src/data/elevators.js';
import { services } from '../../src/data/services.js';
import { heroSlides, heroTiles } from '../../src/data/hero-slides.js';
import { expertisePhotos } from '../../src/data/about.js';

const files = readdirSync(resolve(process.cwd(), 'src/assets/photos'))
  .filter((f) => f.endsWith('.jpg'))
  .map((f) => f.replace(/\.jpg$/, ''));

describe('brochure photographs', () => {
  it('records where every photo file came from, and nothing else', () => {
    expect(photoSources.map((p) => p.slot).sort()).toEqual([...files].sort());
  });

  it('has a file for every slot the data names', () => {
    const named = [
      ...elevators.flatMap((e) => [e.photo, ...(e.gallery ?? [])]),
      ...services.flatMap((s) => [...s.photos, s.before, s.after]),
      ...heroSlides.flatMap((s) => (s.photos ? s.photos : [s.photo])),
      ...heroTiles.flatMap((t) => [t.front, t.back]),
      ...expertisePhotos,
    ].filter(Boolean);
    expect(named.filter((slot) => !files.includes(slot))).toEqual([]);
  });
});
