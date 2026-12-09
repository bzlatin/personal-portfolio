# bzlatin.dev

Personal portfolio of Ben Zlatin. Next.js 16 (App Router), React 19, TypeScript, plain CSS. No UI or animation libraries.

## Run

```bash
npm install
npm run dev
```

```bash
npm run lint && npm run build && npm start
```

## Where things live

| Path | What |
| --- | --- |
| `src/data/site.ts` | Name, links, roles, measured results, skills |
| `src/data/projects.ts` | Every project and its case-study content |
| `src/components/hero.tsx`, `portrait-field.tsx` | The digit portrait (canvas) and hero |
| `src/components/stories.tsx` | Tended and Push / Pull scroll stories |
| `src/components/home-sections.tsx` | Statement, results, experience, archive, about, contact |
| `src/app/projects/[slug]/page.tsx` | Case-study template |
| `src/app/globals.css` | All styles and motion tokens |
| `public/art/portrait-data.png` | Portrait as data: blue = luminance, green = matte |

## Motion

Scroll effects are CSS driven by one custom property per section (`--p`, written by `ScrollVar`; the hero writes `--s`). Pinned layouts apply only under `html.motion`, which is set when the visitor has not asked for reduced motion, so reduced-motion and no-JavaScript visitors get the finished, un-pinned page.

## Verify

`scripts/verify.mjs` checks overflow at six widths, console errors, axe (WCAG 2.2 AA), web vitals, keyboard and reduced-motion behaviour against a running build. It uses Playwright and axe from outside the project:

```bash
PLAYWRIGHT_MODULE=/abs/path/playwright AXE_MODULE=/abs/path/@axe-core/playwright BASE_URL=http://localhost:3000 node scripts/verify.mjs
```

`scripts/shoot.mjs` and `scripts/sheet.sh` take screenshots and contact sheets into `.impeccable/review/`.

## Notes

- Design system: `DESIGN.md`. Product context: `PRODUCT.md`. Image prompts for optional assets: `ASSET_PROMPTS.md`.
- If the repo sits in an iCloud-synced folder, keep `node_modules` and `.next` as symlinks to `*.nosync` directories or the dev server stalls.
