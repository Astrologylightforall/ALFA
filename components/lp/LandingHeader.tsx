"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import { useTranslation } from "@/components/providers/LanguageProvider";

/** Minimal landing header: logo + phone + WhatsApp. No navigation. */
export default function LandingHeader({ waMessage }: { waMessage: string }) {
  const { language, setLanguage } = useTranslation();
  return (
    <header className="sticky top-0 z-40 bg-primary-bg/95 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="ALFA – Astrology Light For All logo" width={40} height={40} className="w-10 h-10 rounded-full border border-gold-primary/30" />
          <span className="font-display text-xl font-bold text-white">ALFA</span>
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            aria-label={language === "en" ? "Switch to Hindi" : "Switch to English"}
            className="min-h-[44px] px-3 text-[11px] font-bold rounded-full border border-gold-primary/30 text-gold-primary"
          >
            {language === "en" ? "EN | हिं" : "हिं | EN"}
          </button>
          <CallLink location="lp_header" aria-label={`Call ${SITE.phone.display}`} className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-gold-primary text-gold-primary text-sm font-bold">
            <Phone size={16} /> {SITE.phone.display}
          </CallLink>
          <WhatsAppLink location="lp_header" message={waMessage} aria-label="WhatsApp" className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#25D366] text-white text-sm font-bold">
            <MessageCircle size={16} /> WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </header>
  );
}
