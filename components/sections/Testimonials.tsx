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
    <section className="section bg-primary-bg border-b border-border-accent">
      <div className="wrap">
        <h2 className="h2">{c.title}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className="card p-6">
              <blockquote className="text-[15px] leading-relaxed text-cream/90">&ldquo;{t.text}&rdquo;</blockquote>
              <figcaption className="mt-4 text-xs text-muted-text">
                <span className="font-semibold text-gold-primary">{t.name}</span>{t.city ? `, ${t.city}` : ""} · {t.service}
                {t.reviewUrl && <> · <a href={t.reviewUrl} target="_blank" rel="noopener noreferrer" className="underline">Google</a></>}
              </figcaption>
            </figure>
          ))}
        </div>
        {SITE.googleReviewsUrl && <p className="mt-6"><a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="text-gold-primary underline">{c.viewGoogle}</a></p>}
      </div>
    </section>
  );
}
