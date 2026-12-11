"use client";

import { FEATURES_DATA } from "@/lib/data";
import { useTranslation } from "@/components/providers/LanguageProvider";

export default function WhyChooseALFA() {
  const { language } = useTranslation();
  const hi = language === "hi";
  return (
    <section className="section bg-primary-bg border-b border-border-accent">
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="eyebrow">{hi ? "हमारा तरीका" : "Our approach"}</p>
          <h2 className="h2 mt-3">{hi ? "ALFA क्यों" : "Why consult ALFA"}</h2>
        </div>
        <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {FEATURES_DATA.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="flex gap-4">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border-accent text-gold-primary"><Icon size={20} /></span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-cream/70">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
