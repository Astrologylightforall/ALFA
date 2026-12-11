"use client";

import { MapPin, Clock, Phone } from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import { SITE } from "@/lib/site";
import { CallLink, DirectionsLink } from "@/components/ui/ContactLinks";

/** Location block. The map iframe is lazy-loaded and built from the exact address. */
export default function LocationCard({ location = "location" }: { location?: string }) {
  const { language } = useTranslation();
  const c = copy[language].location;
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(SITE.address.full)}&output=embed`;
  return (
    <section className="section bg-secondary-bg border-b border-border-accent">
      <div className="wrap grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="h2">{c.title}</h2>
          <ul className="mt-6 space-y-4 text-cream/80">
            <li className="flex gap-3"><MapPin className="mt-1 shrink-0 text-gold-primary" size={18} />{SITE.address.full}</li>
            <li className="flex gap-3"><Clock className="mt-1 shrink-0 text-gold-primary" size={18} />{SITE.hours.text}</li>
            <li className="flex gap-3"><Phone className="mt-1 shrink-0 text-gold-primary" size={18} /><CallLink location={location} className="underline underline-offset-4">{SITE.phone.display}</CallLink></li>
          </ul>
          <DirectionsLink location={location} className="btn btn-line mt-7">{c.directions}</DirectionsLink>
        </div>
        <div className="h-[300px] overflow-hidden rounded-lg border border-border-accent md:h-[380px]">
          <iframe src={embed} title={`Map: ${SITE.address.full}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />
        </div>
      </div>
    </section>
  );
}
