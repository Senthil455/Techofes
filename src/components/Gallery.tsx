import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { gallery } from '../data/site';
import './gallery.css';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const active = activeIndex === null ? null : gallery[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }, [active]);

  return (
    <section className="gallery section section--ink" id="gallery" aria-labelledby="gallery-title">
      <div className="frame gallery__inner">
        <header className="gallery__head">
          <div>
            <p className="caption reveal">From the archive…</p>
            <h2 id="gallery-title" className="reveal">
              Back issues.
            </h2>
          </div>
          <div className="gallery__aside reveal">
            <p>
              Campus scenes drawn as panels for this concept — the courtyard, the crowd, the
              crew you never see on stage.
            </p>
            <p className="gallery__disclaimer">
              Illustrative artwork, not photographs of past editions. Open a panel to look closer.
            </p>
          </div>
        </header>

        <ul className="gallery__grid">
          {gallery.map((item, index) => (
            <li key={item.src} className={`gallery__cell gallery__cell--${item.size} reveal`} style={delay((index % 3) * 60)}>
              <button
                type="button"
                className="gallery__item"
                data-tilt="2.6"
                aria-haspopup="dialog"
                onClick={() => setActiveIndex(index)}
              >
                <img src={item.src} alt={item.alt} width="1184" height="880" loading="lazy" decoding="async" />
                <span className="gallery__caption">
                  <span>{item.caption}</span>
                  <span className="gallery__zoom" aria-hidden="true">
                    +
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        className="lightbox"
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setActiveIndex(null);
        }}
      >
        {active ? (
          <div className="lightbox__inner">
            <button type="button" className="lightbox__close" onClick={() => setActiveIndex(null)} autoFocus>
              Close <span aria-hidden="true">×</span>
            </button>
            <img src={active.src} alt={active.alt} />
            <div className="lightbox__bar">
              <p id="lightbox-title">{active.caption}</p>
              <p>Illustration · Techofes comic universe</p>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
