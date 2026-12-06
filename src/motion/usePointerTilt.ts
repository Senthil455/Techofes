import { useEffect } from 'react';
import { gsap } from './gsap';

/**
 * Fine-pointer only. Tilts marked panels toward the cursor so the comic
 * plates read as physical objects. No motion on touch or reduced motion.
 */
export function usePointerTilt() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'));
    const cleanups = nodes.map((node) => {
      const max = Number(node.dataset.tilt ?? 4);
      gsap.set(node, { transformPerspective: 900, transformStyle: 'preserve-3d' });

      const rotateX = gsap.quickTo(node, 'rotationX', { duration: 0.5, ease: 'power2.out' });
      const rotateY = gsap.quickTo(node, 'rotationY', { duration: 0.5, ease: 'power2.out' });

      const onMove = (event: PointerEvent) => {
        const box = node.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        rotateY(x * max * 2);
        rotateX(-y * max * 2);
      };

      const onEnter = () => {
        gsap.to(node, { scale: 1.012, duration: 0.4, ease: 'power2.out' });
      };

      const onLeave = () => {
        rotateX(0);
        rotateY(0);
        gsap.to(node, { scale: 1, duration: 0.5, ease: 'power2.out' });
      };

      node.addEventListener('pointermove', onMove);
      node.addEventListener('pointerenter', onEnter);
      node.addEventListener('pointerleave', onLeave);

      return () => {
        node.removeEventListener('pointermove', onMove);
        node.removeEventListener('pointerenter', onEnter);
        node.removeEventListener('pointerleave', onLeave);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);
}
