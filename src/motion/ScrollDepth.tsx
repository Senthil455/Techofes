import { gsap, ScrollTrigger, useGSAP } from './gsap';

/**
 * Scroll-linked depth: the cover and masthead separate as the page leaves the
 * hero, and full-bleed illustrations drift inside their panels. No pinning and
 * no scroll hijacking; native scrolling stays intact.
 */
export function ScrollDepth() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('.hero__wordmark', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // Translate only: the cover keeps a CSS perspective for its stacked
      // plates, and a rotation baked into its own transform made the children
      // project into a smear when the scrub re-rendered on the way back up.
      gsap.fromTo(
        '.hero__cover',
        { yPercent: 0 },
        {
          yPercent: 9,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.parallax-img').forEach((image) => {
        const scope = image.closest<HTMLElement>('[data-parallax-scope]') ?? image.parentElement;
        if (!scope) return;

        gsap.fromTo(
          image,
          { yPercent: -7, scale: 1.14 },
          {
            yPercent: 7,
            scale: 1.045,
            ease: 'none',
            scrollTrigger: {
              trigger: scope,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        );
      });

      gsap.to('.footer__bleed span', {
        xPercent: -2,
        ease: 'none',
        scrollTrigger: {
          trigger: '.footer',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });

      ScrollTrigger.refresh();
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts.ready.then(refresh);

    return () => {
      window.removeEventListener('load', refresh);
      media.revert();
    };
  }, []);

  return null;
}
