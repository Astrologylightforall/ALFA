"use client";

import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import FAQAccordion from "@/components/ui/FAQAccordion";

export default function FAQSection() {
  const { language } = useTranslation();
  const c = copy[language].faq;
  const faqs = c.items.map(([q, a]) => ({ q, a }));
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.en.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <section className="section bg-primary-bg border-b border-border-accent">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-4">{c.title}</h2>
        <div className="lg:col-span-8"><FAQAccordion faqs={faqs} /></div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
