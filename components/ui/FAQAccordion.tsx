/** Accessible, JS-free accordion using native <details>. */
interface FAQ { q: string; a: string }

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="divide-y divide-border-accent border-y border-border-accent">
      {faqs.map((f) => (
        <details key={f.q} className="group py-1">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-xl font-semibold text-white [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="text-2xl leading-none text-gold-primary transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="pb-4 pr-8 text-[15px] leading-relaxed text-cream/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
