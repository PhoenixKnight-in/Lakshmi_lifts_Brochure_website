# Lakshmi Lifts — implementation plan

Status: `[ ]` todo · `[~]` in progress · `[x]` done and verified in a browser. Never tick unverified work.
Stack: Vite + React 19 (JSX) + React Router 7 + CSS tokens. Rules: CLAUDE.md.
Sequence: Pass 1 → Pass 2 → **Client change round 1 (§4b)** → Pass 3 → Pass 4 (passes fixed by the user; round 1 inserted 2026-12-08 from the client's change document).

## 1. Reference inventory (vistaelevators.com, audited 2026-12-04)

| Reference page | Sections / features | Our route and treatment |
|---|---|---|
| Home | 3-slide hero (CTA → 404), values strip, about intro + ISO/CEIG badges, 3 stats, 4 product cards, modernization banner with before/after, 4 service cards (dead links), 4 features, 6 testimonials, 24 client logos (marquee), 4 latest articles, "We serve across" towns, closing CTA | `/` — single hero behind the doors (no slider), intro + credentials, stats, product floors, modernization teaser with live before/after, service chapters (real anchors), why-us, testimonials (editorial, no carousel), client wall (static), journal teaser, coverage, quote CTA |
| About | intro + CEIG/ISO, years, stats, 24×7 service, mission, vision, 6 values | `/about` — story, milestones, credentials, stats, mission/vision, values, 24×7 promise |
| Products (no landing) | dropdown only | `/elevators` — **new hub** comparing the 4 types |
| Passenger | intro, bullets, 6 feature tiles, gallery, spec table (persons, kg, well W×D, cabin W×D, entrance, speed), machine types (geared/gearless/hydraulic) | `/elevators/passenger` |
| Goods | same; 500–5000 kg range, no table | `/elevators/goods` |
| Stretcher | same; spec table (load, well, cabin, entrance) | `/elevators/stretcher` |
| Home lifts | same; MRL / hydraulic / belt drive | `/elevators/home` |
| Designs | 22 options: cabins 4, manual doors 3, auto doors 7, control panels 3, LOP/COP 3, false ceilings 2 | `/designs` — filter + lightbox + "add to quote" |
| Services | 4 sections × 4 items: Design & Manufacturing, Sales & Installation, Service & Maintenance, Repair & Modernization | `/services` with anchors `#design-manufacturing` `#sales-installation` `#maintenance` `#repair`, process timeline, AMC plans |
| Modernization | problem line, before/after pair | `/modernization` — draggable/keyboard before/after, upgrade list, process, CTA |
| Blogs + article | 8 cards; article with call/WhatsApp/consult CTA and back link | `/journal` (category filter), `/journal/:slug` (TOC, related, CTA, back link) |
| Contact | details, enquiry form (name, phone +91, email, requirement, message), 3 offices, find-us, serve-across, success modal | `/contact` — details, offices + directions links, enquiry form, coverage |
| (none) | quote = contact | `/quote` — **dedicated 3-step quote form** |
| (none) | towns as plain text | `/service-areas` — coverage page |
| Global | top bar, header call + quote, footer columns, floating WhatsApp + call, back-to-top | Header + FloorIndicator, Elevators mega-menu, full-screen mobile menu, footer, floating actions (WhatsApp, call, quote), back-to-top |
| Added | — | `*` 404 ("This floor isn't in the building"), `/privacy`, `/credits` |

Requirement options: Passenger, Goods, Stretcher, Hydraulic, MRL, Home lift, Maintenance (AMC), Modernization, Other.

## 2. Floor map
> Superseded by the round 1 floor map in §4b once group C lands (Designs, Modernization and Journal floors removed; Certificates and Brochure added). Kept below as the Pass 2 record.

| Floor | Route | Label |
|---|---|---|
| G | `/` | Lobby |
| 1 | `/about` | About |
| 2 (2A–2D) | `/elevators`, `/elevators/passenger|goods|stretcher|home` | Elevators |
| 3 | `/designs` | Designs |
| 4 | `/services` | Services |
| 5 | `/modernization` | Modernization |
| 6 | `/journal`, `/journal/:slug` | Journal |
| 7 | `/service-areas` | Coverage |
| 8 | `/contact`, `/quote` | Contact |
| B1 | 404, `/privacy`, `/credits` | Service floor |

Travel direction = sign(target − current); duration grows with distance, capped at 800ms.

## 3. Pass 1 — Architecture, creative direction, homepage
### 1.0 Foundations *(deps: approval)*
- [x] `git init`, `.gitignore`, `.env.example`; Vite 8 + React 19 (JS); React Router 7; lucide-react; @fontsource (Newsreader, Instrument Sans, IBM Plex Mono); vite-imagetools
  - [ ] First commit — **blocked**: git has no author identity on this machine (`git config user.name/user.email` needed). CLAUDE.md and plan.md are staged.
- [x] ESLint 9 (react, hooks, jsx-a11y) + Prettier; Vitest + Testing Library; Playwright + axe; linkinator installed (first run in Pass 2)
- [x] npm scripts (dev/build/preview/lint/test/e2e/links/contrast/demo-report/qa); `scripts/shots.mjs` for screenshots
- **Accept:** `npm run build && npm run preview` serves the app; lint clean; one e2e smoke passes.
### 1.1 Creative direction and design system *(deps: 1.0)*
- [x] `tokens.css`, `base.css`, `type.css`; `scripts/contrast.mjs` passes all 18 pairs (`--ink-2` darkened to #424A41 to reach 7:1 on the alt ground)
- [x] UI built in Pass 1: Button, TextLink, Section + SectionHead (floor marker, muted run-on), Photo, Seo, Demo (placeholder marker, `?demo=1`), PageHead, BeforeAfter
- [x] UI built in Pass 2: Card, SpecTable, Field/Choices/ErrorSummary (native select and textarea styled through Field), Dialog + Lightbox (see §4)
- [x] Logo: Newsreader wordmark + door-leaf mark (SVG) + favicon — placeholder identity until the client supplies a logo
- [ ] Dev-only `/styleguide` route showing tokens and components — not built; deferred to Pass 4 review
- [ ] Register palette with taste `start.mjs brand` — deferred to Pass 4 (gate run); type pairing kept as Newsreader / Instrument Sans / IBM Plex Mono
- **Accept:** styleguide correct at 390/768/1440; no raw hex outside tokens; every control keyboard reachable with visible focus.
- Status: tokens, contrast and keyboard focus verified; styleguide outstanding.
### 1.2 Content model *(deps: 1.0)*
- [x] `site.js` (all facts, DEMO-flagged), `floors.js`, `data/*`: elevators (4, demo spec tables), designs (23 options in 6 groups), services, process, AMC plans (demo), 4 demo posts, 4 demo testimonials, 8 demo client names, 8 towns, faqs, values, milestones (demo)
- [x] 22 stand-in photographs from Wikimedia Commons (searched and fetched with taste `photos.mjs`, reviewed on contact sheets), slot-named in `src/assets/photos`, credited in `credits.js` and on `/credits`
- [x] `demo-report.mjs` (currently lists 50 placeholder fields + 22 stand-in photographs)
- **Accept:** demo-report lists exactly the items in §7.
### 1.3 App shell *(deps: 1.1, 1.2)*
- [x] Router with lazy routes + RootLayout; Header with FloorIndicator, Elevators disclosure menu, MobileMenu (`<dialog>`: focus trap, Esc); Footer; FloatingActions (desktop stack / phone bar); skip link; back-to-top; 404 ("This floor isn’t in the building"); `/credits`
- [x] Every Pass 2 route answers with a working temporary page (`src/pages/stub/*`): real h1, metadata, quote CTA, related links — replaced in Pass 2
- [x] Focus to h1 + scroll restoration on route change (StrictMode-safe)
- **Accept:** every nav/footer link resolves (stub pages allowed only for Pass 2 routes, each showing its title and floor, no dead links).
### 1.4 Homepage *(deps: 1.3)*
- [x] Hero: h1 names category + Coimbatore, lead, "Request a quote" + "See the elevators", credentials line; photograph set inside a steel landing entrance with hall lantern (the frame the Pass 3 doors close in)
- [x] Intro + credentials; figures band (demo); product directory board 2A–2D with photo stage; modernization with a working before/after slider (keyboard + pointer); service chapters → `/services#…`; why-us; testimonials + client wall (demo); journal teaser; coverage board; closing quote CTA
- [x] `<Seo>` + LocalBusiness JSON-LD (demo phone/email/address left out until confirmed)
- **Accept:** unslop checklist on `/`; screenshots 390/768/1440 reviewed; axe clean; all CTAs land.
- Status: verified 2026-12-04 on the production build — screenshots at 1440 and 390 reviewed (768 reviewed in 1.5), no console errors, no horizontal overflow, axe zero serious/critical on desktop and mobile, every internal link on `/` lands on a real page, taste copy-lint 0 FAIL (1 WARN: figures strip uses demo numbers, kept until the client confirms them). Full `/unslop` audit is Pass 4.
### 1.5 Responsive gate before Pass 2 *(requested by the user, 2026-12-04)*
- [x] `scripts/responsive-audit.mjs` (`npm run responsive`, against preview): 11 viewports (320×568, 375, 390, 430, 844×390 landscape, 768, 820, 1024, 1280, 1440, 1920) × every route; checks horizontal overflow, tap targets <44px, text <12px, fixed elements covering >20% of the screen
- [x] Fixed: 8px header overflow at 320 (tighter gaps ≤400px); header nav links, small buttons, mega-menu "All" link and footer links raised to 44px; credit links treated as inline text links with a larger hit area; hero switches to equal columns at 901–1200px (headline no longer breaks into five lines at 1024); floating actions become the bottom bar wherever the header collapses to the menu (≤1100px) so they no longer cover content on tablets, slimmer stack (56px, 16px inset) on desktop
- Status: audit reports no issues on all 18 routes; screenshots at 320, 768, 1024, 1280 reviewed; lint, unit (3) and e2e (16 + 2 skipped) green. Pass 2 pages are added to the audit as they land; the full walk stays a Pass 3 acceptance item.

## 4. Pass 2 — Remaining pages and product details *(deps: Pass 1)*
- [x] Shared UI: `Card` (one recipe, `feature` variant), `SpecTable` (own focusable scroll region, sticky first column, highlighted row), `Faq` (native details), `Dialog` (native `<dialog>`), `Breadcrumbs`, `Field`/`Choices`/`ErrorSummary`/`Honeypot`; blocks `QuoteCta`, `Figures`, `Offices`, `ShaftDrawing`, `Gallery` + `Lightbox`, `DesignSwatch`, `CoverageMap`, `FormOutcome` (home page now uses QuoteCta, Figures and Card too)
- [x] `/elevators` hub: four types in alternating rows (photo, code, capacity, speed, drives), comparison table, FAQs, CTA
- [x] `ElevatorDetail` template → 4 routes: breadcrumbs, quote CTA prefilled `?type=`, overview + uses + key figures, features, **shaft-plan SVG drawn from spec data beside the spec table** (drawn row highlighted), drives with explanations, gallery + keyboard lightbox, finishes linking to `/designs#id`, FAQs, other lifts, BreadcrumbList JSON-LD
- [x] `/designs`: group filter (`aria-pressed`, URL hash), 23 options, drawn samples (material + line drawing, labelled "Drawn sample") where no photo exists, `<dialog>` lightbox (arrows, Esc), multi-select "Add to quote" → `/quote?design=a,b`
- [x] `/services`: jump links, 4 anchored chapters (`#design-manufacturing` `#sales-installation` `#maintenance` `#repair`), 6-step process, AMC plans (demo), FAQs, CTA
- [x] `/modernization`: before/after slider, signs, six upgrades, staged process, link to the article, CTA prefilled `?type=modernization`
- [x] `/about`: story (demo), figures, milestones (demo), credentials (demo), mission/vision (demo), values, service line, CTA
- [x] `/journal` (category filter with URL hash, lead article + grid) + `/journal/:slug` (breadcrumbs, reading time, TOC, call/WhatsApp/quote box, back link, related, Article + BreadcrumbList JSON-LD)
- [x] `/service-areas`: schematic map placed from town coordinates with 50/100 km rings, towns with distance and response notes (demo), offices, CTA
- [x] `/contact`: phone, service line, WhatsApp, email, hours (demo), enquiry form, offices with directions links, coverage
- [x] `/quote`: 3 steps (lift → site → details) with progress stops, focus to step heading, per-step validation, review with "Change" links, prefill from `?type=` and `?design=`, draft kept in sessionStorage
- [x] `useForm` + `lib/validation.js` + `lib/web3forms.js`: inline errors (`aria-invalid`, `aria-describedby`), focused error summary with links, honeypot, submit lock, 15s timeout, sent / failed (retry + alternatives, answers kept) states; **no key → WhatsApp/email hand-off with the answers prefilled, never a fake success**
- [x] `/privacy` (describes what the site actually does; demo until reviewed), `/credits`
- [x] SEO for every route (title, description, canonical, OG/Twitter); `scripts/prerender.mjs` renders 20 routes + `404.html` with Playwright, writes `sitemap.xml` and `robots.txt`; app keeps the prerendered HTML until the first route chunk loads, then replaces head tags; `public/_redirects` sends unknown URLs to `404.html` with a 404 status; `vite preview` mirrors static-host behaviour
- [x] Tests: `tests/e2e/pages.spec.js` (every route: 200, one h1, metadata, axe 0 serious/critical, no console errors; prerendered HTML without JS; no internal link reaches a missing page; designs filter/lightbox/add-to-quote; gallery lightbox; spec table scroll on phones; journal filter; article TOC + JSON-LD; quote prefill) and `tests/e2e/forms.spec.js` (errors + summary; phone rule; hand-off without key; mocked 200 → sent with payload checked; mocked 500 → retry; three-step quote with prefill and review; conditional email). Send-path tests run against a second build with a dummy key (`npm run build:e2e`, port 4174)
- **Accept:** linkinator zero broken; Playwright: forms (empty → errors; mocked 200 → success; mocked 500 → retry + alternatives), prefill from query, gallery/lightbox and slider by keyboard; axe clean on all routes; view-source of each prerendered route shows its h1 and meta.
- Status: verified 2026-12-04 on the production build — Playwright 87 passed (3 device-specific skips) on desktop and mobile; linkinator 362 links, 0 broken; `npm run responsive` no issues on 18 routes × 11 viewports (320–1920 + landscape); lint clean; Vitest 3 passed; contrast pairs pass; taste copy-lint 0 FAIL on all 21 prerendered pages (WARNs: footer credential strip and demo figures strip, numbered steps on real sequences). Screenshots reviewed at 1440 and 390 for every new page.
- Notes carried to later passes: shaft drawing labels are ~11px at 390 wide (Pass 4); taste `gate.mjs`/`perf.mjs`/`consistency.mjs` not yet run (Pass 4); Lighthouse not yet run (Pass 3 acceptance).

## 4b. Client change round 1 *(deps: Pass 2; before Pass 3)*
Source: `Doc_changes/Laskhmi Lift changes.docx` (text + 9 screenshots), reviewed 2026-12-08. References named by the client, for **layout/features only** (never their visuals, copy, images or code): royalelevator.in (home slider), mythrielevators.com (product grid), delfelevators.com product page (product detail).

**What the client asked for**
1. Home: 4-slide moving hero with text and "Contact us", like royalelevator.in.
2. Floating buttons: separate green WhatsApp and blue Call squares instead of the dark stack; add Instagram.
3. "Our products" directly below the hero: Home, Passenger, Hospital, Hydraulic, Goods, Commercial.
4. Product pages like delfelevators.com: thumbnail gallery, spec table, "Send inquiry", "Request a call back".
5. Remove the Designs, Journal and Modernization pages.
6. Before/after lift images on the Services repair section.
7. Certificates in the menu: viewable, not downloadable (files to follow).
8. Brochure download in the menu (file to follow).
9. Vision and mission section before contact.
10. Replace demo content: About copy, milestones, tagline, contact details.

**Decisions (user, 2026-12-08):** before/after → Services repair section only · vision/mission on Home **and** About · doors intro kept, opening onto slide 1 · product pages show specs only (no price, MOQ or trade rows until the client supplies them).

**Rule changes (client brief wins; recorded in CLAUDE.md)**
- Hero slider replaces "single hero, no slider": opacity cross-fade only, ~6s per slide (~4.5s from 2026-12-09, §4e), pause button (WCAG 2.2.2), plays by default, pauses only for keyboard focus on its controls (hover pause removed 2026-12-09), arrows + dots, keyboard; no autoplay under reduced motion.
- Floating buttons use solid brand colours (WhatsApp green, call blue, Instagram magenta; no gradient), shades chosen so the white icon passes 3:1; tokens in `tokens.css`, pairs in `contrast.mjs`; icons stay lucide.
- Client copy used as written, typos fixed only ("comfortable", "transportation"); copy-lint hits on it are waived as client-supplied.
- Certificates "not downloadable" = watermarked, reduced-resolution images only, no PDF/original link, no download button, no drag or context-menu save. Screenshots can't be prevented; the client is told so.

**Floor map after round 1**
| Floor | Route | Label |
|---|---|---|
| G | `/` | Lobby |
| 1 | `/about` | About |
| 2 (2A–2F) | `/elevators`, `/elevators/home·passenger·hospital·hydraulic·goods·commercial` | Products |
| 3 | `/services` | Services |
| 4 | `/certificates` | Certificates |
| 5 | `/brochure` | Brochure |
| 6 | `/service-areas` | Coverage |
| 7 | `/contact`, `/quote` | Contact |
| B1 | 404, `/privacy`, `/credits` | Service floor |

Header: About · Products ▾ · Services · Certificates · Brochure · Contact + "Request a quote" (URLs stay `/elevators/*`).
Redirects (`public/_redirects` + preview mirror): `/designs` → `/elevators`, `/modernization` → `/services#repair`, `/journal*` → `/`, `/elevators/stretcher` → `/elevators/hospital`.

### A. Docs
- [x] This section; §2, §5, §7, §9 updated; CLAUDE.md updated (layout, products, moments, rule changes)

### B. Real content and config
- [x] `site.js`: email lakshmiliftscbe@gmail.com; phones +91 73391 47773 (primary) and +91 73394 17773 (`phone2`, shown as "Or call", replaces `servicePhone`); WhatsApp = primary, still `demo` until the client confirms which number has WhatsApp; one office: Chinniyampalayam, Coimbatore, Tamil Nadu 641062 (demo Tiruppur branch removed; Tiruppur stays a service town); `demo` cleared on phones, email, office
- [x] `socials`: Instagram, Facebook, Twitter (replaces LinkedIn), URLs demo until supplied. *Deviation:* Gmail is not a social entry, since the email address is already listed in the footer and on Contact
- [x] `stats` → 50 happy customers, 100% satisfied customers; demo figures removed. *Deviation:* the short SEO tagline is kept; the client's "We provide quality products and services…" statement is `site.promise`, shown beside the figures
- [x] `data/about.js`: story "We are Lakshmi Lifts", `expertise` (4), `approach` (4), `purpose` (client vision and mission, not demo); `values` and `milestones` removed from `proof.js`, `differentiators` removed (Home uses `expertise`)
- [x] LocalBusiness JSON-LD carries phone, email, street/district, city, postcode (it adds each fact only once it is no longer demo)
- [x] `data/enquiry.js`: six types + Maintenance (AMC) + Repair or modernization + Something else

### C. Remove Designs, Journal, Modernization
- [x] Deleted `pages/designs|journal|modernization`, `data/designs.js`, `data/posts.js`, `data/modernization.js`, `DesignSwatch` (Lightbox kept; it now takes `{slot}` or `{node}` items)
- [x] Unhooked router, `floors.js` (renumbered; `navFloors` kept, NotFound uses it), `routes.mjs`, `demo-report.mjs`, Header links + panel link, Footer, ElevatorDetail Finishes, QuoteForm design picker / `?design=` (old drafts drop the key)
- [x] Home: modernization and journal sections removed
- [x] 301 redirects in `public/_redirects`, mirrored by router `redirect` loaders and the preview middleware; e2e-tested

### D. Six products and the product page
- [x] `elevators.js`: Home 2A, Passenger 2B, Hospital 2C (slug `hospital`), Hydraulic 2D, Goods 2E, Commercial 2F; `summarySpecs` (usage, material, drive type, power supply, safety devices, capacity, speed), demo; `faqs.js` keys updated
- [x] Photo slots `hospital` (renamed), `hydraulic`, `commercial`, `modernize-after`, `hero-home`, `hero-buildings`, `hero-service`. *Deviation:* these are copies of existing licensed stand-ins (credited from their source entry in `credits.js`), not new downloads; galleries reuse existing slots. They exist so the client can drop real photos in 1:1
- [x] `ElevatorDetail` top: breadcrumbs → `ProductGallery` (main image, thumbnail rail, prev/next, Lightbox; only the current photo loads) beside floor plate, name, summary, specification table, "Send an inquiry" (→ `/quote?type=`) and "Request a call back"
- [x] `CallbackDialog`: name, phone, optional time, consent, honeypot; `useForm` + `web3forms.js`; hand-off to WhatsApp/email without a key
- [x] Below: where used + features, sizes (shaft drawing + full spec table), drives, FAQs, other lifts (5), QuoteCta
- [x] Hub, header dropdown ("Compare all products"), footer and mobile menu list six; `/elevators` passes the responsive audit at 320–1920

### E. Home page
- [x] `HeroSlider` + `data/hero-slides.js`: 4 slides, each with "Contact us" and a slide-specific link (products, home lifts, passenger lifts, services); slide 1 priority image; carousel semantics, inactive slides `inert`; pause button, arrows (hidden ≤400px where pause + dots suffice), dots; plays by default (no hover pause; pauses only while a keyboard user is on its links or buttons, since route changes focus the h1 inside it); no autoplay under reduced motion; no figures in the hero (removed 2026-12-09 at the user's request; the figures band below stays)
- [x] Order: HeroSlider → Our products (G.01, six `Card`s) → Introduction → Figures → Services → Our expertise → Testimonials + clients (demo) → Coverage → Vision and mission → QuoteCta. Old `HomeHero`/`ProductDirectory` deleted
- [x] `VisionMission` (cream + forest panels) on Home (G.07) and About (1.05)

### F. Services
- [x] Repair chapter: `BeforeAfter` (`modernize-before` / `modernize-after`, demo-marked as stand-ins) + "Plan a repair or upgrade" → `/quote?type=modernization`

### G. About, Certificates, Brochure
- [x] About: PageHead → story → Figures → Our expertise → Our proactive approach → Licences (→ `/certificates`) → Vision and mission → Call us (both numbers) → QuoteCta
- [x] `/certificates`: `data/certificates.js` (3, demo); "Scan to follow" tiles until scans exist; `npm run certificates` (`scripts/watermark-certificates.mjs`, sharp) turns `certificates-src/` (git-ignored) into watermarked ≤1200px WebP in `src/assets/certificates/`; images open in the Lightbox, no drag, no context menu, no file link; the page says copies can be asked for
- [x] `/brochure`: the client's PDF (2026-12-09). Cover is page 1 of the PDF, contents list follows its sections, "PDF, 8 pages, 740 KB" line, "Download the brochure" (`download` with a friendly file name) + "Open it in your browser". If `site.brochure.file` is ever emptied, "Ask for it on WhatsApp" / "Ask by email" returns instead of a dead link
- [x] Both routes in router, floors (4, 5), `routes.mjs`, header, mobile menu, footer, sitemap

### H. Floating actions
- [x] Separate 64px tiles in `--brand-whatsapp` / `--brand-call` / `--brand-instagram` (white label ≥4.9:1, in `contrast.mjs`); ≤1100px coloured bottom bar, + coral Quote ≤640px; hidden on `/quote` and `/contact`; footer socials use `BrandIcon` (lucide 1.x has no brand glyphs)

### I. Tests and QA
- [x] `pages.spec.js` (designs/journal tests dropped; redirects; product gallery; spec table; inquiry prefill; call back hand-off + mocked send; certificates view-only; brochure; floating actions), `home.spec.js` (products menu, mobile menu → Certificates, products below hero, vision/mission position, slider arrows/dots/pause/reduced motion, before/after on `/services`), `floors.test.js`, `forms.spec.js` (design prefill removed)
- [x] Results 2026-12-09: lint + Prettier clean; contrast all pass; unit 4/4; build 17 routes; e2e 105 passed, 3 skipped (device-specific), axe 0 serious/critical on every route, desktop + mobile; linkinator 342 links, 0 broken; `npm run responsive` no issues (fixed: tile labels 11→12px, slider dots 44px, 320px control overflow); demo-report lists §7 items (49 fields + 28 stand-in photos); screenshots at 1440, 768 and 390 reviewed (fixed: product photo 4:3 when stacked ≤900px; compact certificate placeholders; hero height leaves room for the phone bar)
- [ ] Not yet run: taste copy-lint on client copy (waivers recorded in `.taste-skill/waivers.json` ahead of it)

### 4c. Home pour headings *(user request 2026-12-09)*
- [x] React Bits reviewed for 3D components (none suits: see CLAUDE.md) and a scroll effect; Scroll Float ported to `lib/pour.js` (no GSAP, one shared scroll listener, site easing) + `ui/PourText.jsx` (`<PourScroll>` context on `/` only; used by `SectionHead` and `QuoteCta` titles and run-ons)
- [x] Tests: `tests/unit/pour.test.js` (easing, progress, letter states); `home.spec.js` "pour headings" (scroll mid → unpoured letters, scroll up → all at rest; reduced motion plain; prerendered HTML has no split letters)
- [x] Effects adopted from prismic.io/blog's CSS scroll-effects roundup (user request 2026-12-09), only the two that fit the direction: **stacked service chapters** on `/` (≥901px: pure CSS sticky landings, each leaving its number and title showing; heading and photo pinned beside them when the viewport is ≥800px tall; keyboard focus scrolls the focused chapter clear of the stack, WCAG 2.4.11) and the **ShaftRail** (see §5). Not adopted: shrinking header, parallax, zoom/blur, scroll-snap, highlight-on-scroll, per-element fade-ins, glow/pulse/bounce (rule 2 and the reveal rule)
- [x] Tests: `home.spec.js` "stacked services and shaft rail" (sticky chapters, every focused chapter link unobscured; rail visible ≥1024 with 7 ticks, car travels, all ticks reached at the foot; hidden on mobile)
- Status (effects): verified 2026-12-09: screenshots at 1440×900, 1280×720, 1024×768 mid-stack, settled and with keyboard focus, `/about` rail reviewed; home + pages e2e 106 passed (4 device skips); forms e2e 14 passed; unit 8 passed; `npm run responsive` no issues; contrast passes
- Status: verified 2026-12-09 on the production build: screenshots mid-pour and at rest at 1440 and 390 reviewed; 9 headings pour, all at rest above 60% of the viewport, no console errors; home + pages e2e 97 passed (3 device skips) + 6 new; `npm run responsive` no issues; initial JS 128 KB gz (budget 130).

### 4d. Brochure photographs, credits removed, junni-inspired landing and splash *(user request 2026-12-09)*
- [x] Photographs: 33 slots copied from the brochure PDF as the embedded JPEG bytes (no re-encode), each recorded with its page in `data/photo-sources.js`; all 28 Wikimedia stand-ins removed. Skipped on purpose: the p8 sky-deck photo (not a lift), a p5 handrail carrying a supplier watermark, the numbered floor-layer diagram and PNG renders
- [x] Product galleries, service chapters (four-tile `TileMosaic` each, repair before/after `door-swing` → `door-painted-auto`), home services and expertise mosaics, About, mega-menu and hero all use brochure slots. Small sources handled with mosaics, narrower frames, a lightbox height cap and a srcset de-duplication in `lib/photos.js`
- [x] `/credits` page, `credits.js`, its route, prerender entry, footer link and product-page link removed; `/credits` now lands on the 404 page
- [x] Landing: `HeroSlider` rebuilt as a wall of lobby panels (48 decorative panels behind a 6×4 stage grid; square panels four across at ≤900px), with the slide photograph as a feature panel and five brochure detail tiles. The client's four slides, controls and autoplay rules are unchanged; slide copy now fades out before the next copy fades in
- [x] Splash (this is the Pass 3 doors intro, built now): see §5
- [x] Tests: `tests/unit/photos.test.js` (files ↔ `photo-sources.js` ↔ every slot the data names); `tests/e2e/splash.spec.js` (plays once and removes itself, Skip button, Esc, never on other routes or under reduced motion, `/credits` is a 404)
- Status: verified 2026-12-09 on the production build: lint clean; unit 10 passed; e2e 130 passed + 12 splash (4 device skips); `npm run responsive` no issues; linkinator 247 links, 0 broken; initial JS 128.4 KB gz (budget 130); splash and landing screenshots reviewed at 1440, 1024, 768, 390 and 320, no horizontal scroll at 320.
- Open: brochure images are 152–631px wide, so they look soft above about 2× their size; the client should send the originals and confirm they may publish the supplier/catalogue pictures online (§7).

### 4e. Landing tweaks and stock photographs on the home page *(user requests 2026-12-09)*
- [x] Slides advance every 4.5s (was 6s); the old copy still fades out before the new copy fades in
- [x] Finish tiles: the five single hero tiles turn over on hover to a second finish of the same part (ceiling medallion → sunburst, steel door → glass door, brass handrail → steel, floor inlay → marble, ceiling lights → lattice; three new brochure slots from page 5). Hover-capable pointers only: touch screens show the front and never load the backs; under reduced motion the tile swaps without turning
- [x] Splash lengthened to about 8s: the indicator ticks 4 → G one floor every 1.25s while the four services appear one per floor, then the doors part over 1.6s. Fixed on the way: the wordmark's own `animationend` bubbled up to the door leaf and could end the splash after 0.8s; clicks now pass through to the landing once the doors have mostly parted
- [x] Stock photographs allowed on the home page (user): four from Unsplash under the Unsplash License (no credit needed; photographer and page recorded in `photo-sources.js` and listed by `demo-report`). Slides 1–3 (`capsule-lifts`, `home-lift-wood`, `atrium-glass-lifts`) and the introduction (`lobby-wood`, under the heading beside the story). Chosen with no logos or recognisable faces, and never captioned as the client's installations
- [x] Tests: `tests/e2e/landing.spec.js` (4.5s interval on a mocked clock; a tile turns on hover and back when the pointer leaves; touch screens never show or load the backs); `splash.spec.js` checks that the splash lasts over 7.5s; `photos.test.js` covers tile fronts, backs and stock entries
- Status: verified 2026-12-09 on the production build: lint clean; unit 10 passed; e2e 134 passed (6 device skips); `npm run responsive` no issues; linkinator 322 links, 0 broken; splash measured at 8.1s (390) and 8.5s (1440); splash frames, all four slides, a tile turning and the introduction reviewed at 1440, 1024, 768, 390 and 320, no horizontal scroll; initial JS 129.6 KB gz (budget 130).
- Resolved in §4f: 0.4 KB gz of JS budget was left because the photo URL map shipped in the entry chunk (the home page was the one page bundled into the entry, and the header's mega menu used `<Photo>`).

### 4f. Home photographs restored, testimonials rise in, one photo per slide, AMC section removed *(user requests 2026-12-09)*
- [x] Services and "Our expertise" on `/` show the photographs from before the brochure change again, one each (`installation`, `car-top`, Wikimedia Commons), in place of the 2 × 2 brochure mosaics. Their licences (CC BY 2.0, CC BY-SA 3.0) need attribution, so a one-line credit (title, author, licence, with links) sits under each (`<PhotoCredit>`, records in `data/photo-credits.js`, also listed in `photo-sources.js` and by `demo-report`); still no credits page (user's choice)
- [x] Testimonials: the three short quotes rise into place one after another when the list scrolls into view, once, and their rules draw across (`useRiseIn`; never armed when already on screen, under reduced motion or without JS; prerender strips `data-rise`)
- [x] Slide 4 (maintenance) shows one photograph instead of four brochure machines: `maintenance-testing` (Unsplash, Toolmash Expo: gloved hands testing a control panel's contactors). Slide 1's `capsule-lifts` (removed) became `lobby-steel-doors` (Unsplash, Izhak Agency: two stainless lift entrances in a stone-clad lobby). The slider's four-photo mode is removed
- [x] Services page: the "Annual maintenance contracts" section (demo Essential/Comprehensive plans, 3.06) removed at the user's request; FAQs are now 3.06. The quote form keeps its "Maintenance contract (AMC)" enquiry type
- [x] JS budget: the home page is lazy-loaded like every other route and the header's menu photo is imported on its own through `<Picture>`, so the photo table left the entry chunk: entry 115.6 KB gz (was 129.6). The home page's own chunks (about 13 KB gz with the photo table) are preloaded from its prerendered HTML by Vite's preload links; everything `/` loads up front is about 133 KB gz, other pages about 128 KB
- [x] Tests: `home.spec.js` (rise-in armed, then at rest, once only; reduced motion; no `data-rise` in prerendered HTML; credit lines with Wikimedia and licence links; one photograph per slide); `photos.test.js` (every photo's origin, with the full credit where the licence asks for one); axe now runs after entrances settle (`tests/e2e/helpers.js`), because axe scrolls the quotes into view and would otherwise measure them mid-fade
- Status: verified 2026-12-09 on the production build: lint clean; unit 11 passed; e2e 144 passed (6 device skips); `npm run responsive` no issues; linkinator 384 links, 0 broken; contrast pairs pass; slides 1 and 4, the services and expertise photos with their credits, and the testimonials mid-rise and at rest reviewed at 1440, 1024, 768, 390 and 320, no horizontal scroll, no console errors; initial JS 115.4 KB gz (budget 130).

## 5. Pass 3 — Animations, elevator transitions, responsive behaviour *(deps: Pass 2, round 1)*
- [x] Doors splash (built 2026-12-09, §4d): inline gate + `<template>` in `index.html`, `styles/intro.css`; brushed-steel leaves with the wordmark across the seam, indicator ticks 4 → G, doors part, splash removes itself (about 2.2s at first; about 8s from 2026-12-09, with a service shown at each floor, §4e); Skip button + Esc + click (fades out in 200ms); once per session on `/`; off under reduced motion, without JS and in automated browsers; hero DOM beneath, slider autoplay waits for `ll:intro-end` (`hooks/useIntroPlaying.js`). *Deviation:* no receding frame step; the doors part onto the landing directly
- [ ] Floor travel: `viewTransition` navigation, `data-travel` direction from `floors.js`, header + indicator excluded from the transition (`view-transition-name`), content slides vertically, indicator numerals roll through intermediate floors; ≤800ms; instant fallback
- [x] ShaftRail (≥1024, `aria-hidden`) with car marker and section ticks: `chrome/ShaftRail.jsx`, ticks from `data-floor` on every SectionHead, coral car moved by transform, reached ticks darken (landed early, §4c)
- [ ] Section-heading reveal (once, 400ms; home page headings use the pour, §4c) + hero entrance; micro-interactions (button step/press, link underline draw, card 2px lift, photo 1.03 zoom, menu fade-rise)
- [ ] Product image transitions: shared `view-transition-name` from home/hub card photo to detail hero
- [ ] Responsive walk 320/390/768/1024/1440 on every route; tap targets ≥44; mobile menu and floating actions never cover content
- [ ] `useReducedMotion` honoured everywhere
- **Accept:** Playwright: intro skippable, absent on revisit and with reduced motion; Home→Contact travels up, Contact→About travels down; no horizontal scroll at 320; Lighthouse mobile ≥90 perf / 100 a11y / 100 SEO on `/`, a product page, `/quote`; taste `perf.mjs` no FAIL; CLS < 0.05.

## 6. Pass 4 — /unslop the entire site *(deps: Pass 3)*
- [ ] Run `/unslop`: audit every route against signs.md → `docs/unslop-audit.md` (one line per sign, with location)
- [ ] Apply the nine passes site-wide in order, preserving the direction; re-render and compare
- [ ] Template check (swap the name: does it still fit? push copy/visual/signature harder)
- [ ] Taste `copy-lint`, `consistency.mjs`, `check.mjs`, `gate.mjs` — fix FAILs or record waivers with reasons
- [ ] Final `npm run qa` + screenshots at 5 widths
- **Accept:** audit list empty or each remaining item justified; qa green.

## 7. Client data needed (ask the user; demo values used until supplied)
Received 2026-12-08 (change document; applied in §4b group B):
- [x] Phones +91 73391 47773 and +91 73394 17773, email lakshmiliftscbe@gmail.com, address Chinniyampalayam, Coimbatore, Tamil Nadu 641062
- [x] Company story ("We Lakshmi Lifts", Our expertise, Our proactive approach), vision and mission wording
- [x] Figures: 50 happy customers, 100% satisfied customers; tagline

Still needed:
- [ ] Legal name, logo, brand mark; confirm domain (lakshmilifts.com?)
- [ ] Which number is on WhatsApp; office hours; Maps link for Chinniyampalayam
- [ ] Facebook, Instagram and Twitter profile URLs
- [ ] Certificate scans (ISO / CEIG / others) with numbers — for `/certificates`
- [x] Brochure PDF (received 2026-12-09, `Brochure/`): served at `/downloads/lakshmi-lifts-brochure.pdf`, cover rendered for `/brochure`. It also gives a street address (2/413-B, Krishna Gounder Nagar), the domain lakshmilifts.com and real dimension tables, not yet used on the site
- [ ] Spec values and photographs for all six types (Home, Passenger, Hospital, Hydraulic, Goods, Commercial); drive types offered
- [ ] Hero slide photographs (4); project photographs; before/after modernization pairs (until then all four slides and the home introduction use Unsplash stock photographs, §4e–4f; swapping them for the client's own installations is optional)
- [ ] Original, full-size files of the brochure photographs (the PDF holds 152–631px copies), and confirmation that the supplier/catalogue pictures in the brochure may be published on the website
- [ ] Testimonials and client names/logos (with permission), or OK to keep the demo ones until launch
- [ ] Service towns, warranty terms (AMC plans are no longer shown, §4f)
- [ ] Privacy notice review and the responsible person's details
- [ ] Web3Forms key and receiving email; hosting target

## 8. Launch readiness *(deps: Pass 4 + §7)*
- [ ] `demo-report` prints nothing; full-size photos in slots; image rights confirmed
- [ ] Env set; canonical URL; deploy
- **Accept:** `npm run qa` green on the production build.

## 9. Decisions log
- 2026-12-04 JS budget revised from 90 KB to 130 KB gz initial: React 19 + React Router 7 alone are ~95 KB gz; current entry chunk is 123 KB gz.
- 2026-12-04 Pass 1 headings: only the closing CTA keeps the "X. Y" two-sentence form (taste copy-lint budget of one per page).
- 2026-12-04 Region Coimbatore, TN · Forms Web3Forms · Demo data for design, flagged, real data requested.
- 2026-12-04 Stack: Vite + React 19 plain JS + React Router 7; View Transitions API for floor travel; Playwright prerender for SEO.
- 2026-12-04 Sequence: 4 passes (user). Mikowski skill not installed; unslop (primary) + taste-skill applied.
- 2026-12-08 Client change round 1 inserted before Pass 3 (§4b). Designs, Journal and Modernization removed; six product types; Certificates and Brochure floors added; floors renumbered.
- 2026-12-08 Before/after moves to Services repair only; vision and mission on Home and About; doors intro kept and opens onto the slider; product pages show specs only, no price or trade rows (user).
- 2026-12-09 Photographs come only from the client's brochure; stock stand-ins and the `/credits` page removed; home landing redesigned with junni.co.jp as inspiration only, plus a doors splash before the home page (user).
- 2026-12-09 Stock photographs allowed again on the home page only, under licences that need no credit (Unsplash License), recorded in `photo-sources.js`; still no `/credits` page. Slides every 4.5s; splash about 8s; the hero's finish tiles turn over on hover, the one exception to the hover rule (user).
- 2026-12-09 Home services and expertise photographs restored with an inline licence credit each (no credits page); the three short testimonials rise in on scroll, the one reveal exception; one stock photograph per hero slide; the Services page AMC plans section removed; the home page lazy-loaded so the photo table leaves the entry chunk (user).
- 2026-12-08 Rule changes for the client brief: hero slider (cross-fade, pausable), brand-coloured floating buttons, client copy kept as written, view-only watermarked certificates (see CLAUDE.md).
