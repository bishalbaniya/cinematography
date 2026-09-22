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
            <img
              src="/images/logo.png"
              alt="Gyan CineArt — Film Production Services"
              className="footer__logo-img"
            />
          </Link>
          <p className="footer__brand-desc">
            Bridging creativity and cinematic resources between Sydney and Kathmandu to craft powerful stories that resonate across global screens.
          </p>
        </div>

        {/* Navigation */}
        <nav className="footer__col" aria-label="Footer navigation">
          <span className="footer__col-heading">EXPLORE</span>
          <Link to="/services" className="footer__link">Film Production Services</Link>
          <Link to="/work" className="footer__link">Featured Filmography</Link>
          <Link to="/about" className="footer__link">Creative Philosophy</Link>
          <Link to="/contact" className="footer__link">Contact &amp; Bookings</Link>
        </nav>

        {/* Social */}
        <div className="footer__col">
          <span className="footer__col-heading">CONNECT</span>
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
        <div className="footer__col">
          <span className="footer__col-heading">DIRECT CONTACT</span>
          <a href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`} className="footer__link footer__link--highlight">
            {siteData.contact.phone}
          </a>
          <a href={`mailto:${siteData.contact.email}`} className="footer__link footer__link--highlight">
            {siteData.contact.email}
          </a>
          <span className="footer__location-info">Sydney, Australia · Kathmandu, Nepal</span>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom container">
        <span className="footer__copy">© {new Date().getFullYear()} Gyan CineArt. All rights reserved.</span>
        <span className="footer__tagline">STORIES BEYOND BORDERS</span>
      </div>
    </footer>
  );
}
