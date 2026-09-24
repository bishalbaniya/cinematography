import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import './PlaceholderPage.css';

const pageTitles = {
  '/services': 'SERVICES',
  '/portfolio': 'PORTFOLIO',
  '/work': 'PORTFOLIO',
  '/about': 'ABOUT',
  '/blog': 'BLOG',
};

export default function PlaceholderPage() {
  const location = useLocation();
  const heading = pageTitles[location.pathname] || 'COMING SOON';

  useEffect(() => {
    document.title = `${heading} — Gyan CineArt`;
    window.scrollTo(0, 0);
  }, [heading]);

  return (
    <main className="subpage">
      <div className="container subpage__container">
        <div className="subpage__card cinematic-card">
          <h1 className="cinema-heading subpage__headline">
            {heading}<span className="accent-dot">.</span>
          </h1>

          <div className="subpage__status-pill">
            <span className="pulse-dot" />
            <span>COMING SOON</span>
          </div>

          <p className="subpage__subtext">
            This section is currently in production. Check back soon for full details.
          </p>

          <div className="subpage__actions">
            <Link to="/" className="btn-gold-primary">
              <span>← RETURN TO HOMEPAGE</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
