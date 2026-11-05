import { Link } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import ProjectCard from './ProjectCard';
import PortfolioGridCard from './PortfolioGridCard';
import './ProjectShowcase.css';

export default function ProjectShowcase() {
  const { siteData } = useSiteData();
  // On home page, showcase the top 2 featured projects as a curated preview
  const featuredProjects = (siteData.projects || []).slice(0, 2);

  return (
    <section className="project-showcase" id="work" aria-label="Featured Works Preview">
      <div className="container">
        {/* Section Heading */}
        <div className="project-showcase__header">
          <h2 className="cinema-heading project-showcase__title">
            SELECTED PROJECTS<span className="accent-dot">.</span>
          </h2>
          <p className="project-showcase__lead">
            A spotlight on our recent feature film and documentary collaborations across Nepal and Australia.
          </p>
        </div>

        {/* Desktop View: Full ProjectCard */}
        <div className="project-showcase__list project-showcase--desktop">
          {featuredProjects.map((project, i) => (
            <ProjectCard
              key={`desk-${project.id}`}
              project={project}
              idx={i}
            />
          ))}
        </div>

        {/* Mobile View: Compact PortfolioGridCard (same card as portfolio on mobile) */}
        <div className="project-showcase__grid-mobile project-showcase--mobile">
          {featuredProjects.map((project, i) => (
            <PortfolioGridCard
              key={`mob-${project.id}`}
              project={project}
              idx={i}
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
