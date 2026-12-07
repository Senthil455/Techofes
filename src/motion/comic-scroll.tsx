import { gsap, ScrollTrigger, useGSAP } from './gsap';

/**
 * The comic page. The Story spread is one illustrated page: as the reader
 * scrolls through it the artwork panel drifts a few pixels inside its frame
 * while the page itself stays still — depth rather than a slide.
 *
 * Everything is scrubbed to the real scroll position, and the whole layer is
 * off for reduced motion and for touch, where a drifting panel would only
 * add noise.
 */
export function ComicScroll() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      gsap.utils.toArray<HTMLElement>('[data-panel="spread"]').forEach((spread) => {
        const art = spread.querySelector<HTMLElement>('[data-parallax-scope]');
        if (!art) return;

        gsap.fromTo(
          art,
          { yPercent: -4, scale: 1.04 },
          {
            yPercent: 4,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: spread,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      ScrollTrigger.refresh();
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener('load', refresh);
      media.revert();
    };
  }, []);

  return null;
}