# Design references

Checked 6 December 2026. These were studied through published case studies and search excerpts,
not copied. The aim was to extract principles — panel rhythm, selective colour, print texture — and
apply them to Techofes, not to reproduce any layout or artwork.

## 1. Andy Clarke — comic layouts as web design inspiration

- Source: <https://stuffandnonsense.co.uk/blog/comic-book-layouts-as-web-design-inspiration/>
- Companion piece: <https://elements.envato.com/learn/comic-book-layouts>
- What works: panel size is a unit of time. Small panels speed the eye up; a splash panel slows it
  down. Gutters and panel order do the work that scroll hijacking usually tries to do.
- Adapted: the events mosaic uses deliberately unequal panels (a tall Music splash, a wide Dance
  beat, a small Drama panel, a wide Workshops strip). The gallery uses the same logic, with a large
  campus panel followed by faster, smaller beats.
- Not copied: no traced layout, no panel grid lifted from a published page.

## 2. Awwwards — Ponpon Mania

- Source: <https://www.awwwards.com/ponpon-mania-a-comic-that-breathes-through-web-interaction.html>
- What works: mostly black-and-white comic art with colour returning only at moments of emotional
  release; hover and scroll details that invite exploration without interrupting the story.
- Adapted: ink-and-cream as the default field, with red and yellow reserved for chapter accents,
  captions and calls to action. Each chapter changes one accent rather than recolouring the page.
- Not copied: no WebGL, no illustrated sheep, no scroll-driven narrative.

## 3. Univeil — BLACKLINE concept

- Source: <https://univeil.ai/catalogue/comics-publishing-website-design>
- What works: the page is laid out as a comic page — real gutters, inks at full saturation, Ben-Day
  fields, speech callouts, lettering. Panels ink in as you scroll.
- Adapted: real gutters between sections and panels, halftone screens over flat spot colours, a
  speech balloon in the origin spread, and caption boxes that behave like printed captions.
- Not copied: no publisher catalogue, no twelve-title grid, no invented imprint.

## 4. daisyUI trend notes — halftone / comic-book UI

- Source: <https://trends.daisyui.com/trend/halftone-comic-book>
- What works: a concise statement of the vocabulary — halftone dots, ink outlines, speech devices,
  panel logic, action marks, punchy print colours; high content density is expected.
- Adapted: the palette discipline (ink, newsprint, red, yellow, one registration blue), halftone
  fields, hard plate offsets and small print artefacts (barcode-like stamps, printer's chop).
- Not copied: no component library, no theme preset, no `--noise` shortcut.

## 5. Bonhomme — Black Messiah

- Source: <https://bonhommeparis.com/en/projects/black-messiah>
- What works: an interaction that changes the meaning of a sentence makes the visitor responsible
  for the story. Every transition serves narrative tension.
- Adapted: the chapter rail is the one "live thing". Choosing Music, Dance, Drama or Arts changes
  the cover art, the caption, the accent and the line — the visitor edits the cover.
- Not copied: no WebGL scenes, no episode structure, no licensed comic IP.

## 6. Techofes primary sources (facts, not visual design)

- CEG festivals: <https://ceg.annauniv.edu/festivals.html>
- SAAS CEG: <https://saasceg.in/>
- Wikipedia: <https://en.wikipedia.org/wiki/Techofes>
- Anna University campus tour archive: <https://www.annauniv.edu/campustour/techofes.php>

Used for: founding year 1948, CEG established 1794, four-day festival, pro-nites, Choreo-Nite,
Techofes Awards, open-air theatre, and the Students Association & Arts Society. Nothing was invented
about dates, attendance, sponsors, line-ups or social accounts.

## Principles carried into the build

1. **The cover is the product.** The hero is a composed cover, not a centred headline with two
   buttons: masthead, dateline, layered art, caption plate, chapter rail, printer's seal.
2. **Panels carry time.** Unequal panel sizes create reading rhythm and avoid the identical-card grid.
3. **One accent at a time.** Ink and newsprint do the work; red and yellow mark action, never decoration.
4. **Texture is structure.** Halftone, gutters, borders, stamps and misregistration come from printing,
   not from a texture pack.
5. **Let the words be the words.** No fake statistics, no invented dates, no borrowed characters.
