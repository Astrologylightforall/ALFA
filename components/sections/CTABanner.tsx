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
    <section id="free-analysis" className="relative py-14 md:py-20 px-4 overflow-hidden z-10 bg-secondary-bg border-t border-border-accent">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6 text-center lg:text-left">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            {hi ? "निःशुल्क कुंडली विश्लेषण से शुरुआत करें" : "Start With a Free Horoscope Analysis"}
          </h2>
          <p className="font-body text-base md:text-lg text-cream/80 leading-relaxed">
            {hi
              ? "अपना जन्म विवरण साझा करें और मंजुल जी से निःशुल्क प्रारंभिक विश्लेषण पाएं। कोई बाध्यता नहीं।"
              : "Share your birth details and Manjul ji will give you a free initial look at your chart. No obligation."}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <CallLink location={location} className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-gradient-gold text-primary-bg font-bold">
              <Phone size={18} /> {hi ? "कॉल करें" : "Call Now"} · {SITE.phone.display}
            </CallLink>
            <WhatsAppLink location={location} className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#25D366] text-white font-bold">
              <MessageCircle size={18} /> {hi ? "WhatsApp पर संपर्क करें" : "WhatsApp for Free Analysis"}
            </WhatsAppLink>
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5 md:p-7 border border-gold-primary/20">
          <LeadForm variant="full" defaultService={defaultService} location={`${location}_form`} />
        </div>
      </div>
    </section>
  );
}
