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
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {SERVICES_DATA.map((s, i) => (
            <Link key={s.slug} href={s.href} className={`card card-hover group flex flex-col p-6 md:p-8 ${i < 2 || i >= SERVICES_DATA.length - 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === SERVICES_DATA.length - 1 && SERVICES_DATA.length % 2 === 1 ? "sm:max-lg:col-span-2" : ""}`}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-primary/10 font-display text-sm font-semibold text-gold-primary">{String(i + 1).padStart(2, "0")}</span>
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
