# Techofes — The Comic Issue

A concept homepage for **Techofes**, the inter-college cultural festival of the College of
Engineering, Guindy (CEG), Anna University, Chennai. The thesis: Techofes is a long-running comic
serial, CEG is its city, each festival chapter is an issue, and this homepage is the cover.

Built as an individual submission for the Techofes homepage concept. It is **not** an official
Techofes website and carries no official schedule, ticket links or claims of partnership.

---

## The idea

- **Live cover.** Four original "chapter" covers — Music, Dance, Drama, Arts — can be flipped from
  the rail. Artwork, accent colour, caption and headline line all change.
- **Print language, not cartoon language.** Ink black, newsprint cream, comic red, golden yellow and
  one misregistration blue. Real gutters, hard offset plates, halftone screens, a printer's chop and
  a masthead that bleeds past the artwork.
- **Four original guardians.** The Voice, The Current, The Mask and The Mark. No Marvel, DC or anime
  IP, and no implied affiliation.
- **No invented facts.** Dates, edition numbers, footfall, sponsors and social accounts are absent by
  design. Copy sticks to verifiable material: founded 1948, CEG established 1794, run by the Students
  Association and Arts Society, pro-nites, Choreo-Nite and the Techofes Awards.

## Stack

- React 19 + TypeScript + Vite
- Hand-written CSS architecture: design tokens in `src/index.css`, one stylesheet per section
- Anton + Archivo, self-hosted through Fontsource
- GSAP 3 with ScrollTrigger and `@gsap/react` for the motion layer; CSS transitions/keyframes,
  IntersectionObserver reveals, reduced-motion support, and native `<dialog>` for the event and
  gallery overlays
- Local WebP artwork; no runtime image CDN

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production bundle
npm run preview    # serve the production build
```

Requires Node 22+ (developed on Node 24).

## Structure

```text
src/
  components/
    Nav.tsx / nav.css              masthead navigation + full-screen mobile menu
    Hero.tsx / hero.css            cover stage, chapter rail, printer's seal
    Ticker.tsx / ticker.css        programme marquee
    Story.tsx / story.css          origin spread, speech balloon, fact strip
    Events.tsx / events.css        asymmetric panel mosaic + accessible dialog
    Nights.tsx / nights.css        pro-nites spread
    Guardians.tsx / guardians.css  original character covers
    Gallery.tsx / gallery.css      panel collage + lightbox
    Finale.tsx / finale.css        closing chapter
    Footer.tsx / footer.css        designed close with masthead bleed
  data/site.ts                     all copy: chapters, events, nights, guardians, gallery
  motion/                          GSAP setup, scroll depth, the story page drift, pointer tilt
  index.css                        tokens, reset, typography, buttons, reveal, a11y
  App.tsx                          page composition + reveal observer + motion seams
public/art/                        ten generated WebP illustrations
docs/                              research, references, credits, screenshots
scripts/                           Playwright-based screenshot / interaction QA
```

## Design system

| Role | Token | Value |
| --- | --- | --- |
| Ground | `--ink` | `#0b0a0d` |
| Paper | `--paper` | `#f2e8d5` |
| Light paper | `--cream` | `#fbf3e2` |
| Spot ink | `--red` | `#e2261d` |
| Accessible small-text red | `--red-ink` | `#c11d15` |
| Spot ink | `--yellow` | `#f6c518` |
| Registration | `--blue` | `#2338c4` |
| Display | `--font-display` | Anton |
| Text | `--font-text` | Archivo Variable |

Type is intentionally few: masthead / section display (Anton), body 16–18px, and small metadata.
Surfaces are separated by fields of flat colour and hard offset plates, not soft shadows or
gradients. The radial-gradient dot fields are halftone screens, not decorative glows.

## Responsive

Designed and checked at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920. The hero has three
distinct compositions: layered cover (desktop), stacked centred cover (tablet/mobile), and a 2×2
chapter grid on phones. No horizontal page overflow at any width.

## Motion

Motion is a second layer over the still page, built with GSAP 3, ScrollTrigger and `@gsap/react`.

- **Cover depth.** The hero cover sits in a 1200px perspective field. Back plates, artwork, stamp
  and caption occupy separate `translateZ` planes. On fine pointers the stack tilts toward the
  cursor while the masthead and printer's seal drift by a few pixels.
- **Chapter turn.** Switching a chapter rotates the incoming artwork in 3D and sweeps a yellow
  printer's curtain across the panel. The inactive covers stay mounted, so there is no reload flash.
- **Scroll depth.** The cover lifts and tilts as the hero leaves, section illustrations drift inside
  their frames, and the closing masthead slides along the footer.
- **The story page.** The origin spread is drawn as one comic page: as the reader scrolls through it,
  the artwork panel drifts a few pixels inside its frame and settles at the far edge, so the page
  feels printed on a sheet that is moving slightly under the eye. The range runs from the top of the spread leaving
  the viewport to its bottom arriving, so the drift lands on a beat rather than a twitch.
- **Panel tilt.** Guardian covers and gallery panels tilt toward the pointer (8° and 5.2° maximum).
- **Reveals.** The existing IntersectionObserver now lifts sections in from a shallow 3.2° instead
  of a flat fade, with the same stagger.

Pointer depth is gated to `(hover: hover) and (pointer: fine)`. The story-page drift additionally
needs `prefers-reduced-motion: no-preference`. Under
`prefers-reduced-motion: reduce`, tilt, scroll-linked depth and the chapter wipe are off and the
page is fully static. GSAP contexts are scoped and reverted on cleanup.

## Accessibility

- Semantic landmarks, one `h1`, ordered headings, skip link
- Keyboard-operable chapter rail, menu, event panels and lightbox; Escape closes overlays
- Visible yellow focus ring, `aria-pressed` on chapter controls, `aria-haspopup="dialog"`
- Native `<dialog>` with labels and autofocus on close
- `prefers-reduced-motion` removes entrance travel, marquees, pointer tilt and scroll-linked depth;
  every section remains complete and readable without motion
- Alt text on every illustration; decorative marks are `aria-hidden`
- Cream-on-red small text is avoided by using the darker `--red-ink` for buttons and small labels

## Performance

- 10 local WebP illustrations, 1.9 MB total; below-the-fold images lazy-loaded
- Self-hosted woff2 fonts, no third-party requests at runtime
- Transform/opacity motion only; one IntersectionObserver + one GSAP ScrollTrigger setup, no other
  scroll handlers
- Production bundle: ~123 kB JS gzip (~46 kB of it GSAP + ScrollTrigger) and ~10 kB CSS gzip
- Explicit image dimensions + fixed aspect ratios to prevent layout shift

## Content and asset notes

All artwork is original, generated for this concept and illustrative — not documentary photography
of past editions. See [docs/ASSET-CREDITS.md](docs/ASSET-CREDITS.md).

Verified source material used for copy:

- CEG festivals page — <https://ceg.annauniv.edu/festivals.html> (founded 1948, four days, pro-nites,
  Choreo-Nite, open-air theatre)
- SAAS CEG — <https://saasceg.in/> (Students Association & Arts Society)
- Wikipedia, Techofes — <https://en.wikipedia.org/wiki/Techofes> (founding year, event traditions)

Before any official use: replace illustrative art with sanctioned festival photography, confirm the
current edition's dates and schedule, and add verified social links.

## QA performed

- `npm run build` passes (TypeScript + Vite)
- Browser checks in Chrome 143 via Playwright at all target widths; no console errors, no horizontal
  page overflow (intentional clipped plate offsets are contained by their panels)
- Interactions verified: chapter switching, mobile menu (Escape + focus return), event dialog,
  gallery lightbox
- axe-core WCAG 2.1 A/AA scan: **0 violations** at 1440 and 390
- design-taste inspector: structural, overflow and contrast checks resolved. Remaining flags are the
  deliberate comic-print devices — halftone dot screens, hard offset plates, masthead registration,
  narrative caption boxes — documented in [docs/SKILL-RESEARCH.md](docs/SKILL-RESEARCH.md)
- Screenshots archived in [docs/screenshots](docs/screenshots)

## Docs

- [Skill research](docs/SKILL-RESEARCH.md)
- [Design references](docs/DESIGN-REFERENCES.md)
- [Asset credits](docs/ASSET-CREDITS.md)
