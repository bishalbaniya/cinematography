import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import { useInView } from '../hooks/useAnimations';
import ProjectCard from '../components/ProjectCard';
import './PortfolioPage.css';

function PortfolioGridCardItem({ project, idx }) {
  const [ref, visible] = useInView();
  const navigate = useNavigate();

  const handleOpenGridProject = () => {
    sessionStorage.setItem('portfolio_scroll_pos', String(window.scrollY));
    navigate(`/portfolio/${project.id}`);
  };

  return (
    <article
      ref={ref}
      className={`portfolio-grid-card ${visible ? 'portfolio-grid-card--visible' : ''}`}
      style={{ transitionDelay: visible ? `${0.08 + (idx % 2) * 0.16}s` : '0s' }}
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
}

export default function PortfolioPage() {
  const { siteData } = useSiteData();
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
            {projects.map((project, idx) => (
              <ProjectCard key={`desk-${project.id}`} project={project} idx={idx} />
            ))}
          </div>

          {/* Phone Compact View */}
          <div className="portfolio-showcase-grid portfolio-showcase-grid--grid portfolio-showcase--mobile">
            {projects.map((project, idx) => (
              <PortfolioGridCardItem key={`mob-${project.id}`} project={project} idx={idx} />
            ))}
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
