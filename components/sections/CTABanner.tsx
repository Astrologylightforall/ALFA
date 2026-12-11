"use client";

import { Phone, MessageCircle } from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { SITE } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import LeadForm from "@/components/forms/LeadForm";

/** Main conversion block: full lead form + call + WhatsApp. */
export default function CTABanner({ defaultService, location = "cta_banner" }: { defaultService?: string; location?: string }) {
  const { language } = useTranslation();
  const hi = language === "hi";
  return (
    <section id="free-analysis" className="section scroll-mt-24 bg-secondary-bg border-b border-border-accent">
      <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow">{hi ? "शुरुआत करें" : "Get started"}</p>
          <h2 className="h2 mt-3">{hi ? "निःशुल्क कुंडली विश्लेषण से शुरुआत करें" : "Start with a free horoscope analysis"}</h2>
          <p className="lead mt-4 max-w-lg">
            {hi ? "अपना जन्म विवरण साझा करें और मंजुल जी से निःशुल्क प्रारंभिक विश्लेषण पाएं। कोई बाध्यता नहीं।" : "Share your birth details and Manjul ji will give you a free initial look at your chart. No obligation."}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink location={location} className="btn btn-wa"><MessageCircle size={18} /> {hi ? "WhatsApp पर संपर्क करें" : "WhatsApp us"}</WhatsAppLink>
            <CallLink location={location} className="btn btn-line"><Phone size={18} /> {SITE.phone.display}</CallLink>
          </div>
        </div>
        <div className="card p-6 md:p-8">
          <LeadForm variant="full" defaultService={defaultService} location={`${location}_form`} />
        </div>
      </div>
    </section>
  );
}
