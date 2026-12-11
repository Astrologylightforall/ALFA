"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { WhatsAppLink } from "@/components/ui/ContactLinks";
import { fireAdsConversion, trackEvent } from "@/lib/tracking";

export default function ThankYouClient() {
  const { language } = useTranslation();
  const hi = language === "hi";

  useEffect(() => {
    // Form conversion fires here (once per visit to this page). Configure ONE of: this label, or the lead_form_submit event in GTM.
    fireAdsConversion("lead");
    trackEvent("cta_click", { location: "thank_you_view" });
  }, []);

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-24">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white">{hi ? "धन्यवाद!" : "Thank you!"}</h1>
        <p className="text-cream/80 text-base leading-relaxed">
          {hi
            ? "आपका अनुरोध मिल गया है। हम जल्द ही आपसे संपर्क करेंगे। तुरंत बात करने के लिए WhatsApp करें।"
            : "We have received your request and will contact you shortly. For a faster reply, message us on WhatsApp."}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <WhatsAppLink location="thank_you" className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-full bg-[#25D366] text-white font-bold">
            WhatsApp
          </WhatsAppLink>
          <Link href="/" className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-full border border-gold-primary/50 text-gold-primary font-bold">
            {hi ? "होम पर जाएँ" : "Back to home"}
          </Link>
        </div>
      </div>
    </section>
  );
}
