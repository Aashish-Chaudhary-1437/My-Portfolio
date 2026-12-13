import { Fragment } from 'react';
import { ArrowUpRight } from 'lucide-react';

function HighlightedWords({ text }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span className="project-text-highlight">
      {words.map((word, index) => (
        <Fragment key={`${index}-${word}`}>
          <span className="project-word">{word}</span>{index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
}

export default function ProjectCard({ project, copy, discuss, viewProject, language }) {
  const translated = copy || project;
  const discussionLabel = discuss.replace('{title}', project.title);
  return (
    <article className="project-card">
      <div className="project-meta">
        <div>
          <h3 className="heading-hover"><HighlightedWords text={project.title} /></h3>
          <p><HighlightedWords text={translated.note} /></p>
        </div>
      </div>
      <a
        className="project-art-link"
        href={project.url || '#contact'}
        aria-label={project.url ? `${viewProject}: ${project.title}` : discussionLabel}
        target={project.url ? '_blank' : undefined}
        rel={project.url ? 'noreferrer' : undefined}
      >
        <div className={'project-art ' + project.tone + (project.image ? ' has-image' : '')}>
          {project.image ? (
            <>
              <img
                className="project-image"
                src={project.image}
                alt={translated.imageAlt || project.imageAlt || ''}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: project.imagePosition || 'center' }}
              />
              <span className="project-image-shade" aria-hidden="true" />
            </>
          ) : (
            <div className={'art-mark ' + project.tone + '-mark'} aria-hidden="true">
              {project.mark}
            </div>
          )}
          <span className="project-cover-type" lang={language}>{translated.type}</span>
          <span className="art-caption" lang="en">
            {project.title.toUpperCase()}{project.year ? ` · ${project.year}` : ''}
          </span>
          <span className="project-action" aria-hidden="true">
            {viewProject} <ArrowUpRight size={16} />
          </span>
          <span className="project-open">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </div>
      </a>
      {project.year && <div className="project-submeta"><span>{project.year}</span></div>}
    </article>
  );
}
