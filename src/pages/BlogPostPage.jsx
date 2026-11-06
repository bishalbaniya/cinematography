import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import './BlogPostPage.css';
import { FALLBACK_IMAGE } from '../lib/utils';

export default function BlogPostPage() {
  const { id } = useParams();
  const { siteData } = useSiteData();

  const articles = siteData.blog || [];
  const articleIndex = articles.findIndex((a) => a.id === id);
  const article = articles[articleIndex];

  const prevArticle = articleIndex > 0 ? articles[articleIndex - 1] : articles[articles.length - 1];
  const nextArticle = articleIndex < articles.length - 1 ? articles[articleIndex + 1] : articles[0];

  // Immediately scroll to top whenever article ID changes (Next / Previous clicks)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [id]);

  useEffect(() => {
    if (article) {
      document.title = `${article.title} — Cinema Journal — Gyan CineArt`;
    } else {
      document.title = 'Dispatch Not Found — Gyan CineArt';
    }
  }, [article]);

  if (!article) {
    return (
      <main className="blog-post-page">
        <div className="container blog-post__not-found">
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
      <div className="container blog-post__container">
        
        {/* Top Breadcrumb Navigation */}
        <div className="blog-post__nav-bar">
          <Link to="/blog" className="blog-post__back-link">
            <span>←</span>
            <span>BACK TO JOURNAL &amp; DISPATCHES</span>
          </Link>
          <span className="blog-post__nav-cat">{article.category}</span>
        </div>

        {/* 1. Article Masthead */}
        <header className="blog-post__header">
          <div className="blog-post__meta-strip">
            <span className="blog-post__category-pill">{article.category}</span>
            {article.date && <span className="blog-post__meta-date">{article.date}</span>}
            {article.readTime && <span className="blog-post__meta-read">{article.readTime}</span>}
          </div>

          <h1 className="cinema-heading blog-post__title">
            {article.title}<span className="accent-dot">.</span>
          </h1>

          <div className="blog-post__byline">
            <div className="author-avatar-badge">
              <span>✦</span>
            </div>
            <div className="author-info">
              <span className="author-name">{article.author}</span>
              <span className="author-title">{article.authorRole} · Gyan CineArt</span>
            </div>
          </div>
        </header>

        {/* 2. Full Widescreen Cinema Photography */}
        <div className="blog-post__hero-frame">
          <img
            src={article.image || FALLBACK_IMAGE}
            alt={article.alt || article.title}
            className="blog-post__hero-img"
            fetchPriority="high"
            decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
          />
          <div className="blog-post__hero-overlay" />
          <div className="blog-post__hero-badge">
            <span>{article.category}</span>
          </div>
        </div>

        {/* 3. Deep Narrative Essay Flow */}
        <div className="blog-post__reading-wrap">
          {article.content && (
            <article className="blog-post__article">
              {article.content.intro && (
                <p className="blog-post__lead">
                  {article.content.intro}
                </p>
              )}

              {article.content.pullQuote && (
                <blockquote className="blog-post__pullquote">
                  <p className="pullquote-text">“{article.content.pullQuote}”</p>
                </blockquote>
              )}

              {article.content.sections?.length > 0
                ? article.content.sections.map((sec, sIdx) => (
                    <div key={sIdx} className="blog-post__section">
                      <h2 className="blog-post__section-heading">{sec.heading}</h2>
                      <p className="blog-post__section-body">{sec.body}</p>
                    </div>
                  ))
                : article.content.rawHtml && (
                    <div
                      className="blog-post__section blog-post__wordpress-content"
                      dangerouslySetInnerHTML={{ __html: article.content.rawHtml }}
                    />
                  )}

              {/* Technical Gear Slate if present */}
              {article.specs && (
                <div className="blog-post__specs-slate">
                  <div className="specs-slate__header">
                    <span className="specs-spark">✦</span>
                    <span className="specs-title">PRODUCTION ARCHIVE &amp; GEAR SLATE</span>
                  </div>
                  <div className="specs-slate__grid">
                    {Object.entries(article.specs).map(([key, val]) => (
                      <div key={key} className="specs-slate__cell">
                        <span className="slate-label">{key}</span>
                        <span className="slate-val">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Takeaways */}
              {article.content.takeaways && (
                <div className="blog-post__takeaways">
                  <span className="takeaways-header">KEY PRODUCTION FINDINGS &amp; FIELD LESSONS</span>
                  <div className="takeaways-list">
                    {article.content.takeaways.map((item, tIdx) => (
                      <div key={tIdx} className="takeaway-item">
                        <span className="takeaway-spark">✦</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          )}

          {/* Author Contributor Card */}
          <footer className="blog-post__contributor-card">
            <div className="contributor-inner">
              <span className="contributor-kicker">ESSAY CONTRIBUTOR</span>
              <h3 className="contributor-name">{article.author}</h3>
              <span className="contributor-role">{article.authorRole} · Gyan CineArt</span>
              <p className="contributor-bio">
                Spearheading cinematographic exploration, Unreal Engine real-time camera tracking, and director-driven narrative drama across Australia and South Asia.
              </p>
            </div>
          </footer>
        </div>

        {/* 4. Adjacent Article Navigation */}
        <div className="blog-post__footer-nav">
          <Link
            to={`/blog/${prevArticle.id}`}
            className="adjacent-article adjacent-article--prev"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
          >
            <span className="adjacent-lbl">← PREVIOUS ESSAY</span>
            <span className="adjacent-name">{prevArticle.title}</span>
          </Link>
          <Link
            to="/blog"
            className="adjacent-all-link"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
          >
            ALL DISPATCHES
          </Link>
          <Link
            to={`/blog/${nextArticle.id}`}
            className="adjacent-article adjacent-article--next"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
          >
            <span className="adjacent-lbl">NEXT ESSAY →</span>
            <span className="adjacent-name">{nextArticle.title}</span>
          </Link>
        </div>

      </div>
    </main>
  );
}
