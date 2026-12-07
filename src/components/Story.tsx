import type { CSSProperties } from 'react';
import './story.css';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

const facts = [
  { value: '1948', label: 'Techofes begins at CEG' },
  { value: '1794', label: 'CEG is established' },
  { value: 'Chennai', label: 'Tamil Nadu, India' },
  { value: 'SAAS', label: 'Students Association & Arts Society' },
];

export function Story() {
  return (
    <section className="story section section--paper paper-grain" id="story" aria-labelledby="story-title">
      <div className="frame story__inner">
        <header className="story__head">
          <p className="caption reveal" style={delay(0)}>
            Meanwhile, in Chennai…
          </p>
          <div className="story__headline-row">
            <h2 className="story__title reveal" id="story-title" style={delay(70)}>
              The story starts in 1948.
            </h2>
            <p className="story__intro reveal" style={delay(150)}>
              Before the pro-nites and the packed open-air theatre, Techofes was a stage on a
              campus that had already been making engineers for 154 years.
            </p>
          </div>
        </header>

        <div className="story__spread" data-panel="spread">
          <figure className="story__figure reveal" style={delay(60)}>
            <div className="story__art" data-parallax-scope>
              <img
                className="parallax-img"
                src="/art/campus.webp"
                alt="Comic illustration of CEG's red-brick main building and clock tower, with students arriving across the forecourt."
                width="1184"
                height="880"
                loading="lazy"
                decoding="async"
              />
              <span className="story__screen" aria-hidden="true" />
            </div>
            <figcaption>
              <span>CEG campus, illustrated for this concept</span>
              <span>Est. 1794</span>
            </figcaption>

            <blockquote className="story__bubble">
              <p>Techofes has been CEG&rsquo;s loudest tradition since 1948.</p>
              <span>— the long version, told in panels</span>
            </blockquote>
          </figure>

          <div className="story__body reveal" style={delay(140)}>
            <p>
              Techofes is the inter-college cultural festival of the College of Engineering,
              Guindy — CEG — at Anna University in Chennai. It began in 1948 and has run as a
              student festival ever since, built each year by the Students Association and the
              Arts Society.
            </p>
            <p>
              Four days of competition and performance take over the campus: music and dance,
              theatre and debate, fine arts, gaming, photography and workshops. Then the lights
              go up on the open-air stage and the nights belong to the whole city.
            </p>
            <p>
              Every edition gets its own theme. This one is drawn in ink: panels, gutters,
              halftone and four characters who keep the whole universe spinning.
            </p>
          </div>
        </div>

        <dl className="story__facts" aria-label="Festival facts">
          {facts.map((fact, index) => (
            <div className="story__fact reveal" key={fact.value} style={delay(index * 60)}>
              <dt>{fact.value}</dt>
              <dd>{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}