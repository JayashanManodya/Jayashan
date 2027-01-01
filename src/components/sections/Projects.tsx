import { CSSProperties, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { asset, Project, ProjectInfo, projects } from '../../data/content';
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
  const stackRef = useRef<HTMLDivElement>(null);
  const showCard = useCardStack(stackRef);
  const [openProject, setOpenProject] = useState<ProjectInfo | null>(null);

  const openCard = (index: number) => {
    showCard(index);
    setOpenProject(projects.cards[index]);
  };

  return (
    <section id="projects" className="framed">
      <h2 className="fade-text">{projects.heading}</h2>

      <div ref={stackRef} className="mt-[58px]">
        {projects.cards.map((project, i) => (
          <article
            key={project.name}
            className="project-card"
            style={{ '--card': project.cardColour, '--glow': project.glowColour, zIndex: i + 1 } as CSSProperties}
            onClick={() => openCard(i)}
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

      <div className="mt-16">
        {projects.shortList.map((project) => (
          <div
            key={project.name}
            className="grid cursor-pointer grid-cols-1 items-baseline gap-x-6 gap-y-1 border-t border-line py-[17px] md:grid-cols-[270px_minmax(0,1fr)_auto]"
            onClick={() => setOpenProject(project)}
          >
            <h3 className="text-[23px]">
              <button type="button" aria-haspopup="dialog" className="text-start">
                {project.name}
              </button>
            </h3>
            <span className="text-soft">{project.text}</span>
            <b>{project.tools}</b>
          </div>
        ))}
      </div>

      {openProject && <ProjectDialog project={openProject} onClose={() => setOpenProject(null)} />}
    </section>
  );
}
