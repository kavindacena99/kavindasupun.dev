export default function EngineeringPrinciples({ values, philosophy }) {
  return (
    <aside className="quiet-panel p-7 sm:p-9">
      <p className="section-kicker">How I approach the work</p>
      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">Useful technology, applied with care.</h3>
      <ul className="mt-7 flex flex-wrap gap-2">
        {values.map((value) => <li key={value} className="glass-pill">{value}</li>)}
      </ul>
      <p className="mt-7 text-sm leading-7 text-[var(--color-text-muted)]">{philosophy}</p>
      <a href="#services" className="text-link mt-6">Explore my services <span aria-hidden="true">↑</span></a>
    </aside>
  );
}
