import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import ProductHighlight from "./ProductHighlight";
import { contactHref } from "../content/portfolio";

function TimelineEntry({ position, product }) {
  return (
    <li className={"timeline-entry" + (position.current ? " timeline-entry--current" : "")}>
      <span className="timeline-dot" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h4 className="text-xl font-semibold tracking-tight">{position.title}</h4>
        {position.current && <span className="current-label">Current position</span>}
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--color-text-soft)]">
        <time dateTime={position.start}>{position.startLabel}</time> – {position.end ? <time dateTime={position.end}>{position.endLabel}</time> : position.endLabel}
        <span aria-hidden="true"> · </span><span>{position.type}</span>
      </p>
      <p className="mt-3 leading-7 text-[var(--color-text-muted)]">{position.description}</p>
      {position.productContribution && <ProductHighlight product={product} compact contribution={position.productContribution} />}
    </li>
  );
}

export default function Experience({ content, product }) {
  return (
    <AnimatedSection id="experience" className="section-shell">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />
        <div className="experience-layout grid items-start gap-6 lg:grid-cols-[1.35fr_0.85fr]">
          <article className="company-panel">
            <div className="flex items-start gap-4">
              <span className="glass-icon shrink-0"><BriefcaseBusiness className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">{content.company.name}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">{content.company.location} · {content.company.workMode}</p>
              </div>
            </div>
            <ol className="experience-timeline mt-9" aria-label={"Employment progression at " + content.company.name}>
              {content.company.positions.map((position) => <TimelineEntry key={position.id} position={position} product={product} />)}
            </ol>
          </article>
          <article className="freelance-panel" aria-labelledby="freelance-title">
            <span className="section-kicker">{content.freelance.type}</span>
            <h3 id="freelance-title" className="mt-4 font-display text-3xl font-semibold tracking-tight">{content.freelance.title}</h3>
            <p className="mt-5 leading-8 text-[var(--color-text-muted)]">{content.freelance.description}</p>
            <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)]">{content.freelance.detail}</p>
            <ul className="capability-list mt-6 space-y-2 text-sm leading-7 text-[var(--color-text-muted)]">
              {content.freelance.capabilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href={contactHref("Freelance project enquiry")} className="button-primary mt-8">
              Discuss a Freelance Project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </AnimatedSection>
  );
}
