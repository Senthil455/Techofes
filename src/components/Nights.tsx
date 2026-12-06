import type { CSSProperties } from 'react';
import { nights } from '../data/site';
import './nights.css';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

export function Nights() {
  return (
    <section className="nights section section--ink" id="nights" aria-labelledby="nights-title">
      <div className="frame nights__inner">
        <figure className="nights__figure reveal" data-parallax-scope>
          <img
            className="parallax-img"
            src="/art/night-concert.webp"
            alt="Comic illustration of a night concert: a huge crowd with raised hands under yellow light beams, seen from behind."
            width="1392"
            height="752"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Illustrated for this concept</figcaption>
        </figure>

        <div className="nights__headline reveal" style={delay(80)}>
          <p className="caption caption--paper">After the last bell…</p>
          <h2 id="nights-title">
            The campus
            <br />
            after dark.
          </h2>
          <p>
            When the competitions end, the open-air stage takes over. Pro-nites, Choreo-Nite and
            the Techofes Awards turn four days of campus energy into three nights nobody
            forgets.
          </p>
        </div>

        <div className="nights__list">
          {nights.map((night, index) => (
            <article className="nights__item reveal" key={night.title} style={delay(index * 80)}>
              <p className="nights__time">{night.time}</p>
              <h3>{night.title}</h3>
              <p className="nights__copy">{night.copy}</p>
            </article>
          ))}
        </div>

        <p className="nights__note">
          Programme names reflect Techofes traditions. Check the official schedule for the
          current edition&rsquo;s line-up and timings.
        </p>
      </div>
    </section>
  );
}
