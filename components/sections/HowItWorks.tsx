"use client";

import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";

export default function HowItWorks() {
  const { language } = useTranslation();
  const c = copy[language].how;
  return (
    <section className="py-14 md:py-20 px-4 bg-secondary-bg border-t border-border-accent relative z-10">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white text-center mb-10">{c.title}</h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {c.steps.map(([title, body], i) => (
            <li key={title} className="bg-surface/30 border border-border-accent rounded-2xl p-6 text-center">
              <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-gold text-primary-bg font-bold">{i + 1}</span>
              <h3 className="font-display text-xl text-white font-semibold mb-2">{title}</h3>
              <p className="text-sm text-cream/70 leading-relaxed">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
