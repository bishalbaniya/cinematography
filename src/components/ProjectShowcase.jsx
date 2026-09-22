import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';
import ProjectItem from './ProjectItem';
import './ProjectShowcase.css';

export default function ProjectShowcase() {
  // On home page, showcase the top 2 featured projects as a curated preview
  const featuredProjects = siteData.projects.slice(0, 2);

  return (
    <section className="project-showcase" id="work" aria-label="Featured Works Preview">
      <div className="container">
        {/* Section Heading */}
        <div className="project-showcase__header">
          <div className="label-badge">Featured Work</div>
          <h2 className="cinema-heading project-showcase__title">
            SELECTED PROJECTS<span className="accent-dot">.</span>
          </h2>
          <p className="project-showcase__lead">
            A spotlight on our recent feature film and documentary collaborations across Nepal and Australia.
          </p>
        </div>

        <div className="project-showcase__list">
          {featuredProjects.map((project, i) => (
            <ProjectItem
              key={project.id}
              project={project}
              reverse={i % 2 === 1}
            />
          ))}
        </div>

        {/* CTA to view full portfolio on dedicated page */}
        <div className="project-showcase__cta-wrap">
          <Link to="/portfolio" className="btn-gold-primary">
            <span>VIEW ALL WORKS &amp; CASE STUDIES (25+)</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
