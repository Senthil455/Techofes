import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../motion/gsap';
import './motion-track.css';

const stops = [
  { id: 'story', label: 'The story' },
  { id: 'events', label: 'Events' },
  { id: 'nights', label: 'Nights' },
  { id: 'guardians', label: 'Guardians' },
  { id: 'gallery', label: 'Back issues' },
  { id: 'next', label: 'Next chapter' },
];

export function MotionTrack() {
  const [activeId, setActiveId] = useState('story');
  const fillRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const setFill = gsap.quickSetter(fillRef.current, 'scaleY');
    const setBar = gsap.quickSetter(barRef.current, 'scaleX');

    const progress = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const value = Math.max(self.progress, 0.005);
        setFill(value);
        setBar(value);
      },
    });

    const stopsTriggers = stops.map((stop) =>
      ScrollTrigger.create({
        trigger: `#${stop.id}`,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) setActiveId(stop.id);
        },
      }),
    );

    return () => {
      progress.kill();
      stopsTriggers.forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <div className="motion-bar" aria-hidden="true">
        <span ref={barRef} />
      </div>

      <nav className="motion-track" aria-label="Reading progress">
        <span className="motion-track__rail" aria-hidden="true">
          <span className="motion-track__fill" ref={fillRef} />
        </span>
        <ol>
          {stops.map((stop) => (
            <li key={stop.id}>
              <a
                href={`#${stop.id}`}
                className={activeId === stop.id ? 'is-active' : undefined}
                aria-current={activeId === stop.id ? 'location' : undefined}
              >
                <span className="motion-track__label">{stop.label}</span>
                <span className="motion-track__dot" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
