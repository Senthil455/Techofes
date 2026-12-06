import { useEffect, useRef, useState } from 'react';
import { navLinks } from '../data/site';
import './nav.css';

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLink.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="nav__bar">
        <a className="nav__brand" href="#top" aria-label="Techofes — back to top">
          <span className="nav__wordmark">Techofes</span>
          <span className="nav__stamp" aria-hidden="true">
            CEG
            <br />
            EST. 1948
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__cta" href="#events">
            Explore events <Arrow />
          </a>
          <button
            ref={trigger}
            type="button"
            className="nav__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav__burger-label">{open ? 'Close' : 'Menu'}</span>
            <span className="nav__burger-lines" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`menu${open ? ' is-open' : ''}`} hidden={!open}>
        <div className="menu__head">
          <span>Techofes — the comic issue</span>
          <span>CEG · Anna University</span>
        </div>
        <nav className="menu__links" aria-label="Mobile">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              ref={index === 0 ? firstLink : undefined}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a className="btn" href="#events" onClick={() => setOpen(false)}>
            Explore events <Arrow />
          </a>
          <p>Four days of music, dance, drama and art. Drawn in Chennai.</p>
        </div>
      </div>
    </header>
  );
}
