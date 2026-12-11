"use client";

import Image from "next/image";
import { Phone, MessageCircle, Check } from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import { SITE, hasRating } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import LeadForm from "@/components/forms/LeadForm";

export default function Hero() {
  const { language } = useTranslation();
  const c = copy[language];
  return (
    <section className="border-b border-border-accent bg-primary-bg">
      <div className="wrap grid items-start gap-10 py-12 md:py-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="eyebrow">{c.hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-[2.4rem] leading-[1.08] font-semibold text-white md:text-6xl">{c.hero.h1}</h1>
          <p className="lead mt-5 max-w-xl">{c.hero.sub}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink location="hero" className="btn btn-wa"><MessageCircle size={18} /> {c.hero.primary}</WhatsAppLink>
            <CallLink location="hero" className="btn btn-line"><Phone size={18} /> {c.hero.secondary}</CallLink>
          </div>
          <p className="mt-3 text-sm text-muted-text">{c.hero.meta}</p>

          <ul className="mt-8 grid gap-2.5 text-sm text-cream/80 sm:grid-cols-2">
            {c.trust.map((x) => (
              <li key={x} className="flex items-center gap-2"><Check size={16} className="shrink-0 text-gold-primary" /> {x}</li>
            ))}
            {hasRating() && <li className="flex items-center gap-2"><Check size={16} className="text-gold-primary" /> {SITE.rating} on Google ({SITE.reviewCount} reviews)</li>}
          </ul>

          <div className="mt-10 flex items-center gap-4 border-t border-border-accent pt-6">
            <Image src="/images/manjul-hero.png" alt="Manjul Malhotra, Vedic astrologer in Subhash Nagar, Delhi" width={112} height={112} priority sizes="56px" className="h-14 w-14 rounded-full border border-border-accent bg-surface object-cover object-top" />
            <div>
              <p className="font-display text-xl font-semibold text-white">Manjul Malhotra</p>
              <p className="text-sm text-muted-text">{language === "hi" ? "वैदिक ज्योतिषी · सुभाष नगर, नई दिल्ली" : "Vedic astrologer · Subhash Nagar, New Delhi"}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="card p-6 md:p-7">
            <h2 className="font-display text-2xl font-semibold text-white">{c.hero.formTitle}</h2>
            <div className="mt-5"><LeadForm variant="compact" location="hero_form" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
