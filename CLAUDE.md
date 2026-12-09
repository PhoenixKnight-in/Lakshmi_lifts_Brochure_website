# Lakshmi Lifts — project instructions

Premium brochure website for **Lakshmi Lifts**: elevator design, manufacturing, sales, installation,
maintenance, repair and modernization, Coimbatore, Tamil Nadu. Feature coverage mirrors
vistaelevators.com (information architecture only — never its visuals, copy, images or code).
Client change round 1 (2026-12-08, `Doc_changes/`, plan.md §4b) adds client-named references for layout/features
only, under the same rule: royalelevator.in (home slider), mythrielevators.com (product grid), delfelevators.com
(product page). It removes Designs, Journal and Modernization and adds Certificates and Brochure.
Roadmap and status live in `plan.md`; update it as work lands and never tick unfinished work.

## Build sequence (fixed by the user)
1. **Pass 1** — architecture, creative direction, design system, homepage.
2. **Pass 2** — every remaining page and the product detail pages.
3. **Pass 3** — animations, elevator intro, floor transitions, responsive behaviour.
4. **Pass 4** — `/unslop` the entire site: audit and fix every visual inconsistency, preserving the direction.
Do not pull Pass 3 motion work into earlier passes beyond the minimum (hover/focus states, static door design).

## Stack and commands
- Vite 8 + React 19 + **plain JavaScript (JSX)** + React Router 7 (library mode). No TypeScript, no meta-framework, no Tailwind, no UI kit, no animation library (no Framer Motion, GSAP, Lenis).
- Styling: `src/styles/tokens.css` (all values), `base.css`, `type.css`, plus `*.module.css` per component.
- Icons: `lucide-react` only. Images: `vite-imagetools` via the `<Photo>` component.
- `npm run dev` · `npm run build` (vite build + prerender: static HTML per route, 404.html, sitemap.xml, robots.txt) · `npm run preview` (serves like a static host) · `npm run lint` · `npm run test` (Vitest) · `npm run e2e` (Playwright + axe; also starts `build:e2e`/`preview:e2e` on :4174 with a dummy form key for mocked send tests) · `npm run links` · `npm run responsive` (11 viewports × every route) · `npm run demo-report` · `npm run qa` (all).
- New public routes are listed in `scripts/routes.mjs` (prerender + sitemap) as well as `router.jsx` and `floors.js`.
- Env: `VITE_WEB3FORMS_KEY`, `VITE_SITE_URL`. Never commit `.env`.

## Code layout
```
src/
  main.jsx, App.jsx, router.jsx      routes (lazy), RootLayout with chrome
  config/site.js                     business facts — single source of truth (DEMO-flagged until real)
  config/floors.js                   route → floor number/label; travel direction helper
  data/                              elevators.js (6 types), services.js, about.js, hero-slides.js, certificates.js,
                                     proof.js, locations.js, faqs.js, enquiry.js, photo-sources.js (each item may carry demo: true)
                                     (designs.js, posts/ and modernization.js are removed in round 1, group C)
  components/
    chrome/     Header, MegaMenu, MobileMenu, Footer, FloatingActions, FloorIndicator, ShaftRail, SkipLink, BackToTop
    elevator/   useFloorTravel (Pass 3, not built yet; the doors splash lives in index.html + styles/intro.css)
    ui/         Button, TextLink, Section, Wrap, Heading, Card, Stat, SpecTable, Photo (+ Picture, PhotoCredit), Icon, Field,
                Select, Textarea, Dialog, Seo
    blocks/     page sections (HeroSlider, product grid, ServiceChapters, BeforeAfter, VisionMission, Gallery, Lightbox,
                CallbackDialog, Testimonials, ClientWall, QuoteCta …)
  pages/        one folder per route
  hooks/        useForm, useReducedMotion, useMediaQuery, useLockBody, useIntroPlaying, useRiseIn
  lib/          validation.js, web3forms.js, contact-links.js (tel/mailto/wa.me builders), seo.js
  styles/       tokens.css, base.css, type.css, motion.css
scripts/        prerender.mjs, demo-report.mjs, contrast.mjs
tests/          e2e/*.spec.js, unit/*.test.js
```

## Design direction (unslop "five lines" — every pass follows these)
- **Product:** Lakshmi Lifts designs, builds, installs and looks after home, passenger, hospital, hydraulic, goods and commercial lifts for buildings across Coimbatore and western Tamil Nadu.
- **Character:** exact, steady, quietly warm.
- **World:** the lift lobby and machine room — hairline stainless doors, polished granite landings, cream plaster, brass call buttons, the engineer's shaft-section drawing.
- **Moments:** (1) the brushed-steel doors opening onto slide 1 of the hero slider; (2) each product's shaft-section drawing with dimension lines beside its spec table; (3) the before/after slider in the Services repair chapter.
- **Signature:** the floor indicator — an engraved numeral with a direction chevron, as on a hall position indicator. Used in the header, during page travel and as section floor markers. Nowhere else.

## Design tokens (`src/styles/tokens.css` is the only place values are defined)
- Colour, ~90% neutral, warm-cream ramp tinted toward the world:
  - Cream: `--cream-50 #F7F2E8` (page) · `--cream-100 #EFE7D8` (alt ground) · `--cream-200 #E4D9C5` (raised/inputs)
  - Forest (brand): `--forest-950 #0F1F18` · `--forest-900 #14271F` (dark band, footer) · `--forest-800 #1B3A2D` (primary) · `--forest-700 #24493A` · `--forest-600 #2F5D4A`
  - Ink: `--ink #1A1F1B` (text; 12–15% for hairlines) · `--ink-2 #424A41` (secondary) · `--muted #646A5F` (meta only)
  - Coral accent, rare (<3% of a screen): `--coral-500 #D9694E` (marks on dark) · `--coral-600 #B9533B` (filled primary action, white text ≈4.8:1) · `--coral-700 #A4472F` (coral as text on cream)
  - Material, inside the door/drawing moments only: `--steel-200 #D6D8D3` · `--steel-400 #A7AAA4` · `--steel-600 #6F736E` · `--brass #B08D57`
  - `scripts/contrast.mjs` verifies every pair: body ≥7:1, muted ≥4.5:1, large text ≥3:1.
- Type, self-hosted via @fontsource, weights 400/500 (600 rare):
  - Display serif **Newsreader**, for h1/h2 and large figures.
  - Interface **Instrument Sans**.
  - **IBM Plex Mono** for floor numerals, spec figures and meta.
- Scales:
  - Spacing on a 4px grid: 4 8 12 16 24 32 48 64 96 128.
  - Radius: controls 8, cards 12, panels 16, nested = outer − padding (≥4). Photographs square-cornered.
  - Motion: one easing `cubic-bezier(0.22,1,0.36,1)`; 150ms feedback · 200ms menus · 400ms entrances · 600–800ms floor travel.

## Non-negotiable rules
1. **unslop is the governing design skill.** Use its direction, its nine-pass order (spacing → color → icons → copy → type → layout → details → visuals → motion) and its checklist on every page. Pass 4 runs the full `/unslop` audit across the site.
2. **No slop:**
   - no hue-to-hue gradients, gradient text, glows, glassmorphism, blobs or orbs
   - no emoji icons; lucide at 16/18px, 1.5 stroke, inheriting the text colour
   - no uppercase tracked labels, no 700+ weights, no italic emphasis, no exclamation marks, no hype words
   - no `transition: all`, no looping pulse/float, hover = colour step / 2px lift / 1.03 photo zoom only (one exception: the hero's finish tiles turn over, see *Finish tiles* below)
   - one button pair, one card recipe, one link style, one hairline
3. **Never invent business facts.** Stats, certifications, clients, testimonials, specs, phones, addresses and years come from `site.js` and `data/`. Demo values carry `demo: true` (or a `// DEMO` comment in config), are listed in plan.md "Client data needed", and `npm run demo-report` prints them. Ask the user for real data; replace before launch.
4. **No dead ends:** no `href="#"`, no inert buttons, no fake success. Internal links use router `<Link>`. tel/mailto/wa.me links are built by `lib/contact-links.js` from `site.js`.
5. **Accessibility:**
   - WCAG 2.2 AA; landmarks; one h1 per route; ordered headings
   - visible focus ring (coral-600 on cream, cream on forest)
   - skip link first; keyboard-operable menu, mega-menu, gallery, lightbox, slider and forms
   - errors tied to fields (`aria-describedby`, `aria-invalid`) plus an error summary; tap targets ≥44px
   - after route change, focus moves to the new h1 and the title updates
6. **Accessible motion:** `prefers-reduced-motion` removes the intro, floor travel and reveals, so content shows in place. The intro is skippable (button, Esc, click) and plays once per session on `/` only. The hero is real DOM beneath the doors, so LCP is unaffected.
7. **Performance budget:**
   - LCP < 2.5s mid mobile, CLS < 0.05
   - initial JS ≤ 130 KB gz (React 19 + Router ≈ 95 KB of it); routes lazy-loaded, the home page included, so the photo table stays out of the entry chunk
   - images AVIF/WebP with srcset, lazy below the fold, explicit width/height
   - only transform/opacity animated
8. **SEO:**
   - per route `<Seo>`: title `<Page> | Lakshmi Lifts, Coimbatore`, description, canonical, OG/Twitter
   - JSON-LD Organization/LocalBusiness from real `site.js` facts only, BreadcrumbList, Article for posts
   - prerendered HTML per route, sitemap.xml and robots.txt generated at build; clean slugs (`/elevators/passenger`)
9. **Photographs:** photographs come from the client's brochure PDF (user request 2026-12-09), copied as the embedded JPEG bytes without re-encoding and recorded with their brochure page in `data/photo-sources.js`. The home page may also use stock photographs (user decision 2026-12-09), only under licences that need no credit on the page (the Unsplash License), each recorded with its photographer and source page in `photo-sources.js`. Stock photographs show kinds of lift and are never captioned or described as the client's installations. Two Wikimedia Commons photographs, `installation` (CC BY 2.0) and `car-top` (CC BY-SA 3.0), are back beside the home services and expertise at the user's request (2026-12-09); their licences need attribution, so `<PhotoCredit>` prints the title, author and licence with links under each one, and they stay only with that line. There is no `/credits` page. The brochure images are small (152–631px), so they sit in tile mosaics and narrow frames, never stretched full-bleed, and `demo-report` lists them until the client supplies originals (it lists the stock and credited photographs separately). Slot names let the client swap files 1:1; `tests/unit/photos.test.js` keeps files, sources and data in step.

## Skill usage and known conflicts (user brief wins; resolutions fixed here)
- **taste-skill:**
  - Use its copy rules (`copy-lint.mjs`), section conventions (one idea per section, a heading first, equal edges), photo pipeline, `perf.mjs`, `consistency.mjs` and `gate.mjs`, run against `npm run preview` (`--start http://localhost:4173/`).
  - Kind: `service`, site-kind `other`; palette registered via `start.mjs brand` with the tokens above.
- **Conflicts resolved:**
  - *Reveals.* Taste forbids scroll reveals; the brief asks for choreographed reveals. Only section headings and the dealt moment animate (once, 400ms, no per-card stagger), and nothing is hidden without JS or under reduced motion. One exception (user request 2026-12-09): on `/` the three short testimonials rise into place one after another when their list scrolls into view, and their rules draw across (`useRiseIn`; transform and opacity only, once; never armed when already on screen, under reduced motion or without JS, and stripped from prerendered HTML).
  - *Progress element.* Taste forbids progress lines; the brief asks for an elevator progress element. One ShaftRail (≥1024px, `aria-hidden`), nothing else scroll-linked.
  - *Smooth scrolling.* CSS `scroll-behavior: smooth` for anchors only (off under reduced motion). No scroll-jacking.
  - *Contacts.* Taste wants `.example` addresses and no real-format phones. We build functional links from `site.js` with demo values until real ones arrive, and record the waiver in `.taste-skill/waivers.json`.
  - *Demo testimonials/clients.* Authorised by the user for design, flagged `demo: true`, removed or replaced before launch.
- **Client change round 1 (2026-12-08) — client brief wins over the rules above:**
  - *Hero slider.* Four slides replace the single hero. Opacity cross-fade only, about 4.5s per slide (6s until the user asked for quicker slides, 2026-12-09), pause button (WCAG 2.2.2). It plays by default and does not pause on hover (user decision 2026-12-09: it fills the first screen, so hover-pause kept it still); it pauses only while keyboard focus is on its links or buttons. It has arrows, dots and keyboard support, and does not autoplay under reduced motion or before the doors splash ends. Slide copy never cross-fades over itself: the old copy fades out (200ms), then the new copy fades in. It is the only auto-advancing element on the site.
  - *Floating buttons.* Solid brand colours (WhatsApp green, call blue, Instagram magenta), defined as tokens in `tokens.css`. Shades are chosen so the white label passes 4.5:1 and the pairs are checked in `contrast.mjs`. No gradients. This is the only place brand colours outside the palette appear.
  - *Brand glyphs.* lucide-react 1.x ships no brand icons, so `components/ui/BrandIcon.jsx` draws Instagram, Facebook and Twitter in lucide's stroke style (ISC paths from older lucide). Use it only for social links; everything else stays lucide.
  - *Client copy.* About, vision and mission text is used as the client wrote it, with only typos fixed. copy-lint hits on it are waived in `.taste-skill/waivers.json` as client-supplied.
  - *Certificates.* "View, not download" means watermarked images of at most 1200px in a lightbox: no PDF or original-file link, no download button, no drag or context-menu save. Screenshots cannot be prevented; say so, never promise otherwise.
  - *Product pages.* Specs only. No price, MOQ or trade rows unless the client supplies them.
- **Home pour headings (user request 2026-12-09):**
  - *Pour.* On `/` only (inside `<PourScroll>`), section headings pour in letter by letter, scrubbed to scroll position: letters drop from below, stretched, and settle by the time the heading reaches 60% of the viewport. This replaces the "once, 400ms" heading reveal on the home page only. It uses transform and opacity only and the site's one easing curve. It is off under reduced motion, absent from prerendered HTML (`prerender.mjs` collapses `data-pour`), and screen readers hear the whole heading once.
  - *Source.* It is ported without GSAP from React Bits "Scroll Float" (MIT + Commons Clause, notice kept as a `/*! */` comment in `lib/pour.js`). React Bits 3D components were reviewed and none is used: Model Viewer needs three.js/r3f/drei (~250 KB gz) and a lift model we don't have, and the rest are orbs, glows, glass or particle fields banned by rule 2.
- **Prismic-inspired effects (user request 2026-12-09):** from prismic.io/blog's scroll-effects roundup, only two are used. (1) The home services chapters stack as sticky landings on desktop (pure CSS; focus scrolls a covered chapter clear). (2) The ShaftRail is the scroll-progress element. The other effects there break rule 2 or the reveal rule and are not used.
- **Splash and landing (user request 2026-12-09, junni.co.jp as inspiration only):**
  - *Splash.* Moment 1 is a splash before the home page: brushed-steel doors with the wordmark across the seam and a hall indicator ticking 4 → G one floor at a time, with one of the four services appearing under the wordmark at each floor; then the doors part. It lasts about 8s (the user asked for at least 7–8 seconds, 2026-12-09); the timeline variables are at the top of `styles/intro.css`. The gate script, `<template>` and controller are inline in `index.html`, so the doors are in the first paint and play on CSS alone. It runs on `/` once per session, never under reduced motion or in automated browsers (tests opt in with `sessionStorage['ll-intro-allow']`), and is skippable by button, Esc or click; once the doors have mostly parted, clicks pass through to the landing. It fires `ll:intro-end`, and the slider waits for it via `useIntroPlaying`.
  - *Landing.* The hero is a wall of square lobby panels (`HeroSlider`), with photographs and the copy set on the panel grid. Nothing is taken from junni.co.jp except the idea of a tiled grid, a large wordmark and a counting loader. Each slide shows one stock photograph (rule 9): the user asked for the service slide's four brochure machines to become one picture and for a calmer first slide (2026-12-09).
  - *Finish tiles.* The five single tiles around the slide each show a finish from the brochure and turn over on hover to another finish of the same part, like a sample board (user request 2026-12-09). The turn is a 3D rotation (transform only, the floor-travel duration and the site easing) and is the one hover beyond the rule-2 list. The tiles are decorative (`aria-hidden`). Only hover-capable pointers see the back: touch screens show the front and never load the backs, and under reduced motion the tile swaps without turning.
- **Mikowski skill:** not installed (checked 2026-12-04). Do not claim to use it.

## Coding standards
- Function components and hooks only. Props are documented with JSDoc where non-obvious; PropTypes are not used.
- Components stay small and presentational. Data comes from `data/` and `config/`, never hard-coded in JSX.
- CSS uses tokens only (a grep check finds no raw hex outside tokens.css), logical properties and named transitions.
- Copy: sentence case, plain and specific, no trailing periods on headings/buttons/labels; buttons are verb + object ("Request a quote").
- A new route registers in `router.jsx`, `floors.js`, nav/footer (if public), the prerender list and the sitemap.
- Commit per completed checklist group; messages say what and why.

## Definition of done
- Renders at 390 / 768 / 1024 / 1440, with no overflow at 320.
- Keyboard-only walkthrough passes; axe shows zero serious/critical issues.
- Every link and form works in `npm run preview`; Playwright spec added.
- unslop checklist passes; copy-lint is clean or waivers are justified.
- plan.md is updated honestly.
