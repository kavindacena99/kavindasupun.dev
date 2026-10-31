import { lazy, Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import AnimatedSection from "./AnimatedSection";
import { ArrowUpRightIcon } from "./Icons";
import SectionHeading from "./SectionHeading";

const Wildcat = lazy(() => import("../projects/wildcat"));

function ArchitectureDoc({ project }) {
  if (project.architecture === "wildlife") {
    return <Wildcat />;
  }

  return null;
}

function ArchitectureModal({ title, onClose, children }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const previousFocus = document.activeElement;
    const appRoot = document.getElementById("root");
    const previousOverflow = document.body.style.overflow;
    const previousInert = appRoot?.inert ?? false;

    document.body.style.overflow = "hidden";
    if (appRoot) appRoot.inert = true;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (appRoot) appRoot.inert = previousInert;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="glass-modal fixed inset-0 z-[100] flex flex-col"
    >
      <div className="modal-toolbar">
        <div className="min-w-0">
          <p id={titleId} className="truncate text-sm font-semibold text-[var(--color-text)]">
            {title}
          </p>
          <p id={descriptionId} className="mt-0.5 text-xs text-[var(--color-text-soft)]">
            Interactive system architecture document
          </p>
        </div>
        <button ref={closeButtonRef} type="button" onClick={onClose} className="glass-button px-4 py-2">
          Close <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
    </div>
  );
}

function ProjectCard({ project, onOpenArchitecture }) {
  return (
    <article id={project.id} className="project-card scroll-mt-28">
      <div className="flex flex-wrap items-center gap-2">
        <span className="project-label">{project.category}</span>
        <span className="status-label">{project.status}</span>
      </div>
      <h3 className="mt-5 max-w-3xl font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{project.title}</h3>
      <p className="mt-3 text-sm font-semibold text-[var(--color-accent-strong)]">{project.contributionLabel}</p>
      <p className="mt-4 max-w-3xl leading-8 text-[var(--color-text-muted)]">{project.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
        {project.stack.map((tech) => <li key={tech} className="tech-pill">{tech}</li>)}
      </ul>
      <details className="project-details mt-6">
        <summary className="text-link" aria-label={"Engineering details for " + project.title}>Engineering details <span aria-hidden="true">+</span></summary>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div><h4 className="detail-label">The problem</h4><p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">{project.problem}</p></div>
          <div><h4 className="detail-label">The implementation</h4><p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">{project.solution}</p></div>
        </div>
        <div className="mt-5 border-t border-[var(--color-border)] pt-5">
          <h4 className="detail-label">My contribution</h4>
          <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">{project.contribution}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{project.engineeringHighlights.map((item) => <li key={item} className="engineering-tag">{item}</li>)}</ul>
        </div>
      </details>
      <div className="mt-auto flex flex-wrap items-center gap-4 pt-7">
        <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-link service-cta" aria-label={"View on GitHub: " + project.title}>
          View on GitHub <ArrowUpRightIcon className="h-4 w-4" />
        </a>
        {project.architecture === "wildlife" && <button type="button" onClick={() => onOpenArchitecture(project)} className="architecture-trigger">Explore Architecture <ArrowUpRightIcon className="h-4 w-4" /></button>}
      </div>
    </article>
  );
}

export default function Projects({ content }) {
  const [activeProject, setActiveProject] = useState(null);
  const closeDoc = useCallback(() => setActiveProject(null), []);
  return (
    <AnimatedSection id="projects" className="section-shell">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />
        <div className="project-grid grid gap-6">
          {content.items.map((project) => <ProjectCard key={project.id} project={project} onOpenArchitecture={setActiveProject} />)}
        </div>
      </div>
      {activeProject ? createPortal(
        <ArchitectureModal title={activeProject.title} onClose={closeDoc}>
          <Suspense fallback={<p role="status" className="p-8">Loading architecture document…</p>}><ArchitectureDoc project={activeProject} /></Suspense>
        </ArchitectureModal>,
        document.body,
      ) : null}
    </AnimatedSection>
  );
}
