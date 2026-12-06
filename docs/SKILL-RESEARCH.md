# Skill research

Checked 6 December 2026.

## Method and environment limits

- This session exposed **no MCP servers**. I used the local filesystem, terminal, the installed
  agent skills, web search, the built-in image generator, and the host's Chrome via
  `playwright-core`. Nothing below claims an MCP operation.
- I inspected the agent's installed skill index and read `design-taste-frontend` in full.
- Star counts were retrieved from the public GitHub API on the date above. They are recorded for
  context only; selection was based on relevance and whether the instructions were safe to apply,
  not popularity.
- Later in the session, on request, four motion skills were installed with `npx skills add` and
  read in full: `animate` from `emilkowalski/skills`; `gsap-react`, `gsap-scrolltrigger` and
  `gsap-performance` from `greensock/gsap-skills`. The command only downloads skill files; no
  package lifecycle scripts were run. They live in `.agents/skills/` as local tooling and are
  git-ignored so the deliverable carries only project source.

## Skills considered

| Skill | Repository | Stars (API) | Purpose | Status | Influence on this build |
| --- | --- | ---: | --- | --- | --- |
| `design-taste-frontend` (tasteskill v2) | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 126,023 | Anti-generic art direction, browser measurement, critique loop | Already installed; read in full | Supplied the direction checklist, type/space/colour laws, `lint.mjs` and `inspect.mjs`. Its measurements drove fixes: 3-line finale headline, tiny metadata, red small-text contrast, a sideways-scrolling mobile row, and a dead 2-line headline rule. Its house ban on halftone gradients and hard offset shadows was deliberately overruled — those are the comic-print language, not soft AI polish. |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) | 204,810 | Distinctive visual design guidance | Available in the local index; not loaded | Overlaps the loaded taste skill; avoided stacking duplicate instructions. |
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 159,476 | Design systems, 50+ styles, palettes, type pairings | Not installed | Used as a reference point for system discipline (tokens, one grid, limited type scale). Not installed because a 50-style catalogue would push the project toward a template. |
| Vercel agent skills (`react-best-practices`, `web-design-guidelines`) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 35,498 | React and web interface practice | Not installed | Informed semantic markup, focus handling, image sizing and avoiding unnecessary client state. |
| `addyosmani/agent-skills` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 122,898 | Frontend engineering, performance, a11y, planning | Not installed | Shaped the performance posture: local fonts, WebP, lazy loading, transform/opacity motion, no library for what CSS does. |
| `emilkowalski/skills` → `animate` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | 63,041 | Interaction and motion craft | Installed; read in full | Set the motion rules used here: decide the purpose before the property, transform/opacity only, no `scale(0)` entrances, no `ease-in` on UI, hover motion gated to fine pointers, and gentler rather than zero motion under reduced motion. Also informed durations: 160–460 ms for UI, 700–900 ms for wide reveals, 60–90 ms stagger. |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 122,585 | Interface critique and refinement | Not installed | Used conceptually as the critique frame: hierarchy, density, dead space, purposeful detail. |
| `greensock/gsap-skills` → `gsap-react`, `gsap-scrolltrigger`, `gsap-performance` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 19,583 | GSAP animation guidance | Installed; all three read in full | Drove the 3D motion layer: `useGSAP` scoping and cleanup, one ScrollTrigger setup, `scrub` values for scroll depth, `quickTo`/`quickSetter` for pointer tilt and the reading progress, and transform-only tweens. Adding GSAP took the bundle from ~76 kB to ~123 kB gzip JS; accepted because the requested depth, parallax and reading track would otherwise mean hand-rolling a scroll engine. |

## The run

1. Read `design-taste-frontend` end to end, including its warnings about restraint producing thin
   pages.
2. Wrote the page as claims instead of a stock section sequence: origin (1948) → arenas → nights →
   guardians → archive → next chapter.
3. Chose the comic direction from the brief rather than drawing a random direction: the subject
   already dictates panels, issues and covers.
4. Built still-first, with motion added after the static page read correctly.
5. Ran the gate:
   - `node <skill>/scripts/lint.mjs src` → 27 initial flags, mostly the intentional halftone and
     hard-plate devices.
   - `node <skill>/scripts/inspect.mjs http://localhost:5180/` → 12 initial failures; reduced to 7,
     with the remainder being deliberate print conventions rather than defects.
6. Fixed every measured defect that was not a deliberate deviation:
   - 3-line closing headline → 2 lines at every width
   - 30 distinct font sizes → consolidated the metadata sizes upward
   - sub-13px metadata → raised most blocks to 12–13px, with masthead stamps kept as microtype
   - cream-on-red small text → added `--red-ink` for buttons, nav CTA and red panels
   - horizontally scrolling chapter tabs → 2×2 grid on phones
   - footer masthead clipping → padding box now contains the glyphs
   - 15.7px body at 768 → 16px minimum
7. Re-inspected and reviewed the screenshots at 1440, 768 and 390.
8. Motion pass, after the static page was approved:
   - Installed and read the four motion skills above, then installed GSAP and `@gsap/react`.
   - Added a perspective cover with layered `translateZ`, pointer tilt on a fine-pointer gate, a
     chapter turn wipe, ScrollTrigger depth for the cover and section art, a fixed reading track
     with progress, and 3D panel tilt on guardian and gallery covers.
   - Kept one ScrollTrigger setup and one IntersectionObserver. All GSAP is inside scoped contexts
     and reverted on cleanup.
   - Re-measured at 1440, 1280, 1024, 768 and 390 with motion enabled: no horizontal overflow and
     no console errors; axe-core WCAG 2.1 A/AA still reports zero violations. Verified that a
     reduced-motion context leaves the cover transform as `none` after pointer movement.

## Deliberate deviations from the taste skill

| Flagged | Why it stays |
| --- | --- |
| Radial-gradient dot fields | They are halftone screens — the core visual language of comic printing. Flat dots, not colour glows. |
| Hard `box-shadow` plates | They are offset spot-colour plates and misregistration, not soft elevation. They only appear on comic caption blocks, cover plates and the seal. |
| Text-shadow on the masthead | Print misregistration, the signature of the cover. It never carries meaning or legibility. |
| Caption boxes before section headings | They are narrative captions ("Meanwhile, in Chennai…"), not generic eyebrows. Removing them removes the storytelling device. |
| Cream paper | Newsprint, chosen from the brief's own palette. The check's "yellow-cream" warning assumes a generic marketing page. |
