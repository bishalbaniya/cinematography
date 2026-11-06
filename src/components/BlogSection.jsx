import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { useSiteData } from '../context/useSiteData';
import './BlogSection.css';
import { FALLBACK_IMAGE } from '../lib/utils';

export default function BlogSection() {
  const { siteData } = useSiteData();
  const [headerRef, headerVisible] = useInView();
  const [gridRef, gridVisible] = useInView();

  const blogPosts = siteData.blog || [];

  return (
    <section className="blog-section" id="blog" aria-label="Cinematography Journal & Articles">
      <div className="container">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`blog-section__header ${headerVisible ? 'blog-section__header--visible' : ''}`}
        >
          <div className="label-badge">Blog</div>
          <h2 className="cinema-heading blog-section__title">
            BEHIND THE LENS<span className="accent-dot">.</span>
          </h2>
          <p className="blog-section__lead">
            Explore industry insights, technical breakdowns, and creative reflections from our recent film sets and post suites.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div
          ref={gridRef}
          className={`blog-section__grid ${gridVisible ? 'blog-section__grid--visible' : ''}`}
        >
          {blogPosts.map((post, i) => (
            <Link
              key={post.id}
              to={post.link || '/blog'}
              className="blog-card cinematic-card"
              style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
            >
              <div className="blog-card__media">
                <img
                  src={post.image || FALLBACK_IMAGE}
                  alt={post.alt || post.title}
                  className="blog-card__img"
                  loading="lazy"
                  decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
                />
                <div className="blog-card__overlay" />
                <span className="blog-card__badge">{post.category}</span>
              </div>

              <div className="blog-card__body">
                <div className="blog-card__meta">
                  <span>{post.date}</span>
                  <span className="blog-card__meta-dot">•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="blog-card__title">{post.title}</h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>

                <div className="blog-card__footer">
                  <span>READ STORY</span>
                  <span className="blog-card__link-arrow">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All CTA */}
        <div className="blog-section__cta-wrap">
          <Link to="/blog" className="btn-gold-outline">
            <span>EXPLORE ALL BLOG POSTS</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
