import { siteData } from '../data/siteData';
import ProjectItem from './ProjectItem';
import './ProjectShowcase.css';

export default function ProjectShowcase() {
  return (
    <section className="project-showcase section" id="work" aria-label="Selected Projects">
      <div className="container">
        {/* Section Heading with popping typography */}
        <div className="project-showcase__header">
          <div className="label-badge">Curated Filmography</div>
          <h2 className="cinema-heading project-showcase__title">
            SELECTED PROJECTS<span className="accent-dot">.</span>
          </h2>
          <p className="project-showcase__lead">
            From award-winning social dramas in high-altitude Nepal to groundbreaking medical documentaries 
            and virtual productions across Sydney.
          </p>
        </div>

        <div className="project-showcase__list">
          {siteData.projects.map((project, i) => (
            <ProjectItem
              key={project.id}
              project={project}
              reverse={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
