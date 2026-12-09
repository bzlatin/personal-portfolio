# Portfolio redesign report

Branch `redesign/portfolio-v3`. Nothing is committed, pushed, merged or deployed.

## Direction

**Datamatics, softened by editorial type.** The site is black ink and warm paper that swap by section, set in Archivo (a variable sans whose width axis is animated) with Martian Mono reserved for metadata. Data is the ornament: your portrait is printed as digits where each digit is its own brightness, results are drawn as bars at true scale, and the footer is your name as a barcode. Colour appears only when the page enters a product: Tended's night green and hazel, Push / Pull's navy and green.

| Before | After |
| --- | --- |
| ![](docs/redesign/before-hero-1440.jpg) | ![](docs/redesign/after-hero-1440.jpg) |
| ![](docs/redesign/before-hero-390.jpg) | ![](docs/redesign/after-hero-390.jpg) |

## What was wrong with the original

- A slogan hero ("Thoughtful software. Real-world impact.") beside a decorative generative shape that said nothing about you.
- One accent green on charcoal everywhere, pill buttons, card grids: the default look of AI-built portfolios.
- Hello Tended was missing entirely; Push / Pull had the same weight as class projects.
- Positioning was stale: "Software Engineer" with no IDT detail, and student framing.
- Motion was fade-ups. Framer Motion and Tailwind were shipped for very little.

## What changed

- **Hero.** Live canvas portrait from your real headshot: about 5,900 cells, each a digit 0 to 9 whose font weight is its brightness. The pointer acts as a lens that resolves digits into halftone dots and leaves a decaying wake. On scroll, every digit counts down to zero, lifts and fades while the name compresses on its width axis; both follow an eased scroll value so wheel steps do not show. The name scales with window height as well as width. I prototyped a static cut-out version too; the live one is more distinctive and holds 60 fps, so it shipped. Reduced-motion visitors get a static render of the same portrait.
- **Statement and results.** A one-paragraph statement that inks in as you scroll, then five before/after measurements drawn to scale.
- **Tended** (new, the largest section). The stage opens out of the paper, a pinned four-step sequence stacks browser frames (marketing site, dashboard, request review, live request), then a load-time race where the bars fill in real time (9.7 s vs 1.2 s), the verified results, and the one-Worker architecture.
- **Push / Pull.** A different composition: three large numbers and a strip of seven phones that scrubs sideways as you scroll, then engineering notes.
- **Experience, earlier work, about, contact.** IDT leads with five résumé-backed points. Archive rows invert on hover. Contact is the email at full width.
- **Case studies.** One template at `/projects/[slug]`, themed per product, with galleries for Tended and Push / Pull. `/projects/tended` is new.
- **Plumbing.** Sitemap, robots, generated social image, new favicon, per-page metadata and canonicals, 404 page.
- **Removed.** Tailwind, PostCSS config, Framer Motion, old components, starter SVGs.

## Motion

No animation library. One custom property per section (`--p`) is written on scroll by a 40-line component; CSS does the rest with `clamp()` and `calc()`. The portrait is canvas 2D with a pre-rendered glyph atlas, capped at 2× pixel density, throttled to 20 fps when idle and paused off-screen. Tokens: `--ease-out` (.23, 1, .32, 1), `--ease-in-out` (.77, 0, .175, 1), durations 140 / 220 / 300 / 900 ms. Pressables scale to .97. Hovers are gated to fine pointers. Pinned layouts exist only when motion is allowed and the viewport is at least 900 px wide; there is no scroll hijacking.

## Review passes

1. **Creative direction.** Full-page contact sheets at 1440. Fixed: the Tended step copy and frames were out of sync, frames entered from too far away, the architecture rule broke when the grid wrapped.
2. **Motion and interaction.** Mid-scroll states, lens, invert, menu, hover. Added the step progress ticks, width-axis title on stage open, phone lift on hover; shortened UI transitions to 300 ms.
3. **Polish, accessibility, responsive.** Scripted run at 375, 390, 768, 1024, 1440, 1920, then an independent design review. Its fixes were applied: the name now crosses the lit portrait and inverts, the mobile name sits on clear ground, padded third stats were removed, display tracking was loosened where letters collided, and one results figure was changed to "24× faster".

## Results (production build, local)

| Check | Result |
| --- | --- |
| Horizontal overflow, 7 routes × 6 widths | none |
| Console errors | none |
| axe, WCAG 2.2 AA + best practice, 7 routes, mobile and desktop | 0 violations |
| LCP | 60 ms desktop, 176 ms mobile with 4× CPU throttle (local server, no network latency) |
| CLS | 0 |
| Scroll frame time over the whole page | 16.7 ms median and p95 on both |
| Home page transfer | 635 KB desktop, 444 KB mobile |
| Keyboard: skip link, menu, Escape, copy email | pass |
| Reduced motion: no pins, all text visible | pass |
| JavaScript off: all content present | pass |
| `tsc`, `eslint`, `next build` | clean, 13 static pages |

Lighthouse was not run (not installed); the numbers above are from Chrome via Playwright on localhost, so field LCP will be higher.

## Scores

| Criterion | Before | After |
| --- | --- | --- |
| First impression | 5 | 9 |
| Originality | 3 | 9 |
| Hero | 4 | 9 |
| Typography | 6 | 8 |
| Colour | 5 | 8 |
| Layout and rhythm | 6 | 8 |
| Motion | 4 | 8 |
| Featured project presentation | 4 | 8 |
| Content clarity | 6 | 8 |
| Professional positioning | 5 | 9 |
| Responsive | 7 | 8 |
| Accessibility | 7 | 9 |
| Performance | 7 | 9 |
| SEO and metadata | 5 | 8 |
| Code simplicity | 6 | 8 |

Where it falls short of a 10: the stories rely on screenshots rather than recorded product motion, the archive is type-only, the headshot's flat lighting limits the portrait's tonal range, and nothing has been tested on a physical phone or in Safari.

## Updated information

Associate Software Engineer at Innovative Defense Technologies (Aug 2026 to present) with five résumé-backed points; graduate framing (B.S. 2022 to 2026); IBM, SciTec, EmberQA; Tended founder (Oct 2026 to present); Push / Pull figures 1,770+ accounts and 3,480+ workouts; Push / Pull presented as iOS only; Arlington, VA.

## Decisions for you

- **Client name.** hellotended.com/examples already names your first client publicly, but the portfolio keeps it as "the first live migration". Say the word and I will name it and add the real before/after.
- **Résumé.** No PDF is published (yours carries a phone number). The link is a "Request my résumé" email. A web-safe PDF could be added.
- **IDT.** The program name and anything about classification are left out. Please read the five IDT points against what your employer allows.

## Remaining assets

See `ASSET_PROMPTS.md`: a better-lit headshot (highest impact), two story backdrops, four archive plates. All optional; nothing was generated.

## Skills and tools

Impeccable (context, doctor, new-work direction contract, craft floor, detector, finish reviewer, documenter), Emil Kowalski's design-engineering skill (easing, durations, press states, clip-path reveals, compositor-only animation), Playwright and axe for verification, macOS Vision for the portrait matte.

## Limitations

- Verified in Chrome only. Safari, Firefox and real touch devices are untested.
- Performance numbers are local.
- The repo lives in an iCloud-synced folder; `node_modules` and `.next` are symlinks to `.nosync` directories to keep the dev server from stalling.

## Run

```bash
npm install
npm run dev
```
