import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';
import './Footer.css';

const socialIcons = {
  Instagram: (
    <svg className="footer__social-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  ),
  YouTube: (
    <svg className="footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  Vimeo: (
    <svg className="footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.84 6.64c-.1 2.23-1.65 5.28-4.66 9.15-3.1 4.02-5.74 6.03-7.9 6.03-1.34 0-2.48-1.24-3.41-3.71-.62-2.28-1.24-4.55-1.86-6.83-.69-2.51-1.44-3.77-2.26-3.77-.18 0-.8.37-1.86 1.11L0 7.37C1.22 6.3 2.42 5.2 3.6 4.07c1.62-1.4 2.82-2.13 3.6-2.2 1.94-.18 3.14 1.15 3.6 3.99.55 3.39.93 5.51 1.14 6.37.62 2.89 1.3 4.34 2.05 4.34.58 0 1.29-.92 2.14-2.76.85-1.84 1.31-3.24 1.37-4.21.11-1.57-.45-2.36-1.68-2.36-.61 0-1.23.14-1.86.42 1.25-4.11 3.65-6.11 7.2-6.01 2.65.07 3.94 1.74 3.88 5.01z"/>
    </svg>
  ),
  LinkedIn: (
    <svg className="footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
    </svg>
  ),
};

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
          <Link to="/services" className="footer__link">Production Services</Link>
          <Link to="/work" className="footer__link">Selected Works</Link>
          <Link to="/about" className="footer__link">About Gyan CineArt</Link>
          <Link to="/contact" className="footer__link">Contact &amp; Bookings</Link>
        </nav>

        {/* Social */}
        <div className="footer__col">
          <span className="footer__col-heading">CONNECT</span>
          <div className="footer__social-list">
            {siteData.social.map((s) => (
              <a
                key={s.name}
                href={s.url}
                className="footer__social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.name} (opens in new tab)`}
              >
                <span className="footer__social-icon">{socialIcons[s.name]}</span>
                <span>{s.name}</span>
              </a>
            ))}
          </div>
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
