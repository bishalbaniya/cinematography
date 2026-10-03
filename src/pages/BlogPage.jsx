import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';
import './BlogPage.css';

// SVG Icons
const Icons = {
  Search: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Close: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

const CATEGORIES = [
  { id: 'all', label: 'ALL DISPATCHES' },
  { id: 'Behind The Lens', label: 'BEHIND THE LENS' },
  { id: 'Tech & Craft', label: 'TECH & CRAFT' },
  { id: 'Directing Craft', label: 'DIRECTING CRAFT' },
  { id: 'Industry & Logistics', label: 'INDUSTRY & LOGISTICS' },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [heroRef, heroVisible] = useInView();


  useEffect(() => {
    document.title = 'Cinema Journal & Production Logs — Gyan CineArt';
    window.scrollTo(0, 0);
  }, []);

  // Lock body scroll when reader modal is open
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

  // Filtered Articles
  const filteredArticles = useMemo(() => {
    return ALL_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        (article.tags && article.tags.some((tag) => tag.toLowerCase().includes(query))) ||
        (article.author && article.author.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  // Featured article (first with featured: true, or first in list)
  const featuredArticle = useMemo(() => {
    return (
      filteredArticles.find((a) => a.featured) ||
      (selectedCategory === 'all' && !searchQuery ? filteredArticles[0] : null)
    );
  }, [filteredArticles, selectedCategory, searchQuery]);

  // Remaining articles for the grid
  const gridArticles = useMemo(() => {
    if (!featuredArticle) return filteredArticles;
    return filteredArticles.filter((a) => a.id !== featuredArticle.id);
  }, [filteredArticles, featuredArticle]);

  // Category Counts
  const categoryCounts = useMemo(() => {
    const counts = { all: ALL_ARTICLES.length };
    ALL_ARTICLES.forEach((a) => {
      counts[a.category] = (counts[a.category] || 0) + 1;
    });
    return counts;
  }, []);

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
      {/* Ambient background glows */}
      <div className="blog-ambient-glow blog-ambient-glow--1" aria-hidden="true" />
      <div className="blog-ambient-glow blog-ambient-glow--2" aria-hidden="true" />

      {/* 1. Hero Section */}
      <section className="blog-hero section" aria-label="Blog Overview">
        <div className="container">
          <div
            ref={heroRef}
            className={`blog-hero__content ${heroVisible ? 'blog-hero__content--visible' : ''}`}
          >
            <div className="blog-hero__badge">
              <span className="hero-badge__glow-dot" />
              <span className="hero-badge__text">CINEMA JOURNAL &amp; FIELD LOGS</span>
            </div>

            <h1 className="cinema-heading blog-hero__title">
              THE DIRECTOR’S NOTEBOOK<span className="accent-dot">.</span>
            </h1>

            <p className="blog-hero__lead">
              Field dispatches, high-altitude expedition notes, Unreal Engine 5 virtual production workflows, and cross-border filmmaking case studies between Sydney and Kathmandu.
            </p>

            {/* Quick Stat Bar */}
            <div className="blog-hero__stats">
              <div className="blog-stat-item">
                <span className="blog-stat-val">06</span>
                <span className="blog-stat-lbl">TECHNICAL ESSAYS</span>
              </div>
              <div className="blog-stat-divider" />
              <div className="blog-stat-item">
                <span className="blog-stat-val">04</span>
                <span className="blog-stat-lbl">CORE DISCIPLINES</span>
              </div>
              <div className="blog-stat-divider" />
              <div className="blog-stat-item">
                <span className="blog-stat-val">24/7</span>
                <span className="blog-stat-lbl">SYDNEY ⇄ KATHMANDU</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Search & Category Filters Bar */}
      <section className="blog-filter-section section" aria-label="Filter Journal Articles">
        <div className="container">
          <div className="blog-controls-card cinematic-card">
            {/* Search Box */}
            <div className="blog-search-box">
              <span className="search-icon" aria-hidden="true">
                <Icons.Search />
              </span>
              <input
                type="text"
                placeholder="Search by camera, technique, location, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="blog-search-input"
                aria-label="Search articles"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="search-clear-btn"
                  aria-label="Clear search"
                >
                  <Icons.Close />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="blog-categories-wrap" role="tablist" aria-label="Filter categories">
              {CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.id] || 0;
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`blog-cat-pill ${isActive ? 'blog-cat-pill--active' : ''}`}
                  >
                    <span>{cat.label}</span>
                    <span className="blog-cat-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Article Banner (if present) */}
      {featuredArticle && (
        <section className="blog-featured-section section" aria-label="Featured Dispatch">
          <div className="container">
            <div className="blog-featured-card cinematic-card">
              <div className="featured-card__media" onClick={() => setActiveArticle(featuredArticle)}>
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="featured-card__img"
                  loading="eager"
                />
                <div className="featured-card__overlay" />
                <span className="featured-card__badge">
                  <span className="spark-icon">✦</span> FEATURED DISPATCH
                </span>
              </div>

              <div className="featured-card__body">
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

                <h2
                  className="cinema-heading featured-card__title"
                  onClick={() => setActiveArticle(featuredArticle)}
                >
                  {featuredArticle.title}
                </h2>

                <p className="featured-card__excerpt">{featuredArticle.excerpt}</p>

                {/* Specs Pill Summary */}
                {featuredArticle.specs && (
                  <div className="featured-card__specs">
                    <div className="spec-chip">
                      <Icons.Camera />
                      <span>{featuredArticle.specs.camera || featuredArticle.specs.engine}</span>
                    </div>
                    {featuredArticle.specs.location && (
                      <div className="spec-chip">
                        <span>📍 {featuredArticle.specs.location}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="featured-card__footer">
                  <div className="featured-card__author">
                    <div className="author-avatar"><Icons.User /></div>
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

      {/* 4. Journal Articles Grid */}
      <section className="blog-grid-section section" aria-label="Journal Articles">
        <div className="container">
          {gridArticles.length > 0 ? (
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
                    />
                    <div className="item-card__overlay" />
                    <span className="item-card__badge">{article.category}</span>
                  </div>

                  <div className="item-card__body">
                    <div className="item-card__meta">
                      <span className="item-card__time">
                        <Icons.Clock /> {article.readTime}
                      </span>
                      <span className="meta-sep">•</span>
                      <span className="item-card__date">
                        <Icons.Calendar /> {article.date}
                      </span>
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
                        <span>READ DISPATCH</span>
                        <Icons.ArrowRight />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="blog-empty-state cinematic-card">
              <div className="empty-icon"><Icons.Search /></div>
              <h3 className="empty-title">No Dispatches Found</h3>
              <p className="empty-desc">
                No technical logs matched your filter criteria “{searchQuery}”. Try clearing your search or switching categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="btn-gold-primary"
              >
                <span>RESET ALL FILTERS</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Newsletter / Dispatch Subscription */}
      <section className="blog-dispatch-sub section" aria-label="Subscribe to Journal">
        <div className="container">
          <div className="dispatch-sub-card cinematic-card">
            <div className="dispatch-sub__content">
              <div className="dispatch-sub__icon">
                <Icons.Mail />
              </div>
              <span className="dispatch-sub__label">THE CINEMATIC FIELD LOG</span>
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

      {/* 6. Full Article Reader Modal / Drawer */}
      {activeArticle && (
        <div
          className="article-modal-backdrop"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-article-title"
        >
          <div
            className="article-modal-sheet cinematic-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Controls */}
            <div className="modal-nav-bar">
              <div className="modal-nav-left">
                <span className="modal-nav-badge">{activeArticle.category}</span>
                <span className="modal-nav-reading">{activeArticle.readTime}</span>
              </div>

              <div className="modal-nav-actions">
                <button
                  type="button"
                  onClick={() => handleCopyLink(activeArticle)}
                  className="modal-action-btn"
                  title="Copy Article Link"
                >
                  <Icons.Share />
                  <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="modal-close-btn"
                  aria-label="Close article reader"
                >
                  <Icons.Close />
                </button>
              </div>
            </div>

            {/* Modal Hero Banner */}
            <div className="modal-hero">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="modal-hero__img"
              />
              <div className="modal-hero__overlay" />
              <div className="modal-hero__caption">
                <div className="modal-meta-row">
                  <span className="modal-meta-date"><Icons.Calendar /> {activeArticle.date}</span>
                  <span className="meta-sep">•</span>
                  <span className="modal-meta-author"><Icons.User /> By {activeArticle.author} ({activeArticle.authorRole})</span>
                </div>
                <h1 id="modal-article-title" className="cinema-heading modal-hero__title">
                  {activeArticle.title}
                </h1>
              </div>
            </div>

            {/* Modal Body Content */}
            <div className="modal-body-container">
              {/* Technical Gear Specs Bar */}
              {activeArticle.specs && (
                <div className="modal-specs-box">
                  <div className="specs-box-title">
                    <Icons.Camera />
                    <span>PRODUCTION SPECIFICATIONS &amp; GEAR</span>
                  </div>
                  <div className="specs-box-grid">
                    {Object.entries(activeArticle.specs).map(([k, v]) => (
                      <div key={k} className="spec-box-item">
                        <span className="spec-box-label">{k.toUpperCase()}</span>
                        <span className="spec-box-value">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Lead Intro */}
              {activeArticle.content && (
                <>
                  <p className="modal-lead-para">{activeArticle.content.intro}</p>

                  {/* Pull Quote */}
                  {activeArticle.content.pullQuote && (
                    <blockquote className="modal-pullquote">
                      <span className="quote-mark">“</span>
                      <p className="quote-text">{activeArticle.content.pullQuote}</p>
                    </blockquote>
                  )}

                  {/* Body Sections */}
                  <div className="modal-sections-list">
                    {activeArticle.content.sections?.map((sec, sIdx) => (
                      <div key={sIdx} className="modal-content-section">
                        <h3 className="modal-section-heading">{sec.heading}</h3>
                        <p className="modal-section-body">{sec.body}</p>
                      </div>
                    ))}
                  </div>

                  {/* Key Takeaways Card */}
                  {activeArticle.content.takeaways && (
                    <div className="modal-takeaways-card">
                      <h4 className="takeaways-title">
                        <span className="spark-dot">✦</span> KEY TECHNICAL &amp; CREATIVE TAKEAWAYS
                      </h4>
                      <ul className="takeaways-list">
                        {activeArticle.content.takeaways.map((item, tIdx) => (
                          <li key={tIdx} className="takeaway-item">
                            <span className="takeaway-icon"><Icons.Check /></span>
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
                <div className="modal-tags-row">
                  <span className="tags-label">CATEGORIES &amp; TAGS:</span>
                  <div className="tags-list">
                    {activeArticle.tags.map((t) => (
                      <span key={t} className="modal-tag-chip">#{t}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Author Card Footer */}
              <div className="modal-author-bio">
                <div className="author-bio-avatar"><Icons.User /></div>
                <div className="author-bio-info">
                  <span className="author-bio-label">WRITTEN BY</span>
                  <h4 className="author-bio-name">{activeArticle.author}</h4>
                  <p className="author-bio-role">{activeArticle.authorRole} at Gyan CineArt</p>
                  <p className="author-bio-desc">
                    Spearheading cinematographic exploration, Unreal Engine real-time camera tracking, and director-driven narrative drama across Australia and South Asia.
                  </p>
                </div>
              </div>

              {/* Modal Bottom Actions */}
              <div className="modal-bottom-actions">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="btn-gold-primary"
                >
                  <span>RETURN TO ALL DISPATCHES</span>
                </button>
                <Link
                  to="/contact"
                  className="btn-cinema-outline"
                  onClick={() => setActiveArticle(null)}
                >
                  <span>DISCUSS A PROJECT WITH OUR TEAM →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
