"use client";

import { STATS_DATA } from "@/lib/data";

/** Static facts strip. Only confirmed facts appear (see lib/data.ts). */
export default function StatsBar() {
  return (
    <section className="border-b border-border-accent bg-primary-bg">
      <dl className="wrap grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4 lg:grid-cols-none lg:grid-flow-col lg:auto-cols-fr">
        {STATS_DATA.map((s) => (
          <div key={s.label} className="px-2 text-center lg:border-r lg:border-border-accent last:border-0">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-3xl font-semibold text-white md:text-4xl">{s.number}</dd>
            <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-gold-primary">{s.label}</dd>
            <dd className="text-xs text-muted-text">{s.sublabel}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
