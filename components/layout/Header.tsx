"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { SITE } from "@/lib/site";
import { CallLink } from "@/components/ui/ContactLinks";
import { trackEvent } from "@/lib/tracking";
import { isBareRoute } from "@/lib/route-flags";

export default function Header() {
  const { t, language, setLanguage } = useTranslation();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (isBareRoute(pathname)) return null;

  const links = [
    { label: t("nav.services"), href: "/services" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.testimonials"), href: "/testimonials" },
    { label: t("nav.blog"), href: "/blog" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-20 border-b border-border-accent bg-primary-bg/95">
      <div className="wrap flex h-full items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="ALFA home">
          <Image src="/images/logo.png" alt="ALFA – Astrology Light For All logo" width={44} height={44} className="h-10 w-10 rounded-full" priority />
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold text-white">ALFA</span>
            <span className="hidden xl:block text-[10px] uppercase tracking-[0.18em] text-muted-text">Astrology Light For All</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`whitespace-nowrap text-sm font-medium transition-colors ${pathname.startsWith(l.href) ? "text-gold-primary" : "text-cream/80 hover:text-white"}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            aria-label={language === "en" ? "Switch to Hindi" : "Switch to English"}
            className="min-h-[44px] min-w-[44px] rounded-md border border-border-accent px-3 text-xs font-semibold text-cream/80 hover:border-gold-primary/60"
          >
            {language === "en" ? "हिं" : "EN"}
          </button>
          <CallLink location="header" className="hidden xl:inline-flex items-center gap-2 min-h-[44px] px-3 text-sm text-cream/80 hover:text-white whitespace-nowrap">
            <Phone size={15} className="text-gold-primary" /> {SITE.phone.display}
          </CallLink>
          <Link href="/#free-analysis" onClick={() => trackEvent("cta_click", { location: "header" })} className="btn btn-gold hidden lg:inline-flex !min-h-[44px] whitespace-nowrap">
            {t("nav.book_free")}
          </Link>
          <button className="lg:hidden flex min-h-[44px] min-w-[44px] items-center justify-center text-cream" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu size={26} />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-primary-bg lg:hidden" role="dialog" aria-modal="true">
          <div className="wrap flex h-20 items-center justify-between border-b border-border-accent">
            <span className="font-display text-xl font-semibold text-white">ALFA</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex min-h-[44px] min-w-[44px] items-center justify-center text-cream"><X size={28} /></button>
          </div>
          <nav className="wrap flex flex-col py-6" aria-label="Mobile">
            {[{ label: t("nav.home"), href: "/" }, ...links].map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-border-accent py-4 font-display text-2xl text-white">
                {l.label}
              </Link>
            ))}
            <Link href="/#free-analysis" onClick={() => { setOpen(false); trackEvent("cta_click", { location: "mobile_menu" }); }} className="btn btn-gold mt-8">
              {t("nav.book_free")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
