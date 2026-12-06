import type { CSSProperties } from 'react';
import './finale.css';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

export function Finale() {
  return (
    <section className="finale section" id="next" aria-labelledby="finale-title">
      <span className="finale__dots" aria-hidden="true" />
      <div className="frame finale__inner">
        <div className="finale__copy">
          <p className="caption caption--cream reveal">To be continued…</p>
          <h2 id="finale-title" className="reveal" style={delay(60)}>
            Your next chapter
            <br />
            starts here.
          </h2>
        </div>

        <aside className="finale__panel reveal" style={delay(120)}>
          <p className="finale__lede">
            Come to compete, come to watch, or come for the nights. There&rsquo;s a panel on this
            campus with your name already inked into it.
          </p>
          <div className="btn-row finale__actions">
            <a className="btn" href="#events">
              Explore the events <Arrow />
            </a>
            <a
              className="btn btn--ghost finale__ghost"
              href="https://saasceg.in/"
              target="_blank"
              rel="noreferrer noopener"
            >
              Visit SAAS CEG
            </a>
          </div>
          <div className="finale__tags" aria-label="Programme areas">
            <span>Music</span>
            <span>Dance</span>
            <span>Drama</span>
            <span>Arts</span>
            <span>Gaming</span>
            <span>Nights</span>
          </div>
        </aside>

        <svg className="finale__seal" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
          <defs>
            <path id="finale-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
          </defs>
          <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeWidth="2" />
          <text className="finale__seal-ring">
            <textPath href="#finale-ring" startOffset="1">
              TECHOFES · CEG CHENNAI · ANNA UNIVERSITY · SINCE 1948 ·
            </textPath>
          </text>
          <text className="finale__seal-year" x="100" y="95" textAnchor="middle">
            4 DAYS
          </text>
          <text className="finale__seal-sub" x="100" y="119" textAnchor="middle">
            ONE CAMPUS
          </text>
        </svg>
      </div>
    </section>
  );
}
