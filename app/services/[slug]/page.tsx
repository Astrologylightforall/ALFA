import { SERVICES_DATA } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Phone, MessageCircle, Clock } from 'lucide-react';
import { CallLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import Disclaimer from '@/components/sections/Disclaimer';
import PricingBlock from '@/components/sections/PricingBlock';
import LeadForm from '@/components/forms/LeadForm';
import { SITE } from '@/lib/site';
import { pageMeta, SERVICE_SEO } from '@/lib/seo';
import { JsonLd, Breadcrumbs } from '@/components/seo/JsonLd';
import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import FAQAccordion from '@/components/ui/FAQAccordion';

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) return {};
  const seo = SERVICE_SEO[service.slug];
  return pageMeta({
    title: seo?.title ?? `${service.title} in Delhi | ALFA`,
    description: seo?.description ?? `${service.description} Consult Manjul Malhotra in Subhash Nagar, Delhi, or online across India.`,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const faqs = [
    { q: `What details do you need for ${service.title}?`, a: "Your date of birth, time of birth and place of birth, so your chart can be calculated correctly." },
    { q: "How long is a session?", a: SITE.pricing.sessionLength ? `A typical session is ${SITE.pricing.sessionLength}.` : "Session length is confirmed when you book." },
    { q: "Can I ask multiple questions?", a: "Yes. During your consultation you can ask about career, family or other areas related to the main topic." },
    { q: "Is this a guarantee of results?", a: "No. Astrology is offered as personal guidance to help you think through decisions." },
  ];

  const defaultService =
    service.slug === "kundali-matching" ? "Kundali matching" :
    service.slug === "career-astrology" ? "Career" :
    service.slug === "marriage-astrology" ? "Marriage" :
    service.slug === "gemstone-consultation" ? "Gemstone consultation" :
    service.slug === "kundali-reading" ? "Kundali reading" : "Other";

  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: service.title, path: `/services/${service.slug}` }]} />
      <JsonLd data={{
        '@type': 'Service',
        name: service.title,
        serviceType: service.title,
        description: service.description,
        provider: { '@id': `${SITE.url}/#business` },
        areaServed: [{ '@type': 'City', name: 'Delhi' }, { '@type': 'Country', name: 'India' }],
        url: `${SITE.url}/services/${service.slug}`,
      }} />
      <JsonLd data={{
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }} />
      <PageHero eyebrow={service.category} title={service.title}>{service.description}</PageHero>

      <section className="section bg-secondary-bg border-b border-border-accent">
        <div className="wrap grid items-start gap-12 lg:grid-cols-3">
          <div className="space-y-14 lg:col-span-2">
            <div>
              <h2 className="h2">What the consultation covers</h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {service.key_points.map((point) => (
                  <li key={point} className="card flex gap-3 p-4 text-[15px] text-cream/90"><span className="text-gold-primary">–</span>{point}</li>
                ))}
              </ul>
              <p className="mt-6 flex items-start gap-3 text-sm text-cream/70"><Clock size={18} className="mt-0.5 shrink-0 text-gold-primary" /> You will need your exact date, time and place of birth.</p>
            </div>
            <div>
              <h2 className="h2">Frequently asked questions</h2>
              <div className="mt-6"><FAQAccordion faqs={faqs} /></div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28">
            <div className="card space-y-5 p-6">
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">Book a consultation</h3>
                <p className="mt-1 text-sm text-cream/70">Private session with Manjul ji, by phone, WhatsApp or in person.</p>
              </div>
              <div className="grid gap-3">
                <CallLink location="service_page" className="btn btn-gold"><Phone size={18} /> Call Manjul Ji</CallLink>
                <WhatsAppLink location={`service_${service.slug}`} message={service.whatsapp_message} className="btn btn-wa"><MessageCircle size={18} /> WhatsApp</WhatsAppLink>
              </div>
              <div className="border-t border-border-accent pt-5">
                <LeadForm variant="compact" defaultService={defaultService} location={`service_${service.slug}_form`} />
              </div>
              <Disclaimer />
            </div>
          </aside>
        </div>
      </section>
      <PricingBlock />
    </>
  );
}
