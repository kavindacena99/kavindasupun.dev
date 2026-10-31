import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import EngineeringPrinciples from "./EngineeringPrinciples";

export default function About({ content }) {
  return (
    <AnimatedSection id="about" className="section-shell">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-5 text-base leading-8 text-[var(--color-text-muted)] sm:pr-8 sm:text-lg">
            {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <EngineeringPrinciples values={content.values} philosophy={content.philosophy} />
        </div>
      </div>
    </AnimatedSection>
  );
}
