import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { siteData } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';
import './PortfolioPage.css';

export default function PortfolioPage() {
  const navigate = useNavigate();
  const [heroRef, heroVisible] = useInView();

  useEffect(() => {
    document.title = 'Portfolio & Selected Works — Gyan CineArt';
  }, []);

  const projects = siteData.projects || [];

  return (
    <main className="portfolio-page">
      {/* 1. Hero Section */}
      <section className="portfolio-hero" aria-label="Portfolio Overview">
        <div className="container">
          <div
            ref={heroRef}
            className={`portfolio-hero__content ${heroVisible ? 'portfolio-hero__content--visible' : ''}`}
          >
            <h1 className="cinema-heading portfolio-hero__title">
              SELECTED WORKS<span className="accent-dot">.</span>
            </h1>

            <p className="portfolio-hero__lead">
              A body of directorial, cinematography, and virtual production work spanning award-winning feature films, groundbreaking medical documentaries, and Unreal Engine commercial media across Australia, Nepal, and international markets.
            </p>

            {/* Quick Metrics Bar */}
            <div className="portfolio-hero__metrics-strip">
              <div className="portfolio-metric-item">
                <span className="metric-val">4+</span>
                <span className="metric-lbl">National Film Awards</span>
              </div>
              <div className="metric-divider" />
              <div className="portfolio-metric-item">
                <span className="metric-val">10+</span>
                <span className="metric-lbl">Years Directing Practice</span>
              </div>
              <div className="metric-divider" />
              <div className="portfolio-metric-item">
                <span className="metric-val">ICVFX</span>
                <span className="metric-lbl">Unreal Engine 5 Stages</span>
              </div>
              <div className="metric-divider" />
              <div className="portfolio-metric-item">
                <span className="metric-val">4K/8K</span>
                <span className="metric-lbl">RED &amp; ARRI Workflows</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Projects Showcase: Full layout on Desktop, Compact cards on Phone */}
      <section className="portfolio-showcase-section section" aria-label="Selected Projects">
        <div className="container">
          {projects.length === 0 && (
            <p className="portfolio-empty">No projects found.</p>
          )}

          {/* Desktop Full View */}
          <div className="portfolio-showcase-grid portfolio-showcase--desktop">
            {projects.map((project, idx) => {
              const handleOpenProject = () => {
                sessionStorage.setItem('portfolio_scroll_pos', String(window.scrollY));
                navigate(`/portfolio/${project.id}`);
              };

              return (
                <article
                  key={`desk-${project.id}`}
                  className={`portfolio-card cinematic-card ${idx % 2 === 1 ? 'portfolio-card--reverse' : ''}`}
                  onClick={handleOpenProject}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenProject();
                    }
                  }}
                  aria-label={`View full case study of ${project.title}`}
                >
                  {/* Visual Media Column */}
                  <div className="portfolio-card__visual">
                    <div className="portfolio-card__image-wrap">
                      <img
                        src={project.image}
                        alt={project.alt}
                        className="portfolio-card__image"
                        style={{ objectPosition: project.imagePosition || 'center' }}
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="portfolio-card__overlay" />
                      <span className="portfolio-card__role-badge">{project.tag}</span>
                    </div>
                  </div>

                  {/* Details Column */}
                  <div className="portfolio-card__body">
                    <div className="portfolio-card__meta-top">
                      <span className="portfolio-card__category">{project.category}</span>
                      <div className="portfolio-card__pills">
                        {project.year && <span className="meta-pill">{project.year}</span>}
                        {project.runtime && <span className="meta-pill">{project.runtime}</span>}
                      </div>
                    </div>

                    <h2 className="portfolio-card__title">{project.title}</h2>

                    <div className="portfolio-card__quick-specs">
                      {project.director && (
                        <span className="quick-spec-item">
                          <strong>Director:</strong> {project.director}
                        </span>
                      )}
                      {project.location && (
                        <span className="quick-spec-item">
                          <strong>Location:</strong> {project.location}
                        </span>
                      )}
                      {project.cameraOptics && (
                        <span className="quick-spec-item">
                          <strong>Optics:</strong> {project.cameraOptics}
                        </span>
                      )}
                    </div>

                    <p className="portfolio-card__description">{project.description}</p>

                    {project.impact && (
                      <p className="portfolio-card__impact">{project.impact}</p>
                    )}

                    <div className="portfolio-card__actions" onClick={(e) => e.stopPropagation()}>
                      <Link
                        to={`/portfolio/${project.id}`}
                        className="btn-gold-primary btn-compact"
                        onClick={() => {
                          sessionStorage.setItem('portfolio_scroll_pos', String(window.scrollY));
                        }}
                      >
                        <span>VIEW CASE STUDY</span>
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Phone Compact View */}
          <div className="portfolio-showcase-grid portfolio-showcase-grid--grid portfolio-showcase--mobile">
            {projects.map((project) => {
              const handleOpenGridProject = () => {
                sessionStorage.setItem('portfolio_scroll_pos', String(window.scrollY));
                navigate(`/portfolio/${project.id}`);
              };

              return (
                <article
                  key={`mob-${project.id}`}
                  className="portfolio-grid-card"
                  onClick={handleOpenGridProject}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenGridProject();
                    }
                  }}
                  aria-label={`View case study: ${project.title}`}
                >
                  <div className="portfolio-grid-card__visual">
                    <img
                      src={project.image}
                      alt={project.alt}
                      className="portfolio-grid-card__image"
                      style={{ objectPosition: project.imagePosition || 'center' }}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="portfolio-grid-card__overlay" />
                    <span className="portfolio-grid-card__tag">{project.tag}</span>
                  </div>
                  <div className="portfolio-grid-card__body">
                    <span className="portfolio-grid-card__meta">{project.year} · {project.category}</span>
                    <h2 className="portfolio-grid-card__title">{project.title}</h2>
                    <p className="portfolio-grid-card__role">{project.role}</p>
                    <span className="portfolio-grid-card__cta">View Case Study →</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Collaboration Call to Action */}
      <section className="portfolio-cta-section section" aria-label="Collaboration Call to Action">
        <div className="container">
          <div className="portfolio-cta-card cinematic-card">
            <div className="portfolio-cta-content">
              <h2 className="cinema-heading portfolio-cta-title">
                HAVE A STORY TO BRING TO LIFE<span className="accent-dot">?</span>
              </h2>
              <p className="portfolio-cta-desc">
                Whether developing an original narrative feature, producing a high-stakes documentary, or mounting an Unreal Engine virtual production, our team operates seamlessly between Sydney and Kathmandu.
              </p>
              <div className="portfolio-cta-actions">
                <Link to="/contact" className="btn-gold-primary">
                  <span>DISCUSS YOUR PROJECT</span>
                  <span>→</span>
                </Link>
                <Link to="/services" className="btn-cinema-outline">
                  <span>EXPLORE SERVICES</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
