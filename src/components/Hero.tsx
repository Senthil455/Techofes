import { useState } from 'react';
import { chapters } from '../data/site';
import './hero.css';

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

export function Hero() {
  const [activeId, setActiveId] = useState(chapters[0].id);
  const active = chapters.find((chapter) => chapter.id === activeId) ?? chapters[0];

  return (
    <section className="hero grain" id="top" aria-labelledby="hero-title">
      <div className="hero__inner">
        <p className="hero__dateline">
          <span>
            CEG · Anna University <span className="hero__city">· Chennai</span>
          </span>
          <span className="hero__dateline-mark">The comic issue</span>
          <span>Est. 1948</span>
        </p>

        <h1 className="hero__wordmark" id="hero-title">
          Techofes
        </h1>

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
            <span className="hero__cover-back hero__cover-back--yellow" aria-hidden="true" />
            <span className="hero__cover-back hero__cover-back--red" aria-hidden="true" />

            <div className="hero__art">
              {chapters.map((chapter, index) => (
                <img
                  key={chapter.id}
                  className={`hero__image${chapter.id === active.id ? ' is-active' : ''}`}
                  src={chapter.art}
                  alt={chapter.alt}
                  width="880"
                  height="1184"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  aria-hidden={chapter.id !== active.id}
                />
              ))}
              <span className="hero__screen" aria-hidden="true" />
              <span className="hero__stamp" aria-hidden="true">
                Festival
                <br />
                special
              </span>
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
          </figure>

          <svg className="hero__seal" viewBox="0 0 140 140" aria-hidden="true" focusable="false">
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

          <p className="visually-hidden" aria-live="polite">
            Cover chapter: {active.label}, {active.guardian}. {active.value}
          </p>

          <div className="hero__rail">
            <p className="hero__rail-title">This issue</p>
            <div className="hero__chapters" role="group" aria-label="Choose a chapter of the cover">
              {chapters.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  className={`hero__chapter${chapter.id === active.id ? ' is-active' : ''}`}
                  aria-pressed={chapter.id === active.id}
                  onClick={() => setActiveId(chapter.id)}
                >
                  <span className="hero__chapter-bar" aria-hidden="true" style={{ background: chapter.accent }} />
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
