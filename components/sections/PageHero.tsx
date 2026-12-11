import type { ReactNode } from "react";

/** Simple page header used by inner pages. */
export default function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="border-b border-border-accent bg-primary-bg py-14 md:py-20">
      <div className="wrap max-w-4xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-white md:text-5xl">{title}</h1>
        {children && <div className="lead mt-4 max-w-2xl">{children}</div>}
      </div>
    </section>
  );
}
