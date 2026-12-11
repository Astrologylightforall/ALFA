"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";
import { SITE, hasRating } from "@/lib/site";
import { CallLink } from "@/components/ui/ContactLinks";
import { trackEvent } from "@/lib/tracking";
import { isBareRoute } from "@/lib/route-flags";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import gsap from "gsap";

export default function Header() {
  const { t, language, setLanguage } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const lastYRef = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastYRef.current;
    if (latest > 10) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else if (latest < previous) {
      setIsHidden(false);
    }
    lastYRef.current = latest;
  });

  const navLinks = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.services"), href: "/services" },
    { label: t("nav.blog"), href: "/blog" },
    { label: t("nav.testimonials"), href: "/testimonials" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  if (isBareRoute(pathname)) return null;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-secondary-bg text-cream text-[11px] py-2 px-4 hidden md:flex justify-between items-center z-50 fixed top-0 w-full font-body border-b border-white/5 shadow-sm">
        <div className="flex items-center gap-6">
          <CallLink location="top_bar" className="flex items-center gap-1.5 hover:text-gold-primary transition-colors">
            <Phone size={12} className="text-gold-primary" />
            <span className="font-semibold">{SITE.phone.display}</span>
          </CallLink>
          <span className="text-cream/50">{SITE.hours.text}</span>
        </div>

        <div className="flex items-center gap-2 text-cream/70">
          {hasRating() ? (
            <><span className="text-gold-primary">★</span> {SITE.rating} on Google ({SITE.reviewCount} reviews)</>
          ) : (
            <span>Hindi &amp; English · Online across India</span>
          )}
        </div>
      </div>

      {/* Main Nav */}
      <motion.header
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={isHidden ? "hidden" : "visible"}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className={`fixed left-0 w-full z-40 transition-all duration-500 ${isScrolled
          ? "top-0 md:top-10 bg-primary-bg/95 backdrop-blur-xl shadow-2xl border-b border-white/10"
          : "top-0 md:top-10 bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Image
                src="/images/logo.png"
                alt="ALFA – Astrology Light For All logo"
                width={50}
                height={50}
                className="w-10 h-10 md:w-12 md:h-12 object-contain rounded-full border border-gold-primary/30 group-hover:border-gold-primary transition-colors duration-500"
              />
              <div className="absolute inset-0 rounded-full bg-gold-primary/10 group-hover:bg-transparent transition-colors" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl md:text-2xl font-bold text-white tracking-tight">ALFA</span>
              <span className="text-[9px] text-gold-primary/70 font-body uppercase tracking-[0.2em] hidden sm:block">Astrology Light For All</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className="relative group py-2 overflow-hidden">
                  <span className={`text-sm font-semibold transition-colors duration-300 ${isActive ? "text-gold-primary" : "text-cream group-hover:text-gold-primary"}`}>
                    {link.label}
                  </span>
                  <span className={`absolute left-0 bottom-1 w-full h-[1.5px] bg-gold-primary transition-transform duration-300 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-5">
            <button
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              aria-label={language === "en" ? "Switch to Hindi" : "Switch to English"}
              className="min-h-[44px] text-[11px] font-bold px-3 py-1.5 rounded-full border border-gold-primary/30 text-gold-primary hover:bg-gold-primary hover:text-primary-bg transition-all"
            >
              {language === "en" ? "EN | हिं" : "हिं | EN"}
            </button>

            <Link
              href="/#free-analysis"
              onClick={() => trackEvent("cta_click", { location: "header" })}
              className="hidden md:flex items-center bg-gradient-gold text-primary-bg text-sm font-bold px-7 py-2.5 rounded-full shadow-lg hover:scale-[1.05] transition-all duration-300"
            >
              {t("nav.book_free")}
            </Link>

            <button className="md:hidden text-gold-primary min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Open menu" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={28} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 bg-primary-bg/98 backdrop-blur-2xl z-50 transform ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-500 ease-in-out md:hidden flex flex-col`}>
        <div className="flex justify-between items-center p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="ALFA" width={32} height={32} className="rounded-full" />
            <span className="font-display text-xl text-white font-bold">ALFA</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu" className="text-gold-primary p-2 min-w-[44px] min-h-[44px]">
            <X size={32} />
          </button>
        </div>
        <nav className="flex flex-col items-center gap-10 mt-20 px-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-4xl font-display font-bold transition-all ${pathname === link.href ? "text-gold-primary" : "text-cream hover:text-gold-primary"}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#free-analysis"
            className="w-full text-center bg-gradient-gold text-primary-bg text-xl font-bold py-5 rounded-full mt-10"
            onClick={() => { setIsMobileMenuOpen(false); trackEvent("cta_click", { location: "mobile_menu" }); }}
          >
            {t("nav.book_free")}
          </Link>
        </nav>
      </div>
    </>
  );
}
