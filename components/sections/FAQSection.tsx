"use client";

import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import FAQAccordion from "@/components/ui/FAQAccordion";

export default function FAQSection() {
  const { language } = useTranslation();
  const c = copy[language].faq;
  const faqs = c.items.map(([q, a]) => ({ q, a }));
  // FAQPage JSON-LD is always emitted in English (the indexed default language).
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.en.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <section className="py-14 md:py-20 px-4 bg-primary-bg border-t border-border-accent relative z-10">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white text-center mb-8">{c.title}</h2>
        <FAQAccordion faqs={faqs} />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
