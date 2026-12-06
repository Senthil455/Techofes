import { useEffect } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { Story } from './components/Story';
import { Events } from './components/Events';
import { Nights } from './components/Nights';
import { Guardians } from './components/Guardians';
import { Gallery } from './components/Gallery';
import { Finale } from './components/Finale';
import { Footer } from './components/Footer';
import { MotionTrack } from './components/MotionTrack';
import { ScrollDepth } from './motion/ScrollDepth';
import { usePointerTilt } from './motion/usePointerTilt';

function useReveal() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('js-reveal')) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    );

    document.querySelectorAll<HTMLElement>('.reveal:not(.is-in)').forEach((node) => {
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  usePointerTilt();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <MotionTrack />
      <ScrollDepth />
      <main id="main">
        <Hero />
        <Ticker />
        <Story />
        <Events />
        <Nights />
        <Guardians />
        <Gallery />
        <Finale />
      </main>
      <Footer />
    </>
  );
}
