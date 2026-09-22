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

  const scrolled = scrollY > 80;

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`header ${scrolled ? 'header--scrolled' : ''} ${loaded ? 'header--loaded' : ''}`}
        role="banner"
      >
        <div className="header__inner container">
          {/* Logo */}
          <Link to="/" className="header__logo" aria-label="Gyan CineArt — Home">
            <span className="header__logo-name">{siteData.brand.name}</span>
            <span className="header__logo-tagline">{siteData.brand.tagline}</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="header__nav" aria-label="Main navigation">
            {siteData.nav.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`header__nav-link ${location.pathname === item.path ? 'header__nav-link--active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu toggle */}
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

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {siteData.nav.map((item, i) => (
            <Link
              key={item.path}
              to={item.path}
              className="mobile-menu__link"
              style={{ transitionDelay: menuOpen ? `${0.1 + i * 0.08}s` : '0s' }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__footer">
          <span className="label">{siteData.brand.tagline}</span>
        </div>
      </div>
    </>
  );
}
