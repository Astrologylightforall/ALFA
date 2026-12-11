"use client";

import { MapPin, Clock, Phone } from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import { SITE } from "@/lib/site";
import { CallLink, DirectionsLink } from "@/components/ui/ContactLinks";

/** Lightweight location block. The map iframe is built from the exact address and lazy-loaded; no third-party JS until it scrolls into view. */
export default function LocationCard({ location = "location" }: { location?: string }) {
  const { language } = useTranslation();
  const c = copy[language].location;
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(`${SITE.address.full}`)}&output=embed`;
  return (
    <section className="py-14 md:py-20 px-4 bg-primary-bg border-t border-border-accent relative z-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-5">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">{c.title}</h2>
          <p className="flex gap-3 text-cream/80"><MapPin className="text-gold-primary shrink-0 mt-1" size={20} />{SITE.address.full}</p>
          <p className="flex gap-3 text-cream/80"><Clock className="text-gold-primary shrink-0 mt-1" size={20} />{SITE.hours.text}</p>
          <p className="flex gap-3 text-cream/80"><Phone className="text-gold-primary shrink-0 mt-1" size={20} />
            <CallLink location={location} className="text-gold-primary underline">{SITE.phone.display}</CallLink>
          </p>
          <DirectionsLink location={location} className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-full border-2 border-gold-primary text-gold-primary font-bold hover:bg-gold-primary/10">
            {c.directions}
          </DirectionsLink>
        </div>
        <div className="h-[280px] md:h-[380px] rounded-2xl overflow-hidden border border-gold-primary/20">
          <iframe
            src={embed}
            title={`Map: ${SITE.address.full}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
