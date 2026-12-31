import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { portfolioContent } from "../content/portfolio";
import { ArrowUpRightIcon } from "./Icons";
import {
  Globe,
  Search,
  Replace,
  ListChecks,
  NotebookText,
  MessagesSquare,
  MapPin,
  LocateFixed,
  Bell,
  ChevronDown,
  BookOpen,
  Users,
  ClipboardCheck,
  GraduationCap,
} from "lucide-react";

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
          <p
            id={titleId}
            className="truncate text-sm font-semibold text-[var(--color-text)]"
          >
            {title}
          </p>
          <p
            id={descriptionId}
            className="mt-0.5 text-xs text-[var(--color-text-soft)]"
          >
            Interactive system architecture document
          </p>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="glass-button px-4 py-2"
        >
          Close <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {children}
      </div>
    </div>
  );
}

const workflowIcons = {
  "university-course-management": [
    BookOpen,
    Users,
    ClipboardCheck,
    GraduationCap,
  ],
  "website-research-agent": [Globe, Search, Replace, ListChecks],
  "study-notes-assistant": [NotebookText, Search, MessagesSquare, ListChecks],
  "wildlife-alert-system": [MapPin, LocateFixed, Bell],
};

function ProjectCard({ project, onOpenArchitecture }) {
  const service = portfolioContent.services.items.find(
    (item) => item.relatedProject === project.id,
  );
  return (
    <article data-case id={project.id} className="project-card">
      <div className="case-copy">
        <strong>
          {project.contributionLabel} · {project.category}
        </strong>
        <h2>{project.title}</h2>
        <p>{project.problem}</p>
        <p>{project.contribution}</p>
        <ul className="stack" aria-label="Technology stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="actions">
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary"
            aria-label={"View on GitHub: " + project.title}
          >
            View on GitHub <ArrowUpRightIcon className="h-4 w-4" />
          </a>
          {service && (
            <a href={"/contact/?service=" + service.id}>Discuss a Project →</a>
          )}
          {project.architecture === "wildlife" && (
            <button
              data-enhanced
              type="button"
              onClick={() => onOpenArchitecture(project)}
              className="architecture-trigger"
            >
              Explore Architecture <ArrowUpRightIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      <figure className="workflow">
        <figcaption>Workflow diagram</figcaption>
        <ol>
          {project.flow.map((step, index) => {
            const Icon = workflowIcons[project.id][index];
            return (
              <li key={step}>
                <Icon size={20} aria-hidden="true" />
                {step}
              </li>
            );
          })}
        </ol>
      </figure>
      <details className="project-details">
        <summary aria-label={"Engineering details for " + project.title}>
          Engineering details <ChevronDown size={20} aria-hidden="true" />
        </summary>
        <div className="engineering">
          <div>
            <h3>How it works</h3>
            <p>{project.solution}</p>
          </div>
          <div>
            <h3>Design decision</h3>
            <p>{project.decision}</p>
          </div>
        </div>
      </details>
    </article>
  );
}

export default function Projects({ content }) {
  const [activeProject, setActiveProject] = useState(null);
  const closeDoc = useCallback(() => setActiveProject(null), []);
  return (
    <section id="projects">
      <div className="project-grid">
        {content.items.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenArchitecture={setActiveProject}
          />
        ))}
      </div>
      {activeProject
        ? createPortal(
            <ArchitectureModal title={activeProject.title} onClose={closeDoc}>
              <Suspense
                fallback={
                  <p role="status" className="p-8">
                    Loading architecture document…
                  </p>
                }
              >
                <ArchitectureDoc project={activeProject} />
              </Suspense>
            </ArchitectureModal>,
            document.body,
          )
        : null}
    </section>
  );
}
