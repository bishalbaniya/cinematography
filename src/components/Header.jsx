import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteData } from '../data/siteData';
import { useScrollPosition } from '../hooks/useAnimations';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const scrollY = useScrollPosition();
  const location = useLocation();

  const scrolled = scrollY > 50;

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = [
    { label: 'HOME', path: '/' },
    { label: 'SERVICES', path: '/services' },
    { label: 'PORTFOLIO', path: '/work' },
    { label: 'ABOUT', path: '/about' },
    { label: 'CONTACT', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`header ${scrolled ? 'header--scrolled' : ''} ${loaded ? 'header--loaded' : ''}`}
        role="banner"
      >
        <div className="header__inner container">
          {/* Logo with golden aperture/lens emblem */}
          <Link to="/" className="header__logo" aria-label="Gyan CineArt — Home">
            <div className="header__logo-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" stroke="#e58e26" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="16" cy="16" r="9" stroke="#f59e0b" strokeWidth="1.8" />
                <path d="M16 7V16L22.5 22.5" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
                <circle cx="16" cy="16" r="3" fill="#f59e0b" />
              </svg>
            </div>
            <div className="header__logo-text">
              <span className="header__logo-name">{siteData.brand.name}</span>
              <span className="header__logo-tagline">{siteData.brand.tagline}</span>
            </div>
          </Link>

          {/* Desktop Multi-Page Nav */}
          <nav className="header__nav" aria-label="Main navigation">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`header__nav-link ${location.pathname === item.path ? 'header__nav-link--active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Action Button matching Reference Image 1 & 2 */}
          <div className="header__action">
            <Link to="/contact" className="header__contact-btn">
              <span>GET IN TOUCH</span>
              <span className="header__contact-arrow">→</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`header__menu-btn ${menuOpen ? 'header__menu-btn--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="header__menu-btn-line" />
            <span className="header__menu-btn-line" />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {navLinks.map((item, i) => (
            <Link
              key={item.label}
              to={item.path}
              className={`mobile-menu__link ${location.pathname === item.path ? 'mobile-menu__link--active' : ''}`}
              style={{ transitionDelay: menuOpen ? `${0.1 + i * 0.08}s` : '0s' }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="btn-gold-primary mobile-menu__cta"
            onClick={() => setMenuOpen(false)}
          >
            <span>GET IN TOUCH</span>
            <span>→</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
