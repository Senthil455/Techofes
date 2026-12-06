import { navLinks } from '../data/site';
import './footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="frame footer__top">
        <div className="footer__brand">
          <p className="footer__logo">Techofes</p>
          <p className="footer__tag">
            The inter-college cultural festival of College of Engineering, Guindy — Anna
            University, Chennai. Drawn as a comic for this concept.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <div>
            <h2>Explore</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>The festival</h2>
            <ul>
              <li>
                <a href="https://ceg.annauniv.edu/festivals.html" target="_blank" rel="noreferrer noopener">
                  CEG festivals <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a href="https://saasceg.in/" target="_blank" rel="noreferrer noopener">
                  SAAS CEG <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a href="https://www.annauniv.edu/" target="_blank" rel="noreferrer noopener">
                  Anna University <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="frame footer__bottom">
        <p>
          An individual homepage concept for Techofes. Not an official Techofes website or
          schedule. <span aria-hidden="true">·</span> © 2026
        </p>
        <p>
          Artwork generated for this concept · Original characters · Anton &amp; Archivo typefaces
          (SIL OFL) · Built with React
        </p>
      </div>

      <div className="footer__bleed" aria-hidden="true">
        <span>Techofes</span>
      </div>
    </footer>
  );
}
