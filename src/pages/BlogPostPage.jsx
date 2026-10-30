import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { siteData } from '../data/siteData';
import './BlogPostPage.css';

export default function BlogPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const article = siteData.blog?.find((a) => a.id === id);

  useEffect(() => {
    if (article) {
      document.title = `${article.title} — Cinema Journal — Gyan CineArt`;
    } else {
      document.title = 'Dispatch Not Found — Gyan CineArt';
    }
  }, [article]);

  const handleClose = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/blog');
    }
  };

  if (!article) {
    return (
      <main className="blog-post-page">
        <div className="container blog-post__not-found cinematic-card">
          <h1 className="cinema-heading blog-post__not-found-title">
            DISPATCH NOT FOUND<span className="accent-dot">.</span>
          </h1>
          <p className="blog-post__not-found-text">
            The requested journal essay or technical dispatch could not be found.
          </p>
          <Link to="/blog" className="btn-gold-primary">
            <span>← RETURN TO JOURNAL ARCHIVES</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="blog-post-page">
      {/* Main Dedicated Article Content Container */}
      <div className="container blog-post__container">
        {/* 1. Article Header Masthead */}
        <header className="blog-post__header">
          <div className="blog-post__category-bar">
            <span className="blog-post__category-pill">{article.category}</span>
          </div>

          <h1 className="cinema-heading blog-post__title">
            {article.title}<span className="accent-dot">.</span>
          </h1>

          <div className="blog-post__byline">
            <div className="blog-post__author-block">
              <span className="blog-post__author-name">{article.author}</span>
              <span className="blog-post__author-role">{article.authorRole}</span>
            </div>
            <div className="blog-post__dates">
              <span>PUBLISHED {article.date}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </header>

        {/* 2. Full Widescreen Cinema Photography */}
        <div className="blog-post__hero-visual">
          <img
            src={article.image}
            alt={article.title}
            className="blog-post__hero-img"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        {/* 3. Technical Camera & Optics Specifications */}
        {article.specs && (
          <section className="blog-post__specs-table" aria-label="Production Gear Specifications">
            <div className="blog-post__specs-header">PRODUCTION ARCHIVE SPECIFICATIONS</div>
            <div className="blog-post__specs-grid">
              {Object.entries(article.specs).map(([key, val]) => (
                <div key={key} className="blog-post__spec-cell">
                  <span className="spec-cell-label">{key}</span>
                  <span className="spec-cell-val">{val}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Deep Narrative Essay Flow */}
        {article.content && (
          <article className="blog-post__narrative-flow">
            {article.content.intro && (
              <p className="blog-post__lead-paragraph">
                {article.content.intro}
              </p>
            )}

            {article.content.pullQuote && (
              <blockquote className="blog-post__pullquote-box">
                <div className="blog-post__quote-symbol">“</div>
                <p className="blog-post__quote-text">{article.content.pullQuote}</p>
              </blockquote>
            )}

            {article.content.sections?.map((sec, sIdx) => (
              <div key={sIdx} className="blog-post__sub-section">
                <h2 className="blog-post__sub-title">{sec.heading}</h2>
                <p className="blog-post__sub-text">{sec.body}</p>
              </div>
            ))}

            {article.content.takeaways && (
              <div className="blog-post__takeaways-card">
                <div className="blog-post__takeaways-heading">KEY PRODUCTION FINDINGS &amp; FIELD LESSONS</div>
                <div className="blog-post__takeaways-list">
                  {article.content.takeaways.map((item, tIdx) => (
                    <div key={tIdx} className="blog-post__takeaways-item">
                      <span className="takeaway-bullet">✦</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </article>
        )}

        {/* 5. Author Contributor Citation Card */}
        <footer className="blog-post__author-bio">
          <div className="blog-post__author-avatar">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div className="blog-post__author-details">
            <span className="author-kicker">CONTRIBUTOR PROFILE</span>
            <h3 className="author-fullname">{article.author}</h3>
            <span className="author-creds">{article.authorRole} · Gyan CineArt</span>
            <p className="author-statement">
              Spearheading cinematographic exploration, Unreal Engine real-time camera tracking, and director-driven narrative drama across Australia and South Asia.
            </p>
          </div>
        </footer>

        {/* 6. Bottom Navigation Actions */}
        <div className="blog-post__footer-actions">
          <button
            type="button"
            className="btn-gold-primary"
            onClick={handleClose}
          >
            <span>← RETURN TO ALL ESSAYS</span>
          </button>
          <Link
            to="/contact"
            className="btn-cinema-outline"
          >
            <span>INQUIRE WITH PRODUCTION UNIT →</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
