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
    title: { absolute: page.title.includes('ALFA') ? page.title : `${page.title} | ALFA` },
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
      <section className="border-b border-border-accent bg-secondary-bg py-10">
        <ul className="wrap grid gap-4 md:grid-cols-3">
          {page.points.map((p) => (
            <li key={p} className="card px-5 py-4 text-cream/90">{p}</li>
          ))}
        </ul>
      </section>
      <HowItWorks />
      <Testimonials />
      <PricingBlock />
      <CTABanner defaultService={page.defaultService} location={`lp_${page.slug}_cta`} />
      <FAQSection />
      <LocationCard location={`lp_${page.slug}_location`} />
      <div className="wrap pb-24 pt-8 md:pb-10"><Disclaimer /></div>
    </div>
  );
}
