import { pageMeta } from "@/lib/seo";
import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES_DATA } from '@/lib/data';
import PageHero from '@/components/sections/PageHero';
import ServiceCardActions from '@/components/sections/ServiceCardActions';

export const metadata: Metadata = pageMeta({
  title: "Astrology Services in Delhi | Kundali, Marriage, Career",
  description: "Kundali reading and matching, marriage and career astrology, gemstone consultation and Vastu guidance with Manjul Malhotra, in Delhi or online across India.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Astrology services">
        From birth chart analysis to practical remedies: guidance for the decisions that matter, in Delhi or online.
      </PageHero>
      <section className="section bg-secondary-bg">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {SERVICES_DATA.map((s) => (
            <article key={s.slug} className="card flex flex-col p-6 md:p-8">
              <p className="eyebrow">{s.category}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                <Link href={s.href} className="hover:text-gold-light">{s.title}</Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">{s.description}</p>
              <ul className="mt-4 flex-1 space-y-1.5 text-sm text-cream/80">
                {s.key_points.slice(0, 3).map((k) => <li key={k} className="flex gap-2"><span className="text-gold-primary">–</span>{k}</li>)}
              </ul>
              <ServiceCardActions slug={s.slug} message={s.whatsapp_message} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
