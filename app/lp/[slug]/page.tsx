import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANDING_PAGES, getLanding } from "@/lib/landing-pages";
import LandingHeader from "@/components/lp/LandingHeader";
import LandingHero from "@/components/lp/LandingHero";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import PricingBlock from "@/components/sections/PricingBlock";
import FAQSection from "@/components/sections/FAQSection";
import LocationCard from "@/components/sections/LocationCard";
import Disclaimer from "@/components/sections/Disclaimer";
import CTABanner from "@/components/sections/CTABanner";

export function generateStaticParams() {
  return LANDING_PAGES.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) return {};
  return {
    title: { absolute: `${page.title} | ALFA` },
    description: page.description,
    alternates: { canonical: `/lp/${page.slug}` },
    robots: { index: true, follow: true },
  };
}

export default async function LandingPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) notFound();

  return (
    // Cancels the global <main> top padding, because landing pages use their own minimal header.
    <div className="-mt-24">
      <LandingHeader waMessage={page.waMessage} />
      <LandingHero page={page} />
      <section className="px-4 py-10 bg-secondary-bg border-t border-border-accent relative z-10">
        <ul className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {page.points.map((p) => (
            <li key={p} className="bg-surface/30 border border-border-accent rounded-2xl p-5 text-center text-cream/90">✦ {p}</li>
          ))}
        </ul>
      </section>
      <HowItWorks />
      <Testimonials />
      <PricingBlock />
      <CTABanner defaultService={page.defaultService} location={`lp_${page.slug}_cta`} />
      <FAQSection />
      <LocationCard location={`lp_${page.slug}_location`} />
      <div className="px-4 pb-10 max-w-3xl mx-auto text-center relative z-10"><Disclaimer /></div>
    </div>
  );
}
