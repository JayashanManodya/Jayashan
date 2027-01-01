import { CSSProperties, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { asset, Project, projects } from '../../data/content';
import { useCardStack } from '../../hooks/useCardStack';
import { ProjectDialog } from '../ui/ProjectDialog';

function ProjectPicture({ project }: { project: Project }) {
  if (project.picture) {
    return (
      <div className="project-picture">
        <img src={asset(project.picture)} alt={project.name} />
      </div>
    );
  }
  return (
    <div className="project-picture project-chat">
      {project.chat?.map((line) => <span key={line}>{line}</span>)}
    </div>
  );
}

export function Projects() {
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const showCard = useCardStack(stackRef);

  return (
    <section id="projects" className="framed">
      <h2 className="fade-text">{projects.heading}</h2>

      <div ref={stackRef} className="mt-[58px]">
        {projects.cards.map((project, i) => (
          <article
            key={project.name}
            className="project-card"
            style={{ '--card': project.cardColour, '--glow': project.glowColour, zIndex: i + 1 } as CSSProperties}
            onClick={() => {
              showCard(i);
              setOpenProject(project);
            }}
          >
            <button
              type="button"
              className="project-title"
              aria-haspopup="dialog"
              aria-label={`${project.name}, see details`}
            >
              <b>{project.name}</b>
              <span>{project.field}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
            <div className="project-body">
              <div>
                <h3>{project.headline}</h3>
                <div className="project-facts">
                  {project.facts.map((fact) => (
                    <div key={fact.title}>
                      <b>{fact.title}</b>
                      <p>{fact.text}</p>
                    </div>
                  ))}
                </div>
                <p className="project-tools">{project.tools}</p>
              </div>
              <ProjectPicture project={project} />
            </div>
          </article>
        ))}
      </div>

      {openProject && <ProjectDialog project={openProject} onClose={() => setOpenProject(null)} />}
    </section>
  );
}
