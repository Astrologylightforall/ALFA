"use client";

import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";

export default function HowItWorks() {
  const { language } = useTranslation();
  const c = copy[language].how;
  return (
    <section className="section bg-primary-bg border-b border-border-accent">
      <div className="wrap">
        <h2 className="h2 max-w-xl">{c.title}</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {c.steps.map(([title, body], i) => (
            <li key={title} className="border-t border-gold-primary/50 pt-5">
              <span className="font-display text-3xl text-gold-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
