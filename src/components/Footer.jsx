import { Link, useLocation } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import './Footer.css';
import { FALLBACK_IMAGE } from '../lib/utils';

const socialIcons = {
  Instagram: (
    <svg className="footer__social-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  ),
  Facebook: (
    <svg className="footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  ),
  X: (
    <svg className="footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  LinkedIn: (
    <svg className="footer__social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
    </svg>
  ),
};

export default function Footer() {
  const { siteData } = useSiteData();
  const location = useLocation();

  const handleNavClick = (path) => () => {
    if (location.pathname === path) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner container">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo" aria-label="Gyan CineArt — Home" onClick={handleNavClick('/')}>
            <img
              src={siteData.brand?.logo || FALLBACK_IMAGE}
              alt={`${siteData.brand?.name || 'Gyan CineArt'} — Film Production Services`}
              className="footer__logo-img"
              width="180"
              height="52"
              loading="lazy"
              decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
            />
          </Link>
          <p className="footer__brand-desc">
            {siteData.brand?.footerDesc || 'Bridging creativity and cinematic resources between Sydney and Kathmandu to craft powerful stories that resonate across global screens.'}
          </p>
        </div>

        {/* Navigation */}
        <nav className="footer__col" aria-label="Footer navigation">
          <span className="footer__col-heading">Explore</span>
          <Link to="/about" className="footer__link" onClick={handleNavClick('/about')}>About Gyan CineArt</Link>
          <Link to="/services" className="footer__link" onClick={handleNavClick('/services')}>Production Services</Link>
          <Link to="/portfolio" className="footer__link" onClick={handleNavClick('/portfolio')}>Film Portfolio</Link>
          <Link to="/blog" className="footer__link" onClick={handleNavClick('/blog')}>Blog</Link>
          <Link to="/contact" className="footer__link" onClick={handleNavClick('/contact')}>Contact &amp; Bookings</Link>
        </nav>

        {/* Social */}
        <div className="footer__col">
          <span className="footer__col-heading">Connect</span>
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
          <span className="footer__col-heading">Contact</span>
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
        <span className="footer__tagline">Stories beyond borders</span>
      </div>
    </footer>
  );
}
