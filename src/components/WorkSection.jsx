import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard.jsx';

export default function WorkSection({ projects, copy, language }) {
  return (
    <section className="work-section section-pad" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2 id="work-title">
            {copy.headingTop}<br className="mobile-break" /> {copy.headingBottom}<span className="title-dot">{copy.headingMark}</span>
          </h2>
        </div>
        <p>{copy.description}</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard project={project} copy={copy.projects[project.id]} discuss={copy.discuss} viewProject={copy.viewProject} key={project.id} language={language} />
        ))}
      </div>
      <a className="all-work" href="#contact">
        {copy.invitation}
        <span>{copy.invitationLink} <ArrowRight size={15} aria-hidden="true" /></span>
      </a>
    </section>
  );
}
