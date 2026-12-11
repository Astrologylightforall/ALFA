"use client";

import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import { SITE } from "@/lib/site";
import { TESTIMONIALS, MIN_TESTIMONIALS } from "@/data/testimonials";

/** Hidden until at least MIN_TESTIMONIALS real reviews exist in data/testimonials.ts. */
export default function Testimonials() {
  const { language } = useTranslation();
  const c = copy[language].testimonials;
  if (TESTIMONIALS.length < MIN_TESTIMONIALS) return null;
  return (
    <section className="py-14 md:py-20 px-4 bg-secondary-bg border-t border-border-accent relative z-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white text-center mb-8">{c.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className="bg-surface/30 border border-border-accent rounded-2xl p-6">
              <blockquote className="text-cream/90 text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</blockquote>
              <figcaption className="mt-4 text-xs text-cream/60">
                <span className="font-bold text-gold-primary">{t.name}</span>
                {t.city ? `, ${t.city}` : ""} · {t.service}
                {t.reviewUrl && <> · <a href={t.reviewUrl} target="_blank" rel="noopener noreferrer" className="underline">Google</a></>}
              </figcaption>
            </figure>
          ))}
        </div>
        {SITE.googleReviewsUrl && (
          <p className="text-center mt-6">
            <a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="text-gold-primary underline">{c.viewGoogle}</a>
          </p>
        )}
      </div>
    </section>
  );
}
