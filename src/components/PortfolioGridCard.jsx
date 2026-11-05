import { useNavigate } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import ProjectImage from './ProjectImage';
import './PortfolioGridCard.css';

export default function PortfolioGridCard({ project, idx = 0 }) {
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
      {project.image && (
        <div className="portfolio-grid-card__visual">
          <ProjectImage
            src={project.image}
            alt={project.alt || project.title}
            className="portfolio-grid-card__image"
            style={{ objectPosition: project.imagePosition || 'center' }}
            loading="lazy"
            decoding="async"
            useFallback={false}
          />
          <div className="portfolio-grid-card__overlay" />
          <span className="portfolio-grid-card__tag">{project.tag || 'Feature Film'}</span>
        </div>
      )}
      <div className="portfolio-grid-card__body">
        <span className="portfolio-grid-card__meta">{project.year} · {project.category}</span>
        <h2 className="portfolio-grid-card__title">{project.title}</h2>
        <p className="portfolio-grid-card__role">{project.role}</p>
        <span className="portfolio-grid-card__cta">View Case Study →</span>
      </div>
    </article>
  );
}
