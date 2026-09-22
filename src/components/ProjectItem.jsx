import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import './ProjectItem.css';

export default function ProjectItem({ project, reverse = false }) {
  const [ref, visible] = useInView();

  return (
    <article
      ref={ref}
      className={`project-card cinematic-card ${reverse ? 'project-card--reverse' : ''} ${visible ? 'project-card--visible' : ''}`}
    >
      {/* Image Showcase */}
      <div className="project-card__visual">
        <div className="project-card__image-container">
          <img
            src={project.image}
            alt={project.alt}
            className="project-card__img"
            loading="lazy"
          />
          <div className="project-card__image-overlay" />
          <span className="project-card__badge-role">{project.role}</span>
        </div>
      </div>

      {/* Meta & Narrative Content */}
      <div className="project-card__details">
        <div className="project-card__top">
          <span className="project-card__number">{project.number}</span>
          <span className="project-card__category">{project.category}</span>
        </div>

        <h3 className="project-card__title">
          {project.title}
        </h3>

        {/* Film Credits Metadata */}
        <div className="project-card__specs">
          {project.director && (
            <div className="spec-item">
              <span className="spec-label">Director:</span>
              <span className="spec-value">{project.director}</span>
            </div>
          )}
          {project.location && (
            <div className="spec-item">
              <span className="spec-label">Location:</span>
              <span className="spec-value">{project.location}</span>
            </div>
          )}
          {project.producer && (
            <div className="spec-item">
              <span className="spec-label">Producer:</span>
              <span className="spec-value">{project.producer}</span>
            </div>
          )}
        </div>

        <p className="project-card__desc">{project.description}</p>
        
        {project.impact && (
          <div className="project-card__impact">
            <span className="impact-indicator">★</span>
            <span className="impact-text">{project.impact}</span>
          </div>
        )}

        {/* Buttons matching Reference Image 2 */}
        <div className="project-card__actions">
          <Link to={project.link} className="btn-gold-primary">
            <span>VIEW PROJECT DETAILS</span>
            <span>→</span>
          </Link>
          <button
            type="button"
            className="btn-gold-outline"
            onClick={() => alert(`Opening preview trailer for ${project.title}`)}
          >
            <span>WATCH TRAILER</span>
            <span>▶</span>
          </button>
        </div>
      </div>
    </article>
  );
}
