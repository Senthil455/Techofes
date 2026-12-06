import type { CSSProperties } from 'react';
import { guardians } from '../data/site';
import './guardians.css';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

export function Guardians() {
  return (
    <section
      className="guardians section section--paper paper-grain"
      id="guardians"
      aria-labelledby="guardians-title"
    >
      <div className="frame guardians__inner">
        <header className="guardians__head">
          <p className="caption reveal">Four keepers of the festival…</p>
          <div className="guardians__headline-row">
            <h2 id="guardians-title" className="reveal">
              Meet the guardians.
            </h2>
            <p className="guardians__intro reveal">
              Original characters drawn for this concept. Each one keeps a corner of the
              Techofes universe — and none of them is the quiet type.
            </p>
          </div>
        </header>

        <ul className="guardians__grid">
          {guardians.map((guardian, index) => (
            <li
              className="guardian"
              key={guardian.name}
              style={{ '--tone': guardian.tone } as CSSProperties}
            >
              <div className="guardian__inner reveal" style={delay(index * 70)}>
                <div className="guardian__cover" data-tilt="4">
                  <img
                    src={guardian.art}
                    alt={guardian.alt}
                    width="880"
                    height="1184"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="guardian__grain" aria-hidden="true" />
                  <span className="guardian__issue" aria-hidden="true">
                    {guardian.domain}
                  </span>
                </div>
                <div className="guardian__plate">
                  <p className="guardian__domain">{guardian.domain}</p>
                  <h3>{guardian.name}</h3>
                  <p className="guardian__bio">{guardian.bio}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <p className="guardians__note">
          Original characters, created for this concept homepage. Not affiliated with, or
          endorsed by, any comic publisher or character franchise.
        </p>
      </div>
    </section>
  );
}
