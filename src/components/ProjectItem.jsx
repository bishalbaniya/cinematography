import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import './ProjectItem.css';

export default function ProjectItem({ project, reverse = false }) {
  const [ref, visible] = useInView();

  return (
    <article
      ref={ref}
      className={`project-item ${reverse ? 'project-item--reverse' : ''} ${visible ? 'project-item--visible' : ''}`}
    >
      {/* Number */}
      <span className="project-item__number">{project.number}</span>

      {/* Image */}
      <Link
        to={project.link}
        className={`project-item__image-wrap project-item__image-wrap--${project.aspect}`}
        aria-label={`View ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.alt}
          className="project-item__img"
          loading="lazy"
        />
      </Link>

      {/* Meta */}
      <div className="project-item__meta">
        <h3 className="project-item__title">{project.title}</h3>
        <span className="project-item__category">{project.category}</span>
        {project.year && project.year !== '—' && (
          <span className="project-item__year">{project.year}</span>
        )}
        <Link to={project.link} className="project-item__link">
          <span>View Project</span>
          <span className="project-item__arrow">→</span>
        </Link>
      </div>
    </article>
  );
}
