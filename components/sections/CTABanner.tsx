"use client";

import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import LeadForm from "@/components/forms/LeadForm";
import Orbit3D from "@/components/ui/Orbit3D";

/** Main conversion block: full lead form + call + WhatsApp. */
export default function CTABanner({ defaultService, location = "cta_banner" }: { defaultService?: string; location?: string }) {
  return (
    <section id="free-analysis" className="section scroll-mt-24 bg-secondary-bg border-b border-border-accent">
      <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow">{"Get started"}</p>
          <h2 className="h2 mt-3">{"Start with a free horoscope analysis"}</h2>
          <p className="lead mt-4 max-w-lg">
            {"Share your birth details and Manjul ji will give you a free initial look at your chart. No obligation."}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink location={location} className="btn btn-wa"><MessageCircle size={18} /> {"WhatsApp us"}</WhatsAppLink>
            <CallLink location={location} className="btn btn-line"><Phone size={18} /> {SITE.phone.display}</CallLink>
          </div>
          <Orbit3D className="mt-10 hidden sm:block !mx-0 lg:!mx-0" />
          <p className="mt-5 text-sm text-cream/80">Want a fixed time? <Link href="/book" className="font-semibold text-gold-primary underline underline-offset-4">Book an online consultation</Link></p>
        </div>
        <div className="card p-6 md:p-8">
          <LeadForm variant="full" defaultService={defaultService} location={`${location}_form`} />
        </div>
      </div>
    </section>
  );
}
