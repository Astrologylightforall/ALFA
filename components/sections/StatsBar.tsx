"use client";

import { STATS_DATA } from "@/lib/data";

/** Static, server-rendered values (no 0-to-N counters). Only confirmed facts are listed in lib/data.ts. */
export default function StatsBar() {
  return (
    <section className="bg-[#10191B]/80 backdrop-blur-xl border-y border-white/5 py-8 md:py-12 px-4 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-y-8 gap-x-6 md:gap-x-14">
        {STATS_DATA.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center min-w-[130px]">
            <span className="font-display text-3xl md:text-5xl font-bold text-gold-primary tracking-tight">{stat.number}</span>
            <span className="font-body text-[11px] md:text-sm font-bold text-white uppercase tracking-wider pt-1">{stat.label}</span>
            <span className="font-body text-[10px] md:text-xs text-cream/60">{stat.sublabel}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
