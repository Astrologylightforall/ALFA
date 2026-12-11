"use client";

import { Phone, MessageCircle, Wifi } from "lucide-react";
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
    <section className="px-4 py-10 md:py-16 bg-primary-bg relative z-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-5 text-center lg:text-left">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">{page.h1}</h1>
          <p className="text-cream/80 text-base md:text-lg leading-relaxed">{page.sub}</p>
          {page.online ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-primary/40 px-4 py-2 text-gold-primary text-sm font-semibold">
              <Wifi size={16} /> {language === "hi" ? "पूरे भारत में ऑनलाइन उपलब्ध" : "Available online across India"}
            </p>
          ) : (
            <p className="text-gold-primary text-sm font-semibold">{SITE.address.full} · {language === "hi" ? "ऑनलाइन भी उपलब्ध" : "Online also available"}</p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <WhatsAppLink location="lp_hero" message={page.waMessage} className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#25D366] text-white font-bold">
              <MessageCircle size={18} /> {c.hero.primary}
            </WhatsAppLink>
            <CallLink location="lp_hero" className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full border-2 border-gold-primary text-gold-primary font-bold">
              <Phone size={18} /> {c.hero.secondary}
            </CallLink>
          </div>
          <ul className="flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-1 text-xs text-cream/70">
            {c.trust.map((x) => <li key={x}>✦ {x}</li>)}
            {hasRating() && <li>★ {SITE.rating} on Google ({SITE.reviewCount} reviews)</li>}
          </ul>
        </div>
        <div className="glass-card rounded-2xl p-5 md:p-6 border border-gold-primary/20">
          <p className="font-display text-xl text-white font-semibold mb-3">{c.hero.formTitle}</p>
          <LeadForm variant="compact" defaultService={page.defaultService} location={`lp_${page.slug}`} />
        </div>
      </div>
    </section>
  );
}
