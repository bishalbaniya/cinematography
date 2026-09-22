import { siteData } from '../data/siteData';
import SectionHeading from './SectionHeading';
import ProjectItem from './ProjectItem';
import './ProjectShowcase.css';

export default function ProjectShowcase() {
  return (
    <section className="project-showcase section" id="selected-work" aria-label="Selected Work">
      <div className="container">
        <SectionHeading
          label="Selected Work"
          title="A selection of films, stories and visual projects."
        />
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
