"use client";

import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import { SITE } from "@/lib/site";

/** Reads from lib/site.ts. Numbers stay hidden until confirmed. */
export default function PricingBlock() {
  const { language } = useTranslation();
  const c = copy[language].pricing;
  const { startingFrom, sessionLength } = SITE.pricing;
  return (
    <section className="py-12 md:py-16 px-4 bg-secondary-bg border-t border-border-accent relative z-10">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white">{c.title}</h2>
        {startingFrom ? (
          <div className="flex flex-wrap justify-center gap-3 text-cream">
            <span className="px-4 py-2 rounded-full border border-gold-primary/30">{c.from} {startingFrom}</span>
            {sessionLength && <span className="px-4 py-2 rounded-full border border-gold-primary/30">{c.session}: {sessionLength}</span>}
            <span className="px-4 py-2 rounded-full border border-gold-primary/30">{c.modes}</span>
          </div>
        ) : (
          <p className="text-cream/80 text-lg">{c.noPrice}</p>
        )}
      </div>
    </section>
  );
}
