"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";

/** Minimal landing header: logo + phone + WhatsApp. No navigation. */
export default function LandingHeader({ waMessage }: { waMessage: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border-accent bg-primary-bg">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <Image src="/images/logo.webp" alt="ALFA – Astrology Light For All logo" width={40} height={40} className="h-9 w-9 rounded-full" />
          <span className="font-display text-xl font-semibold text-white">ALFA</span>
        </span>
        <div className="flex items-center gap-2">
          <CallLink location="lp_header" aria-label={`Call ${SITE.phone.display}`} className="btn btn-line hidden !min-h-[44px] sm:inline-flex"><Phone size={16} /> {SITE.phone.display}</CallLink>
          <WhatsAppLink location="lp_header" message={waMessage} aria-label="WhatsApp" className="btn btn-wa !min-h-[44px]"><MessageCircle size={16} /> WhatsApp</WhatsAppLink>
        </div>
      </div>
    </header>
  );
}
