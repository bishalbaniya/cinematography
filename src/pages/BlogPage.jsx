import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import { useInView } from '../hooks/useAnimations';
import './BlogPage.css';
import { FALLBACK_IMAGE } from '../lib/utils';

export default function BlogPage() {
  const { siteData } = useSiteData();
  const navigate = useNavigate();
  const [heroRef, heroVisible] = useInView();

  useEffect(() => {
    document.title = 'Journal & Archives — Gyan CineArt';
  }, []);

  const allArticles = siteData.blog || [];
  const featured = allArticles[0];
  const listItems = allArticles.slice(1);

  const handleOpenArticle = (article) => {
    sessionStorage.setItem('blog_scroll_pos', String(window.scrollY));
    navigate(`/blog/${article.id}`);
  };

  return (
    <main className="cinema-archive-page">
      {/* 1. Prestige Monolithic Header */}
      <section className="archive-header" aria-label="Journal Masthead">
        <div className="container">
          <div ref={heroRef} className={`archive-header__content ${heroVisible ? 'archive-header--visible' : ''}`}>
            <span className="archive-header__kicker">FILM ARCHIVES &amp; DISPATCHES</span>
            <h1 className="cinema-heading archive-header__title">
              CINEMA JOURNAL<span className="accent-dot">.</span>
            </h1>
            <p className="archive-header__lead">
              Critical essays, camera optics analysis, and production logs from the front lines of cinematography in Sydney and Kathmandu.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Hero Feature Story */}
      {featured && (
        <section className="archive-featured-section" aria-label="Featured Story">
          <div className="container">
            <article
              className="archive-featured-card"
              onClick={() => handleOpenArticle(featured)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenArticle(featured);
                }
              }}
              aria-label={`Read featured story: ${featured.title}`}
            >
              <div className="featured-card__media">
                <img
                  src={featured.image || FALLBACK_IMAGE}
                  alt={featured.alt || featured.title}
                  className="featured-card__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
                />
              </div>

              <div className="featured-card__body">
                <div className="featured-card__meta">
                  <span className="featured-card__category">{featured.category}</span>
                  <span className="featured-card__dot">·</span>
                  <span>{featured.date}</span>
                  <span className="featured-card__dot">·</span>
                  <span>{featured.readTime}</span>
                </div>

                <h2 className="featured-card__title">
                  {featured.title}
                </h2>

                <p className="featured-card__excerpt">
                  {featured.excerpt}
                </p>

                <div className="featured-card__footer">
                  <div className="featured-card__byline">
                    <span className="byline-author">{featured.author}</span>
                    <span className="byline-role">{featured.authorRole}</span>
                  </div>
                  <span className="featured-card__read-link">
                    READ ARTICLE →
                  </span>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* 4. Editorial Archive Index (Subsequent Articles) */}
      {listItems.length > 0 && (
        <section className="archive-list-section" aria-label="Archive Index">
          <div className="container">
            <div className="archive-list-grid">
              {listItems.map((article) => (
                <article
                  key={article.id}
                  className="archive-story-card"
                  onClick={() => handleOpenArticle(article)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenArticle(article);
                    }
                  }}
                  aria-label={`Read ${article.title}`}
                >
                  <div className="story-card__media">
                    <img
                      src={article.image || FALLBACK_IMAGE}
                      alt={article.alt || article.title}
                      className="story-card__img"
                      loading="lazy"
                      decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
                    />
                  </div>

                  <div className="story-card__body">
                    <div className="story-card__meta">
                      <span className="story-card__category">{article.category}</span>
                      <span className="story-card__dot">·</span>
                      <span>{article.date}</span>
                    </div>

                    <h3 className="story-card__title">
                      {article.title}
                    </h3>

                    <p className="story-card__excerpt">
                      {article.excerpt}
                    </p>

                    <div className="story-card__footer">
                      <span className="story-card__author">{article.author}</span>
                      <span className="story-card__read-link">READ →</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
