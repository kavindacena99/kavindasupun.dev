import { BookOpen, ArrowUpRight } from "lucide-react";

export default function ProductHighlight({ product, compact = false, contribution }) {
  if (compact) {
    return (
      <div className="employment-product">
        <p className="font-semibold text-[var(--color-text)]">{product.name}</p>
        <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">{contribution}</p>
        <a className="text-link mt-3" href={product.url} target="_blank" rel="noopener noreferrer">
          Explore {product.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <section id="academy" className="section-shell" aria-labelledby="academy-title">
      <div className="academy-panel mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <span className="section-kicker">{product.eyebrow}</span>
          <h2 id="academy-title" className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{product.name}</h2>
          <p className="mt-3 text-lg font-medium text-[var(--color-accent-strong)]">{product.title}</p>
          <p className="mt-4 max-w-2xl leading-8 text-[var(--color-text-muted)]">{product.description}</p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-text-soft)]">{product.attribution}</p>
          <a className="button-primary mt-6" href={product.url} target="_blank" rel="noopener noreferrer">
            Explore {product.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="academy-symbol hidden md:flex" aria-hidden="true"><BookOpen strokeWidth={1.25} /></div>
      </div>
    </section>
  );
}
