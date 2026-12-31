import { motion as Motion, useReducedMotion } from "framer-motion";
import portrait from "../assets/portrait.jpg";
import { ArrowUpRightIcon, MapPinIcon } from "./Icons";
import { iconMap } from "./iconMap";

export default function Hero({ profile, contact }) {
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="hero-section scroll-mt-28 px-5 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div>
          <p className="section-kicker">Software Engineer in Sri Lanka</p>
          <h1 className="hero-name mt-6 font-display font-semibold">{profile.shortName}</h1>
          <p className="mt-5 text-xl font-semibold leading-8 text-[var(--color-accent-strong)] sm:text-2xl">{profile.positioning}</p>
          <p className="mt-6 text-2xl font-medium tracking-tight sm:text-3xl">{profile.headline}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-text-muted)] sm:text-lg">{profile.summary}</p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--color-text-soft)]">{profile.audience}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="button-primary">Start a Project <ArrowUpRightIcon className="h-4 w-4" /></a>
            <a href="#projects" className="glass-button">Explore My Work <span aria-hidden="true">↓</span></a>
          </div>
          {profile.availability && <p className="mt-6 flex items-center gap-2 text-sm text-[var(--color-text-muted)]"><span className="availability-dot" aria-hidden="true" />{profile.availability}</p>}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {contact.socialLinks.filter((link) => link.featured).map((link) => {
              const Icon = iconMap[link.icon];
              return <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-link"><Icon className="h-4 w-4" aria-hidden="true" />{link.label}</a>;
            })}
          </div>
        </div>
        <Motion.aside className="hero-portrait-card" initial={false} whileHover={reduceMotion ? undefined : { y: -3 }}>
          <div className="portrait-frame">
            <img src={portrait} alt={"Portrait of " + profile.name} width="720" height="960" fetchPriority="high" className="h-full w-full object-cover object-[center_24%]" />
          </div>
          <div className="relative mt-5">
            <p className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]"><MapPinIcon className="h-4 w-4" />Based in {profile.location}</p>
            <dl className="mt-5 grid gap-3">
              {profile.quickFacts.map((fact) => <div key={fact.label} className="fact-row"><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
            </dl>
          </div>
        </Motion.aside>
      </div>
    </section>
  );
}
