import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Globe,
  Blocks,
  Workflow,
  Activity,
  Menu,
  Sun,
  Moon,
  Monitor,
  X,
  ArrowRight,
} from "lucide-react";
import portrait from "./assets/portrait.jpg";
import {
  portfolioContent as data,
  groups,
  navigation,
} from "./content/portfolio";
import useTheme from "./hooks/useTheme";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const { profile, experience, academy, contact, projects } = data;
const icons = {
  build: Globe,
  improve: Blocks,
  ai: Workflow,
  support: Activity,
};
function Header({ path }) {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");
  useEffect(() => {
    const syncHash = () => setHash(location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);
  const active =
    path === "/about/" && hash === "#experience" ? path + hash : path;
  const trigger = useRef(null);
  const { theme, cycle } = useTheme();
  const Icon = { system: Monitor, light: Sun, dark: Moon }[theme];
  return (
    <header
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          trigger.current.focus();
        }
      }}
    >
      <a href="/" className="brand" aria-label={profile.shortName + " home"}>
        <span className="monogram" aria-hidden="true">
          KS
        </span>
        <span>{profile.shortName}</span>
      </a>
      <button
        className="toggle"
        ref={trigger}
        aria-label="Menu"
        aria-controls="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav aria-label="Main" id="menu" data-open={open}>
        {navigation.map(([name, url]) => (
          <a
            key={url}
            href={url}
            aria-current={active === url ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {name}
          </a>
        ))}
      </nav>
      <button
        className="switch"
        onClick={cycle}
        aria-label={"Theme: " + theme + ". Change theme"}
        title={theme}
      >
        <Icon size={19} />
      </button>
      <CTA current={path === "/contact/"} />
    </header>
  );
}
function CTA({ service, current }) {
  return (
    <a
      className="cta"
      aria-current={current ? "page" : undefined}
      href={
        current ? "#main" : "/contact/" + (service ? "?service=" + service : "")
      }
    >
      Discuss a Project <ArrowUpRight size={17} />
    </a>
  );
}
function Career() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <p>
        I’m a full-time Software Engineer at {experience.company.name} in Sri
        Lanka. I progressed from intern to Associate Software Engineer and then
        to my current role.
      </p>
      <a href="/about/#experience">View my career timeline →</a>
    </section>
  );
}
function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div>
          <h1>{profile.shortName}</h1>
          <strong>{profile.positioning}</strong>
          <p className="lead">{profile.lead}</p>
          <p>{profile.intro}</p>
          <div className="actions">
            <CTA />
            <a className="secondary" href="/work/">
              View My Work <ArrowRight size={17} />
            </a>
          </div>
        </div>
        <figure>
          <img
            src={portrait}
            width="420"
            height="440"
            fetchPriority="high"
            alt={profile.name}
          />
          <figcaption>Available for selected remote projects</figcaption>
        </figure>
      </section>
      <section id="services">
        <h2>What do you need help with?</h2>
        <div className="choices">
          {groups.map(({ id, title, summary }) => {
            const Icon = icons[id];
            return (
              <a key={id} href={"/services/#" + id}>
                <Icon aria-hidden="true" />
                <b>{title}</b>
                <span>{summary}</span>
                <ArrowUpRight />
              </a>
            );
          })}
        </div>
      </section>
      <section id="projects">
        <h2>Selected work</h2>
        {projects.items.map((p) => (
          <a className="row" id={p.id} key={p.id} href={"/work/#" + p.id}>
            <span>
              {p.title}
              <small>{p.summary}</small>
            </span>
            <ArrowUpRight />
          </a>
        ))}
        <a className="row" href="/work/#business-work">
          <span>
            Business software and product improvements
            <small>
              Loan approvals, repayment tracking and new tools for online
              sellers.
            </small>
          </span>
          <ArrowUpRight />
        </a>
        <UpcomingProject />
      </section>
      <div className="home-background">
        <section>
          <h2>How I work</h2>
          <p>
            I start with a discussion and document requirements. We agree on a
            proposal and milestones. I build and test each change, review it
            with you, then deploy and hand over the code and notes. We can
            arrange ongoing support.
          </p>
          <a href="/services/#process">Explore ways to work together →</a>
        </section>
        <div id="about">
          <Career />
          <section id="skills">
            <h2>Technical skills</h2>
            <a href="/about/#skills">
              Explore my backend, mobile, AI and delivery toolkit →
            </a>
          </section>
        </div>
      </div>
      <section id="contact">
        <h2>Have a project in mind?</h2>
        <CTA />
      </section>
    </>
  );
}
function Services() {
  return (
    <>
      <h1>Freelance services</h1>
      <p>
        I work independently with businesses and individuals in Sri Lanka and
        remotely. Choose a goal to see examples of what I can build for you.
      </p>
      <nav className="shortcuts" aria-label="Service groups">
        {groups.map(({ id, title }) => (
          <a key={id} href={"#" + id}>
            {title}
          </a>
        ))}
      </nav>
      {groups.map((group) => (
        <section className="service-group" id={group.id} key={group.id}>
          <div className="service-intro">
            <h2>{group.title}</h2>
            {group.id === "ai" && (
              <>
                <p>
                  A support assistant could search your approved policies, draft
                  an answer with sources and ask a person to review it before
                  sending.
                </p>
                <details>
                  <summary>When does AI help?</summary>
                  <p>
                    Finding passages before drafting a reply is called
                    retrieval-augmented generation (RAG). I can use ChromaDB for
                    search, LangChain to connect a model and LangGraph to manage
                    approvals. I check answers against the original policies.
                  </p>
                  <p>
                    For fixed tasks like exporting invoices every Friday, a
                    scheduled script is enough.
                  </p>
                </details>
              </>
            )}
          </div>
          <div>
            {group.items.map((item) => (
              <article key={item.id} id={item.id}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="actions">
                  <CTA service={item.id} />
                  {item.example && (
                    <a href={"/work/#" + item.id}>{item.example.title} →</a>
                  )}
                  {item.relatedProject && (
                    <a href={"/work/#" + item.relatedProject}>
                      View case study →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
      <section id="process">
        <h2>Working together</h2>
        <p>
          We agree on the outcome, limits and acceptance criteria in writing
          before I start.
        </p>
        {[
          "Complete project — a tested application with deployment and handover notes.",
          "Scoped feature — a reviewed change with regression tests.",
          "Monthly maintenance — agreed checks, updates and an incident log.",
          "Technical consultation — a review and prioritized action plan.",
          "MVP — a working first version to test one core assumption.",
        ].map((line) => (
          <p key={line}>{line}</p>
        ))}
        <h3>How I check quality</h3>
        <p>
          I simplify frequent tasks and test responsive layouts and keyboard
          use. I check business rules and edge cases, validate inputs and
          restrict access to sensitive data. I test failure recovery before
          release and agree on monitoring where needed. I keep code readable and
          document setup and recovery steps.
        </p>
      </section>
      <section>
        <h2>Common questions</h2>
        {[
          [
            "Can you take over an existing system?",
            "I start by reviewing the code, dependencies and deployment process with you.",
          ],
          [
            "Can I start small?",
            "Yes. We can agree on one change and a test that shows it works.",
          ],
          [
            "What should I send?",
            "Describe your users, current workflow, goals and constraints. Omit sensitive information.",
          ],
          [
            "How do you estimate?",
            "I break requirements into milestones and identify dependencies and unknowns before estimating effort and cost.",
          ],
          [
            "Can we work remotely?",
            "Yes. We can use written updates, calls and demos at agreed milestones.",
          ],
          [
            "What does maintenance cover?",
            "We agree on covered systems, alert recipients, support hours and maintenance windows in advance.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <CTA />
    </>
  );
}
function About() {
  return (
    <>
      <h1>{profile.name}</h1>
      <p>
        I’m a Software Engineer at {experience.company.name} in Sri Lanka. I
        started developing software in 2016. Today I build web and mobile apps,
        backend services and AI systems. I also take on selected independent
        projects.
      </p>
      <section id="experience" className="career">
        <div>
          <h2>Experience</h2>
          <strong>{experience.company.name}</strong>
          <p>
            {experience.company.location} · {experience.company.workMode}
          </p>
          <div className="actions professional">
            <a
              className="secondary"
              href="/Kavinda_Supun_Dissanayake_Software_Engineer_CV.pdf"
              download
            >
              Download CV (PDF) <Download size={16} aria-hidden="true" />
            </a>
            <a href="/work/">Public work →</a>
          </div>
          <div className="actions profiles">
            {contact.socialLinks
              .filter((link) => link.featured)
              .map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
          </div>
        </div>
        <div className="timeline">
          {experience.company.positions.map((p) => (
            <article key={p.id} id={p.id}>
              <strong>
                {p.startLabel} – {p.endLabel} · {p.type}
              </strong>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              {p.current && (
                <p>
                  Through my employment, I contribute to{" "}
                  <a href={academy.url}>{academy.name}</a>, the company’s AI
                  learning platform for Sri Lankan students.
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
      <section id="skills" className="skills">
        <h2>Technical skills</h2>
        {data.skillGroups.groups.map((g) => (
          <p key={g.title}>
            <b>{g.title}</b>
            <br />
            {g.items.join(" · ")}
          </p>
        ))}
      </section>
      <section id="education">
        <h2>Education</h2>
        {data.education.items.map((e) => (
          <p key={e.degree}>
            <b>{e.degree}</b>
            <br />
            {e.institution} · {e.status}
          </p>
        ))}
      </section>
    </>
  );
}
function UpcomingProject() {
  const { name, description } = data.upcoming;
  return (
    <aside id="coming-soon" className="upcoming" aria-label="Upcoming project">
      <strong>Coming soon</strong>
      <div>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
    </aside>
  );
}

function Work() {
  return (
    <>
      <h1>Selected work</h1>
      <nav className="shortcuts" aria-label="Find work by topic">
        <a href="#business-work">Business systems</a>
        <a href="#existing-product">New features</a>
        {projects.items.map((p) => (
          <a key={p.id} href={"#" + p.id}>
            {p.topic}
          </a>
        ))}
      </nav>
      <Projects content={projects} />
      <section id="business-work">
        <h2>Business software and product improvements</h2>
        <div className="business-examples">
          {data.services.items
            .filter((item) => item.example)
            .map((item) => (
              <article id={item.id} key={item.id}>
                <strong>{item.title}</strong>
                <h3>{item.example.title}</h3>
                <p>{item.example.description}</p>
                <CTA service={item.id} />
              </article>
            ))}
        </div>
        <UpcomingProject />
      </section>
    </>
  );
}
const pages = {
  "/": Home,
  "/services/": Services,
  "/work/": Work,
  "/about/": About,
  "/contact/": Contact,
};
export default function App({ path }) {
  // Vite serves an empty root in development, so the hash target only exists after mount.
  useLayoutEffect(() => {
    if (!import.meta.env.DEV || !location.hash || window.scrollY) return;
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
  }, []);
  const Page = pages[path];
  if (!Page) return <a href="/">Return home</a>;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main">
        <Page />
      </main>
      <footer>
        <b>{profile.name}</b>
        <div className="footer-emails">
          <a href={"mailto:" + contact.email}>{contact.email}</a>
          <a href={"mailto:" + contact.alternateEmail}>{contact.alternateEmail}</a>
        </div>
        {contact.socialLinks.map((link) => (
          <a href={link.href} key={link.label}>
            {link.label}
          </a>
        ))}
      </footer>
    </>
  );
}
