import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './PlaceholderPage.css';

const pageTitles = {
  '/work': 'Work',
  '/people': 'People',
  '/about': 'About',
  '/contact': 'Contact',
};

export default function PlaceholderPage() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'Page';

  useEffect(() => {
    document.title = `${title} — Gyan CineArt`;
  }, [title]);

  return (
    <main className="placeholder-page">
      <div className="placeholder-page__content container">
        <span className="label">{title}</span>
        <h1 className="placeholder-page__title">{title}</h1>
        <p className="placeholder-page__text">Coming soon.</p>
      </div>
    </main>
  );
}
