import { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';
import './BlogPage.css';

// SVG Icons
const Icons = {
  Close: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Clock: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Calendar: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  User: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Camera: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  ),
  Share: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Mail: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
};

const ALL_ARTICLES = siteData.blog || [];

export default function BlogPage() {
  const [activeArticle, setActiveArticle] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [heroRef, heroVisible] = useInView();

  useEffect(() => {
    document.title = 'Cinema Journal & Production Logs — Gyan CineArt';
  }, []);

  // Lock body scroll cleanly when reader modal is open
  useEffect(() => {
    if (activeArticle) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [activeArticle]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activeArticle) {
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  // Featured article (first with featured: true, or first in list)
  const featuredArticle = useMemo(() => {
    return ALL_ARTICLES.find((a) => a.featured) || ALL_ARTICLES[0];
  }, []);

  // Remaining articles for the grid
  const gridArticles = useMemo(() => {
    if (!featuredArticle) return ALL_ARTICLES;
    return ALL_ARTICLES.filter((a) => a.id !== featuredArticle.id);
  }, [featuredArticle]);

  const handleCopyLink = (article) => {
    const url = window.location.origin + '/blog#' + article.id;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 3000);
  };

  return (
    <main className="blog-page">
      {/* Page Hero */}
      <section className="blog-hero" aria-label="Cinema Journal">
        <div className="container">
          <div ref={heroRef} className={`blog-hero__content ${heroVisible ? 'blog-hero__content--visible' : ''}`}>
            <h1 className="cinema-heading blog-hero__title">
              CINEMA JOURNAL<span className="accent-dot">.</span>
            </h1>
            <p className="blog-hero__lead">
              Technical deep-dives, field logs, and craft perspectives from the Gyan CineArt production team — cinematography, virtual production, and international co-production.
            </p>
            <div className="blog-hero__meta">
              <span className="blog-hero__count">{ALL_ARTICLES.length} Dispatches</span>
              <span className="blog-hero__sep">·</span>
              <span className="blog-hero__cats">Behind The Lens · Tech & Craft · Directing · Industry</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article Banner */}
      {featuredArticle && (
        <section className="blog-featured-section" aria-label="Featured Dispatch">
          <div className="container">
            <div className="blog-section__header">
              <h2 className="blog-section__label">Featured Dispatch</h2>
            </div>
            <div className="blog-featured-card cinematic-card">
              <div className="featured-card__media" onClick={() => setActiveArticle(featuredArticle)}>
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="featured-card__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="featured-card__overlay" />
                <span className="featured-card__badge">Featured</span>
              </div>

              <div className="featured-card__body">
                <h1
                  className="cinema-heading featured-card__title"
                  onClick={() => setActiveArticle(featuredArticle)}
                >
                  {featuredArticle.title}
                </h1>

                <div className="featured-card__meta">
                  <span className="featured-card__cat">{featuredArticle.category}</span>
                  <span className="meta-sep">•</span>
                  <span className="featured-card__time">
                    <Icons.Clock /> {featuredArticle.readTime}
                  </span>
                  <span className="meta-sep">•</span>
                  <span className="featured-card__date">
                    <Icons.Calendar /> {featuredArticle.date}
                  </span>
                </div>

                <p className="featured-card__excerpt">{featuredArticle.excerpt}</p>

                {/* Specs Pill Summary */}
                {featuredArticle.specs && (
                  <div className="featured-card__specs">
                    <span className="spec-chip">
                      {featuredArticle.specs.camera || featuredArticle.specs.engine}
                    </span>
                    {featuredArticle.specs.location && (
                      <span className="spec-chip">{featuredArticle.specs.location}</span>
                    )}
                  </div>
                )}

                <div className="featured-card__footer">
                  <div className="featured-card__author">
                    <div className="author-info">
                      <span className="author-name">{featuredArticle.author}</span>
                      <span className="author-role">{featuredArticle.authorRole}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(featuredArticle)}
                    className="btn-gold-primary featured-card__cta"
                  >
                    <span>READ COMPLETE DISPATCH</span>
                    <Icons.ArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Journal Articles Grid */}
      <section className="blog-grid-section section" aria-label="Journal Articles">
        <div className="container">
          <div className="blog-section__header">
            <h2 className="blog-section__label">Latest Dispatches</h2>
            <span className="blog-section__count">{gridArticles.length} articles</span>
          </div>
          <div className="blog-cards-grid">
            {gridArticles.map((article) => (
              <article
                key={article.id}
                className="blog-item-card cinematic-card"
                onClick={() => setActiveArticle(article)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveArticle(article);
                  }
                }}
                aria-label={`Read ${article.title}`}
              >
                <div className="item-card__media">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="item-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="item-card__overlay" />
                  <span className="item-card__badge">{article.category}</span>
                </div>

                <div className="item-card__body">
                  <div className="item-card__meta">
                    <span className="item-card__time">{article.readTime}</span>
                    <span className="meta-sep">•</span>
                    <span className="item-card__date">{article.date}</span>
                  </div>

                  <h3 className="item-card__title">{article.title}</h3>
                  <p className="item-card__excerpt">{article.excerpt}</p>

                  {/* Tag Chips */}
                  {article.tags && (
                    <div className="item-card__tags">
                      {article.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag-pill">#{tag}</span>
                      ))}
                    </div>
                  )}

                  <div className="item-card__footer">
                    <div className="item-card__author">
                      <span className="author-mini-name">{article.author}</span>
                    </div>
                    <span className="item-card__read-link">
                      <span>Read dispatch</span>
                      <Icons.ArrowRight />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Dispatch Subscription */}
      <section className="blog-dispatch-sub section" aria-label="Subscribe to Journal">
        <div className="container">
          <div className="dispatch-sub-card cinematic-card">
            <div className="dispatch-sub__content">
              <div className="dispatch-sub__icon">
                <Icons.Mail />
              </div>
              <h2 className="cinema-heading dispatch-sub__title">
                SUBSCRIBE TO PRODUCTION FIELD NOTES<span className="accent-dot">.</span>
              </h2>
              <p className="dispatch-sub__desc">
                Receive technical camera breakdowns, behind-the-scenes Unreal Engine case studies, and festival distribution analyses directly to your inbox. Zero spam.
              </p>

              {newsletterSubscribed ? (
                <div className="dispatch-sub__success">
                  <div className="success-check"><Icons.Check /></div>
                  <span className="success-text">Thank you for subscribing! Your first dispatch will arrive shortly.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="dispatch-sub__form">
                  <input
                    type="email"
                    required
                    placeholder="Enter your work or studio email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="dispatch-input"
                    aria-label="Email address"
                  />
                  <button type="submit" className="btn-gold-primary dispatch-submit-btn">
                    <span>JOIN FIELD LOG</span>
                    <Icons.ArrowRight />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full Article Reader Modal (Portaled directly to document.body) */}
      {activeArticle && createPortal(
        <div
          className="blog-modal-overlay"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-article-title"
        >
          <div
            className="blog-modal-content cinematic-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dedicated Top Right Close Button */}
            <button
              type="button"
              className="blog-modal-close"
              onClick={() => setActiveArticle(null)}
              aria-label="Close modal"
            >
              <Icons.Close />
            </button>

            {/* Modal Header Metadata */}
            <div className="blog-modal-header">
              <div className="blog-modal-meta-top">
                <span className="blog-modal-badge">{activeArticle.category}</span>
                <span className="blog-modal-reading">
                  <Icons.Clock /> {activeArticle.readTime}
                </span>
                <span className="meta-sep">•</span>
                <span className="blog-modal-date">
                  <Icons.Calendar /> {activeArticle.date}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyLink(activeArticle)}
                  className="blog-modal-share-btn"
                  title="Copy article link"
                >
                  <Icons.Share />
                  <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
                </button>
              </div>

              <h2 id="modal-article-title" className="cinema-heading blog-modal-title">
                {activeArticle.title}
              </h2>

              <div className="blog-modal-author-row">
                <div className="author-avatar"><Icons.User /></div>
                <div className="author-info">
                  <span className="author-name">{activeArticle.author}</span>
                  <span className="author-role">{activeArticle.authorRole}</span>
                </div>
              </div>
            </div>

            {/* Modal Hero Image */}
            <div className="blog-modal-hero-image">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                loading="lazy"
                decoding="async"
              />
              <div className="blog-modal-hero-gradient" />
            </div>

            {/* Technical Specifications Bar */}
            {activeArticle.specs && (
              <div className="blog-modal-specs-bar">
                <div className="specs-bar-title">
                  <Icons.Camera />
                  <span>PRODUCTION SPECIFICATIONS &amp; CAMERA GEAR</span>
                </div>
                <div className="specs-bar-grid">
                  {Object.entries(activeArticle.specs).map(([key, val]) => (
                    <div key={key} className="spec-bar-item">
                      <span className="spec-bar-label">{key.toUpperCase()}</span>
                      <span className="spec-bar-value">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Narrative & Field Log Body Sections */}
            {activeArticle.content && (
              <>
                <div className="blog-modal-section">
                  <h3 className="blog-modal-section-title">
                    <span className="accent-bar" />
                    <span>FIELD LOG DISPATCH &amp; NARRATIVE</span>
                  </h3>
                  <p className="blog-modal-lead-text">{activeArticle.content.intro}</p>
                </div>

                {activeArticle.content.pullQuote && (
                  <blockquote className="blog-modal-pullquote">
                    <span className="quote-mark">“</span>
                    <p className="quote-text">{activeArticle.content.pullQuote}</p>
                  </blockquote>
                )}

                <div className="blog-modal-sections-list">
                  {activeArticle.content.sections?.map((sec, idx) => (
                    <div key={idx} className="blog-modal-sub-section">
                      <h4 className="blog-modal-sub-heading">{sec.heading}</h4>
                      <p className="blog-modal-sub-body">{sec.body}</p>
                    </div>
                  ))}
                </div>

                {activeArticle.content.takeaways && (
                  <div className="blog-modal-takeaways-box">
                    <div className="takeaways-header">
                      <h4>Key technical &amp; creative takeaways</h4>
                    </div>
                    <ul className="takeaways-checklist">
                      {activeArticle.content.takeaways.map((item, tIdx) => (
                        <li key={tIdx}>
                          <span className="check-icon"><Icons.Check /></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {/* Tags Row */}
            {activeArticle.tags && (
              <div className="blog-modal-tags">
                <span className="tags-label">TOPIC TAGS:</span>
                <div className="tags-chips">
                  {activeArticle.tags.map((t) => (
                    <span key={t} className="blog-tool-pill">#{t}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Author Bio Box */}
            <div className="blog-modal-author-card">
              <div className="author-card-avatar"><Icons.User /></div>
              <div className="author-card-body">
                <span className="author-card-kicker">ARTICLE AUTHOR</span>
                <h4 className="author-card-name">{activeArticle.author}</h4>
                <p className="author-card-role">{activeArticle.authorRole} at Gyan CineArt</p>
                <p className="author-card-desc">
                  Spearheading cinematographic exploration, Unreal Engine real-time camera tracking, and director-driven narrative drama across Australia and South Asia.
                </p>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="blog-modal-actions">
              <button
                type="button"
                className="btn-gold-primary"
                onClick={() => setActiveArticle(null)}
              >
                <span>← RETURN TO ALL DISPATCHES</span>
              </button>
              <Link
                to="/contact"
                className="btn-cinema-outline"
                onClick={() => setActiveArticle(null)}
              >
                <span>COLLABORATE WITH OUR TEAM →</span>
              </Link>
            </div>
          </div>
        </div>,
        document.body
      )}
    </main>
  );
}
