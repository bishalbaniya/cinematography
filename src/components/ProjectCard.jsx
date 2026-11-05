import { Link, useNavigate } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import ProjectImage from './ProjectImage';
import './ProjectCard.css';

export default function ProjectCard({ project, idx = 0, reverse }) {
  const [ref, visible] = useInView();
  const navigate = useNavigate();

  const isReverse = reverse !== undefined ? reverse : (idx % 2 === 1);

  const handleOpenProject = () => {
    sessionStorage.setItem('portfolio_scroll_pos', String(window.scrollY));
    navigate(`/portfolio/${project.id}`);
  };

  return (
    <article
      ref={ref}
      className={`portfolio-card cinematic-card ${project.image ? '' : 'portfolio-card--no-image'} ${isReverse ? 'portfolio-card--reverse' : ''} ${visible ? 'portfolio-card--visible' : ''}`}
      style={{ transitionDelay: visible ? `${0.08 + (idx % 2) * 0.16}s` : '0s' }}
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
      {project.image && (
        <div className="portfolio-card__visual">
          <div className="portfolio-card__image-wrap">
            <ProjectImage
              src={project.image}
              alt={project.alt || project.title}
              className="portfolio-card__image"
              style={{ objectPosition: project.imagePosition || (project.id === 'prakash' ? 'top center' : 'center') }}
              loading="lazy"
              decoding="async"
              useFallback={false}
            />
            <div className="portfolio-card__overlay" />
            <span className="portfolio-card__role-badge">{project.tag || 'Feature Film'}</span>
          </div>
        </div>
      )}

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
}
