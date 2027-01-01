import { CSSProperties, MouseEvent, useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { asset, ProjectInfo, projects } from '../../data/content';

interface ProjectDialogProps {
  project: ProjectInfo;
  onClose: () => void;
}

/** A pop-up with the full story of one project. Closes with the button, Esc or a click outside. */
export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { details } = project;

  useEffect(() => {
    dialogRef.current?.showModal();

    // Hold the page still behind the pop-up, and keep its width when the scrollbar goes away.
    const { style } = document.documentElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    style.overflow = 'hidden';
    style.paddingRight = `${scrollbar}px`;
    return () => {
      style.overflow = '';
      style.paddingRight = '';
    };
  }, []);

  const closeOnBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      className="project-dialog"
      style={{ '--card': project.cardColour, '--glow': project.glowColour } as CSSProperties}
      onClose={onClose}
      onClick={closeOnBackdrop}
    >
      <div className="project-dialog-panel">
        <header>
          <div>
            <h2 id="project-dialog-title">{project.name}</h2>
            <p>{project.field ?? project.text}</p>
          </div>
          <button type="button" aria-label="Close" onClick={() => dialogRef.current?.close()}>
            <X size={22} aria-hidden="true" />
          </button>
        </header>

        {/* tabIndex lets keyboard users scroll the text */}
        <div className="project-dialog-body" tabIndex={0} role="region" aria-labelledby="project-dialog-title">
          {project.headline && <p className="project-dialog-headline">{project.headline}</p>}
          {project.picture && <img src={asset(project.picture)} alt={project.name} />}

          {details.about.map((text) => (
            <p key={text} className="mt-5 first:mt-0">
              {text}
            </p>
          ))}

          <div className="mt-7 flex flex-wrap gap-3">
            {details.links.map((link, i) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${i > 0 ? 'btn-outline' : ''}`}
              >
                {link.label}
                <ArrowUpRight size={18} className="flex-none" aria-hidden="true" />
              </a>
            ))}
          </div>

          <h3>{projects.popupHeadings.features}</h3>
          <dl className="project-dialog-features">
            {details.features.map((feature) => (
              <div key={feature.title}>
                <dt>{feature.title}</dt>
                <dd>{feature.text}</dd>
              </div>
            ))}
          </dl>

          {details.steps && (
            <>
              <h3>{details.stepsTitle}</h3>
              <ol className="project-dialog-steps">
                {details.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </>
          )}

          <h3>{projects.popupHeadings.stack}</h3>
          <dl className="project-dialog-stack">
            {details.stack.map((group) => (
              <div key={group.name}>
                <dt>{group.name}</dt>
                <dd>{group.tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </dialog>
  );
}
