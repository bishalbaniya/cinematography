import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner container">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo" aria-label="Gyan CineArt — Home">
            <span className="footer__logo-name">{siteData.brand.name}</span>
            <span className="footer__logo-tagline">{siteData.brand.tagline}</span>
          </Link>
          <p className="footer__brand-desc">
            {siteData.contact.locations}
          </p>
        </div>

        {/* Navigation */}
        <nav className="footer__nav" aria-label="Footer navigation">
          <span className="footer__col-heading label">Navigation</span>
          {siteData.nav.map((item) => (
            <Link key={item.path} to={item.path} className="footer__link">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Social */}
        <div className="footer__social">
          <span className="footer__col-heading label">Connect</span>
          {siteData.social.map((s) => (
            <a
              key={s.name}
              href={s.url}
              className="footer__link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.name} (opens in new tab)`}
            >
              {s.name}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div className="footer__contact">
          <span className="footer__col-heading label">Contact</span>
          <a href={`tel:${siteData.contact.phone}`} className="footer__link">
            {siteData.contact.phone}
          </a>
          <a href={`mailto:${siteData.contact.email}`} className="footer__link">
            {siteData.contact.email}
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom container">
        <span className="footer__copy">© {new Date().getFullYear()} Gyan CineArt. All rights reserved.</span>
        <span className="footer__tagline">Stories Beyond Borders</span>
      </div>
    </footer>
  );
}
