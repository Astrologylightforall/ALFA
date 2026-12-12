"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "@/lib/data";

export default function ServicesGrid() {
  return (
    <section className="section bg-secondary-bg border-b border-border-accent">
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="eyebrow">{"Services"}</p>
          <h2 className="h2 mt-3">{"Guidance for the decisions that matter"}</h2>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border-accent bg-border-accent sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((s, i) => (
            <Link key={s.slug} href={s.href} className={`group flex flex-col bg-primary-bg p-6 md:p-8 transition-colors hover:bg-surface ${i === SERVICES_DATA.length - 1 && SERVICES_DATA.length % 3 === 1 ? "lg:col-span-3" : ""} ${i === SERVICES_DATA.length - 1 && SERVICES_DATA.length % 2 === 1 ? "sm:max-lg:col-span-2" : ""}`}>
              <span className="font-display text-sm text-gold-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/70">{s.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-primary">
                {"Learn more"} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
