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
    <section className="border-b border-border-accent bg-secondary-bg py-12 md:py-16">
      <div className="wrap flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="h2">{c.title}</h2>
        {startingFrom ? (
          <ul className="flex flex-wrap gap-3 text-sm text-cream">
            <li className="rounded-md border border-border-accent px-4 py-2">{c.from} {startingFrom}</li>
            {sessionLength && <li className="rounded-md border border-border-accent px-4 py-2">{c.session}: {sessionLength}</li>}
            <li className="rounded-md border border-border-accent px-4 py-2">{c.modes}</li>
          </ul>
        ) : (
          <p className="max-w-md text-cream/75">{c.noPrice}</p>
        )}
      </div>
    </section>
  );
}
