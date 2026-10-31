import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import { ArrowUpRightIcon } from "./Icons";
import { iconMap } from "./iconMap";
import { contactHref } from "../content/portfolio";

function ServiceCard({ service }) {
  const Icon = iconMap[service.icon];
  return (
    <article id={service.id} className="service-card flex scroll-mt-28 flex-col">
      <div className="flex items-start justify-between gap-4">
        <span className="glass-icon"><Icon className="h-5 w-5" aria-hidden="true" /></span>
        <span className="service-index" aria-hidden="true">{service.number}</span>
      </div>
      <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">{service.title}</h3>
      <p className="mt-4 leading-7 text-[var(--color-text-muted)]">{service.description}</p>
      <ul className="capability-list mt-5 space-y-2 text-sm leading-7 text-[var(--color-text-muted)]">
        {service.capabilities.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
        <a href={contactHref(service.title + " enquiry")} className="text-link service-cta" aria-label={"Discuss This Service: " + service.title}>
          Discuss This Service <ArrowUpRightIcon className="h-4 w-4" />
        </a>
        {service.relatedProject && <a href={"#" + service.relatedProject} className="text-link">See related work <span aria-hidden="true">↓</span></a>}
      </div>
    </article>
  );
}

export default function Services({ content }) {
  return (
    <AnimatedSection id="services" className="section-shell">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />
        <div className="grid gap-5 md:grid-cols-2">
          {content.items.map((service, index) => <ServiceCard key={service.id} service={{ ...service, number: String(index + 1).padStart(2, "0") }} />)}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-[var(--color-text-soft)]">{content.researchNote}</p>
      </div>
    </AnimatedSection>
  );
}
