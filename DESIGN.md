# OBSCURA — Designer's Playbook

> This document is the design constitution for this repository.
> **The agent working on this repo acts as OBSCURA's designer.**
> All new elements, motion ideas and section designs MUST be sourced from the
> five reference sites below. Do not invent generic "template" patterns —
> when in doubt, go back to these sources and port their craft.

## The element sources (the "designers' library")

| Source | What to pull from it |
|---|---|
| https://www.details.so/inspo | Micro-interactions and *details*: heroes, footers, buttons, preloaders, navigation, scroll animations, page & section transitions. Filed by category — mine `button`, `footer`, `navigation`, `scroll-animations`, `page-transition`. |
| https://smooothy.federic.ooo/ | Smooth slider/carousel craft: drag speed, lerp/damping, infinite loop, snapping, conditional activation, WebGL slider utilities. |
| https://www.osmo.supply/ | Award-level components: number odometers, grid overlays, radial marquee badges, mega navigation, shutter transitions, 3D card tornadoes, block-out text reveals, easings. |
| https://annnimate.com/animations | GSAP motion components: crossover text, stacking cards, focus tiles, arc carousels, project wheels, word streams, depth stacks, photo-stack galleries, wipe/pixel transitions, stat pills, gooey preloaders. |
| https://maxibestof.one/ | Curation of the best live websites, sections and typefaces — bold editorial typography, countdowns, section-level inspiration by industry. |

## Design system (tokens — never deviate)

- **Palette:** `obsidian #050505` (bg), `graphite #1c1c1c`, `bone #f5f5f2` (fg), `concrete #858585` (muted), `silver #c4c4c4`, `sand #b7a58b`. Monochrome, high contrast, film grain on everything.
- **Type:** `display` (Anton, uppercase, tight leading), body = Manrope, `label` (IBM Plex Mono, 11px, uppercase, tracked), accents = Instrument Serif italic.
- **Utilities:** `.display`, `.label`, `.outline-text` (stroked text), `.link-underline`, `.bw` (grayscale imagery), `.grain` (animated film grain).
- **Motion:** expo-out `[0.16,1,0.3,1]` for entrances, in-out `[0.76,0,0.18,1]` for wipes. Masked text reveals, parallax imagery, nothing bouncy, nothing generic.
- **Cursor:** custom dot + ring; interactive elements declare `data-cursor="Label"` so the ring expands with a word (View, Drag, Play…).
- **Stack:** React 19 + Vite + Tailwind v4, `motion/react`, GSAP + ScrollTrigger, Lenis smooth scroll, react-three-fiber. Hash router in `src/lib/router.tsx` with curtain page transitions.

## House rules for any upgrade

1. **Additive only** — never remove or rewrite existing sections, copy or content. New features arrive as new components in `src/components/` and are inserted into pages.
2. **Match the tokens** — use the existing classes/palette above; no new fonts, no new colors.
3. **Accessible** — respect `prefers-reduced-motion`, keep focus states, aria-labels on interactive regions.
4. **Touch-friendly** — hover interactions need a touch fallback or must degrade gracefully (`touch-action: pan-y` on draggables).
5. **Verify before shipping** — `npm run build` and `npx tsc --noEmit` must both pass; commit and push to the working branch.

## Elements already shipped (do not duplicate)

- **Global:** curtain page transitions + counter preloader, custom cursor with labels, Lenis smooth scroll, scroll progress bar, animated film grain, grid overlay (G key), floating back-to-top with progress ring.
- **Home:** 3D hero sculpture, kinetic word, crossover text divider, infinite drag archive carousel + rotating badge, focus-tiles "Fragments" collage, word-stream statement, client marquees, pinned horizontal process, directional-fill CTA.
- **Work:** filterable grid/list, arc carousel "orbit", cursor image-trail archive.
- **Project:** hero parallax, scroll-shuffling photo-stack gallery, kinetic next-project link.
- **Services:** accordion with image reveals, sticky stacking engagement cards, client-type grid.
- **Studio:** 3D sculpture installation, odometer numbers band, principles, team, depth-stack studio photos.
- **Contact:** 3D chrome blob, chip-based brief form, depth-stack, live booking-window countdown.
