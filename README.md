# RadarSeq Website — Next.js

Same design, structure, content, photos and graphs as the approved HTML version.
Technology: Next.js, React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS,
Framer Motion, GSAP, Three.js and React Three Fiber.

## Run in VS Code
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build (static export for GitHub Pages)
```bash
npm run build
```
Output is in `out/`. Pushing to `main` automatically builds and deploys the site
to GitHub Pages at https://dyavathiabhinandan.github.io/radarseqfinal/.

## Structure
- `app/page.tsx` — React page (header, nav, logo, search, footer — same as before)
- `app/layout.tsx` — metadata, fonts, favicon
- `app/globals.css` — Tailwind + original RadarSeq design system (unchanged)
- `lib/site.ts` — all views/sections/graphs/dashboard (ported 1:1)
- `components/RadarSweep.tsx` — Three.js / React Three Fiber logo sweep animation
- `public/images/original/` — original photos (hero, solutions, team, events)

## Invisible improvements (final)
Design, pages, layout, content, photos, graphs and logo were NOT changed
(`app/globals.css` is byte-identical). Only under-the-hood improvements:
faster loading (image recompression, lazy/async images, hero preload,
Three.js + GSAP code-split), SEO (meta/OG/Twitter/canonical/JSON-LD,
robots.txt, sitemap.xml, web manifest), accessibility (aria attributes,
focus return, reduced-motion, form aria-invalid + focus), contact-form
validation with mailto + copy fallback (static site — no server).
