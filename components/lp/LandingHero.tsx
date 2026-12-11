"use client";

import { Phone, MessageCircle, Wifi, Check } from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import { SITE, hasRating } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import LeadForm from "@/components/forms/LeadForm";
import type { LandingPage } from "@/lib/landing-pages";

export default function LandingHero({ page }: { page: LandingPage }) {
  const { language } = useTranslation();
  const c = copy[language];
  return (
    <section className="border-b border-border-accent bg-primary-bg">
      <div className="wrap grid items-start gap-10 py-10 md:py-16 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="font-display text-[2.2rem] leading-[1.1] font-semibold text-white md:text-5xl">{page.h1}</h1>
          <p className="lead mt-4">{page.sub}</p>
          {page.online ? (
            <p className="mt-5 inline-flex items-center gap-2 rounded-md border border-gold-primary/40 px-3 py-2 text-sm font-semibold text-gold-primary"><Wifi size={16} /> {language === "hi" ? "पूरे भारत में ऑनलाइन उपलब्ध" : "Available online across India"}</p>
          ) : (
            <p className="mt-5 text-sm font-semibold text-gold-primary">{SITE.address.full} · {language === "hi" ? "ऑनलाइन भी उपलब्ध" : "Online also available"}</p>
          )}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink location="lp_hero" message={page.waMessage} className="btn btn-wa"><MessageCircle size={18} /> {c.hero.primary}</WhatsAppLink>
            <CallLink location="lp_hero" className="btn btn-line"><Phone size={18} /> {c.hero.secondary}</CallLink>
          </div>
          <ul className="mt-6 grid gap-2 text-sm text-cream/80 sm:grid-cols-2">
            {c.trust.map((x) => <li key={x} className="flex items-center gap-2"><Check size={16} className="text-gold-primary" /> {x}</li>)}
            {hasRating() && <li className="flex items-center gap-2"><Check size={16} className="text-gold-primary" /> {SITE.rating} on Google ({SITE.reviewCount} reviews)</li>}
          </ul>
        </div>
        <div className="card p-6 md:p-7">
          <p className="font-display text-2xl font-semibold text-white">{c.hero.formTitle}</p>
          <div className="mt-5"><LeadForm variant="compact" defaultService={page.defaultService} location={`lp_${page.slug}`} /></div>
        </div>
      </div>
    </section>
  );
}
