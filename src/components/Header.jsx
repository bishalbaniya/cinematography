import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import { useScrollPosition } from '../hooks/useAnimations';
import './Header.css';
import { FALLBACK_IMAGE } from '../lib/utils';

export default function Header() {
  const { siteData } = useSiteData();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const scrollY = useScrollPosition();
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);

  const scrolled = scrollY > 20;

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      setMenuOpen(false);
    }
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navLinks = siteData.nav;

  const handleNavClick = (path) => {
    if (menuOpen) setMenuOpen(false);

    // If navigating to current page, perform instant smooth scroll to top
    if (location.pathname === path) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
      });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    } else {
      // Clear cached return scroll so clicking header navigation always opens at top
      if (path === '/about') sessionStorage.removeItem('about_scroll_pos');
      if (path === '/portfolio') sessionStorage.removeItem('portfolio_scroll_pos');
      if (path === '/blog') sessionStorage.removeItem('blog_scroll_pos');

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant',
      });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  };

  return (
    <>
      <header
        className={`header ${scrolled ? 'header--scrolled' : ''} ${loaded ? 'header--loaded' : ''} ${menuOpen ? 'header--menu-open' : ''}`}
        role="banner"
      >
        <div className="header__inner container">
          {/* Logo with official brand emblem */}
          <Link
            to="/"
            className="header__logo"
            aria-label="Gyan CineArt — Home"
            onClick={() => handleNavClick('/')}
          >
            <img
              src={siteData.brand?.logo || FALLBACK_IMAGE}
              alt={`${siteData.brand?.name || 'Gyan CineArt'} — Film Production Services`}
              className="header__logo-img"
              width="180"
              height="52"
              decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
            />
          </Link>

          {/* Desktop Multi-Page Nav */}
          <nav className="header__nav" aria-label="Main navigation">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`header__nav-link ${location.pathname === item.path ? 'header__nav-link--active' : ''}`}
                onClick={() => handleNavClick(item.path)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Action Button */}
          <div className="header__action">
            <Link
              to="/contact"
              className="header__contact-btn"
              onClick={() => handleNavClick('/contact')}
            >
              <span>GET IN TOUCH</span>
              <span className="header__contact-arrow">→</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle — Single clean X button when open */}
          <button
            type="button"
            className={`header__menu-btn ${menuOpen ? 'header__menu-btn--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className="header__menu-btn-line" />
            <span className="header__menu-btn-line" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Ambient background glow */}
        <div className="mobile-menu__ambient-glow" aria-hidden="true" />

        <div className="mobile-menu__content">
          <nav className="mobile-menu__nav" aria-label="Mobile navigation">
            {navLinks.map((item, i) => (
              <Link
                key={item.label}
                to={item.path}
                className={`mobile-menu__link ${location.pathname === item.path ? 'mobile-menu__link--active' : ''}`}
                style={{ transitionDelay: menuOpen ? `${0.08 + i * 0.05}s` : '0s' }}
                onClick={() => handleNavClick(item.path)}
              >
                {item.label}
              </Link>
            ))}

            <Link
              to="/contact"
              className="btn-gold-primary mobile-menu__cta"
              onClick={() => handleNavClick('/contact')}
            >
              <span>GET IN TOUCH</span>
              <span>→</span>
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
