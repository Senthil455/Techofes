import { useRef, useState, useEffect } from 'react';
import { chapters } from '../data/site';
import { gsap, useGSAP } from '../motion/gsap';
import './hero.css';

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function Hero() {
  const [activeId, setActiveId] = useState(chapters[0].id);
  const active = chapters.find((chapter) => chapter.id === activeId) ?? chapters[0];

  // `shownId` is what the cover actually displays. It stays on the current
  // chapter until the wipe has swept past it, so the incoming image is never
  // visible before the curtain opens.
  const [shownId, setShownId] = useState(chapters[0].id);

  const turnRef = useRef<HTMLSpanElement>(null);
  const [turnKey, setTurnKey] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const mastheadRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const tilt = tiltRef.current;
      const masthead = mastheadRef.current;
      if (!section || !tilt || !masthead) return;

      const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // GSAP owns the hero transforms (the scroll depth below animates the same
      // elements), so the entrance lives here rather than in a CSS keyframe:
      // a CSS animation's frozen start frame would be baked into the inline
      // transform and pushed back on every scroll return.
      if (!reduced) {
        gsap.from(masthead.querySelector('.hero__wordmark') ?? '.hero__wordmark', {
          // Rises into place from below: starting above would drag the wordmark
          // across the dateline while it is still semi-transparent.
          y: (_index: number, target: Element) =>
            0.16 * parseFloat(getComputedStyle(target).fontSize),
          scaleY: 0.94,
          autoAlpha: 0,
          filter: 'blur(3px)',
          duration: 0.76,
          ease: 'expo.out',
          clearProps: 'filter',
        });

        gsap.from(section.querySelector('.hero__cover') ?? '.hero__cover', {
          y: 26,
          rotateY: -9,
          rotation: 1.6,
          autoAlpha: 0,
          duration: 0.9,
          delay: 0.1,
          ease: 'expo.out',
        });
      }

      if (!fine || reduced) return;

      const rotateX = gsap.quickTo(tilt, 'rotationX', { duration: 0.75, ease: 'power3.out' });
      const rotateY = gsap.quickTo(tilt, 'rotationY', { duration: 0.75, ease: 'power3.out' });
      const wordX = gsap.quickTo(masthead, 'x', { duration: 1, ease: 'power3.out' });
      const wordY = gsap.quickTo(masthead, 'y', { duration: 1, ease: 'power3.out' });
      const seal = sealRef.current;
      const sealX = seal ? gsap.quickTo(seal, 'x', { duration: 1.2, ease: 'power3.out' }) : () => {};
      const sealY = seal ? gsap.quickTo(seal, 'y', { duration: 1.2, ease: 'power3.out' }) : () => {};

      const onMove = (event: PointerEvent) => {
        const box = section.getBoundingClientRect();
        const x = clamp((event.clientX - box.left) / box.width - 0.5, -0.5, 0.5);
        const y = clamp((event.clientY - box.top) / box.height - 0.5, -0.5, 0.5);

        rotateY(x * 9);
        rotateX(-y * 7);
        wordX(x * -16);
        wordY(y * -8);
        sealX(x * 12);
        sealY(x * 12);
      };

      const onLeave = () => {
        rotateX(0);
        rotateY(0);
        wordX(0);
        wordY(0);
        sealX(0);
        sealY(0);
      };

      section.addEventListener('pointermove', onMove);
      section.addEventListener('pointerleave', onLeave);

      return () => {
        section.removeEventListener('pointermove', onMove);
        section.removeEventListener('pointerleave', onLeave);
      };
    },
    { scope: sectionRef },
  );

  // Yellow clip-path curtain. The class is toggled by a CSS animation so the
  // wipe is not affected by the useGSAP scope. Each turn bumps turnKey, which
  // re-runs this effect: the class is added to play the wipe and removed when
  // it finishes so the next turn can run again.
  //
  // The incoming slide must not become visible before the curtain has swept
  // over it, so `shownId` is flipped from inside the animation's own run — as
  // soon as the wipe's leading edge is well past halfway, the new image is
  // still covered and pops in under the curtain rather than showing pre-wipe.
  useEffect(() => {
    const turn = turnRef.current;
    if (!turn) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reduced motion: no curtain, so the swap is immediate — done in the click
    // handler instead of this effect to avoid cascading a render here.
    if (reduced) return;

    let frame = 0;
    let done = false;

    // Read the running animation's progress as a plain number. `currentTime`
    // can be a CSSNumericValue in some engines, so compare through the string.
    const progressOf = () => {
      const animation = turn.getAnimations({ subtree: false })[0];
      const timing = animation?.effect?.getTiming();
      const total = Number(timing?.duration ?? 1) || 1;
      const elapsed = Number(animation?.currentTime ?? 0) || 0;
      return Math.min(1, Math.max(0, elapsed / total));
    };

    const pump = () => {
      if (done) return;

      // Halfway through the wipe the leading edge is past the middle of the
      // cover; reveal the new slide then, still behind the curtain.
      if (progressOf() > 0.5) setShownId(activeId);

      if (progressOf() >= 1) {
        done = true;
        turn.classList.remove('hero__turn--wipe');
        return;
      }
      frame = requestAnimationFrame(pump);
    };

    turn.classList.add('hero__turn--wipe');
    frame = requestAnimationFrame(pump);

    return () => {
      cancelAnimationFrame(frame);
      done = true;
      turn.classList.remove('hero__turn--wipe');
    };
  }, [turnKey, activeId]);

  return (
    <section className="hero grain" id="top" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero__inner">
        <p className="hero__dateline">
          <span>
            CEG · Anna University <span className="hero__city">· Chennai</span>
          </span>
          <span className="hero__dateline-mark">The comic issue</span>
          <span>Est. 1948</span>
        </p>

        <div className="hero__masthead" ref={mastheadRef}>
          <h1 className="hero__wordmark" id="hero-title">
            Techofes
          </h1>
        </div>

        <div className="hero__body">
          <div className="hero__copy">
            <h2 className="hero__headline display">
              Every legend
              <br />
              has an origin.
            </h2>
            <p className="hero__lede">
              Four days of music, dance, drama and art take over CEG. This time the whole
              festival is drawn as a comic — and you are in the frame.
            </p>
            <div className="btn-row hero__actions">
              <a className="btn" href="#events">
                Explore the events <Arrow />
              </a>
              <a className="btn btn--ghost hero__ghost" href="#guardians">
                Meet the guardians
              </a>
            </div>
          </div>

          <figure className="hero__cover">
            <div className="hero__cover-tilt" ref={tiltRef}>
              <span className="hero__cover-back hero__cover-back--yellow" aria-hidden="true" />
              <span className="hero__cover-back hero__cover-back--red" aria-hidden="true" />

              <div className="hero__art">
                {chapters.map((chapter, index) => (
                  <img
                    key={chapter.id}
                    className={`hero__image${chapter.id === shownId ? ' is-active' : ''}`}
                    src={chapter.art}
                    alt={chapter.alt}
                    width="880"
                    height="1184"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    aria-hidden={chapter.id !== shownId}
                  />
                ))}
                <span className="hero__screen" aria-hidden="true" />
                <span className="hero__stamp" aria-hidden="true">
                  Festival
                  <br />
                  special
                </span>
                <span ref={turnRef} className="hero__turn" aria-hidden="true" />
              </div>

              <figcaption
                className="hero__caption"
                style={{
                  background: active.accent,
                  color: active.id === 'dance' ? 'var(--cream)' : 'var(--ink)',
                }}
              >
                <span className="hero__caption-kicker">
                  {active.label} · {active.guardian}
                </span>
                <strong>{active.value}</strong>
                <span className="hero__caption-note">{active.caption}</span>
              </figcaption>
            </div>
          </figure>

          <p className="visually-hidden" aria-live="polite">
            Cover chapter: {active.label}, {active.guardian}. {active.value}
          </p>

          <svg
            className="hero__seal"
            viewBox="0 0 140 140"
            aria-hidden="true"
            focusable="false"
            ref={sealRef}
          >
            <defs>
              <path
                id="seal-ring"
                d="M70,70 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"
              />
            </defs>
            <circle cx="70" cy="70" r="64" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="70" cy="70" r="38" fill="none" stroke="currentColor" strokeWidth="2" />
            <text className="hero__seal-ring">
              <textPath href="#seal-ring" startOffset="2">
                TECHOFES · THE COMIC ISSUE · CEG CHENNAI ·
              </textPath>
            </text>
            <text className="hero__seal-year" x="70" y="81" textAnchor="middle">
              1948
            </text>
          </svg>

          <div className="hero__rail">
            <p className="hero__rail-title">This issue</p>
            <div className="hero__chapters" role="group" aria-label="Choose a chapter of the cover">
              {chapters.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  className={`hero__chapter${chapter.id === active.id ? ' is-active' : ''}`}
                  aria-pressed={chapter.id === active.id}
                  onClick={() => {
                    if (active.id === chapter.id) return;

                    // Any real departure from the current chapter triggers the
                    // yellow clip-path curtain. The gating is "it's a different
                    // chapter", not a fixed list of destination ids, so reverse
                    // and forward turns alike get the wipe.
                    setTurnKey((k) => k + 1);
                    setActiveId(chapter.id);

                    // Reduced motion: no curtain, so the slide swaps at once.
                    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                      setShownId(chapter.id);
                    }
                  }}
                  >
                  <span
                    className="hero__chapter-bar"
                    aria-hidden="true"
                    style={{ background: chapter.accent }}
                  />
                  <span className="hero__chapter-label">{chapter.label}</span>
                </button>
              ))}
            </div>
            <p className="hero__rail-foot">
              Four cover stories
              <span>One festival</span>
            </p>
          </div>
        </div>

        <div className="hero__foot">
          <a className="hero__scroll" href="#story">
            <span className="hero__scroll-word">Open the issue</span>
            <span className="hero__scroll-line" aria-hidden="true" />
          </a>
          <p className="hero__foot-note">
            Inter-college cultural festival · Students Association &amp; Arts Society, CEG
          </p>
        </div>
      </div>
    </section>
  );
}
