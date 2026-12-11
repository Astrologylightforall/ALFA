"use client";

import { useRef, useState, useEffect } from "react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import { SITE, hasRating } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import LeadForm from "@/components/forms/LeadForm";
import { Phone, MessageCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "usehooks-ts";
import CelestialBackground from "@/components/ui/CelestialBackground";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const { language } = useTranslation();
  const c = copy[language];
  const heroRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobileQuery = useMediaQuery("(max-width: 1024px)");
  const [hasMounted, setHasMounted] = useState(false);
  const isMobile = hasMounted && isMobileQuery;
  const [sparkles, setSparkles] = useState<{ top: string; left: string }[]>([]);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    setSparkles(
      Array.from({ length: 25 }, () => ({
        top: `${Math.random() * 80 + 10}%`,
        left: `${Math.random() * 80 + 10}%`,
      }))
    );
  }, []);

  useGSAP(() => {
    if (!heroRef.current || !containerRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (isMobile) {
        // Mobile: simple fade-in sequence, no parallax
        tl.fromTo(
          ".hero-text-item",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
        )
        .fromTo(
          ".hero-astrologer",
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" },
          "-=0.3"
        );
      } else {
        // Desktop: full entrance sequence with frame + parallax
        tl.fromTo(
          ".hero-frame-line",
          { opacity: 0, scale: 0.98 },
          { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }
        )
          .fromTo(
            ".hero-text-item",
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" },
            "-=0.8"
          )
          .fromTo(
            ".hero-astrologer",
            { x: 50, opacity: 0, scale: 0.95 },
            { x: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power4.out" },
            "-=0.6"
          );

        // Ambient Floating Environment Sparkles (desktop only)
        gsap.fromTo(
          ".hero-sparkle",
          { opacity: 0, y: 0, scale: 0.5 },
          {
            opacity: () => Math.random() * 0.4 + 0.2,
            y: () => (Math.random() - 0.5) * 60,
            x: () => (Math.random() - 0.5) * 40,
            scale: () => Math.random() * 1 + 0.5,
            duration: () => Math.random() * 4 + 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: { amount: 2 }
          }
        );

        // Advanced Mouse Parallax Trackers (desktop only)
        const xToAstro = gsap.quickTo(".hero-astrologer", "x", { duration: 0.8, ease: "power3" });
        const yToAstro = gsap.quickTo(".hero-astrologer", "y", { duration: 0.8, ease: "power3" });

        const handleMouseMove = (e: MouseEvent) => {
          const { innerWidth, innerHeight } = window;
          const xPos = (e.clientX / innerWidth - 0.5);
          const yPos = (e.clientY / innerHeight - 0.5);

          xToAstro(xPos * 40);
          yToAstro(yPos * 40);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
      }

    }, containerRef);
    return () => ctx.revert();
  }, [isMobile]);

  /* ─────────────────────── MOBILE LAYOUT ─────────────────────── */
  if (isMobile) {
    return (
      <section
        ref={heroRef}
        className="relative flex flex-col bg-primary-bg overflow-hidden pb-6"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary-bg/80 via-primary-bg to-primary-bg z-0" />

        <div ref={containerRef} className="relative z-10 flex flex-col w-full">
          <div className="hero-astrologer relative w-full flex items-end justify-center pt-2">
            <Image
              src="/images/manjul-hero.png"
              alt="Manjul Malhotra, Vedic astrologer in Subhash Nagar, Delhi"
              width={600}
              height={800}
              priority
              sizes="(max-width: 1024px) 50vw, 600px"
              className="w-[50%] max-w-[200px] h-auto object-contain filter drop-shadow-[0_15px_40px_rgba(0,0,0,0.5)]"
            />
          </div>

          <div className="flex flex-col items-center text-center px-5 pt-4 space-y-4">
            <p className="hero-text-item text-[11px] uppercase tracking-[0.2em] text-gold-primary/90">{c.hero.eyebrow}</p>
            <h1 className="hero-text-item font-display text-[1.9rem] leading-[1.15] font-bold tracking-tight text-white">
              {c.hero.h1}
            </h1>
            <p className="hero-text-item font-body text-[15px] text-cream/80 max-w-sm leading-relaxed">{c.hero.sub}</p>
            <div className="hero-text-item flex flex-col sm:flex-row gap-3 w-full ">
              <WhatsAppLink location="hero" className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#25D366] text-white font-bold text-[15px] shadow-lg hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <MessageCircle size={18} /> {c.hero.primary}
              </WhatsAppLink>
              <CallLink location="hero" className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full border-2 border-gold-primary text-gold-primary font-bold text-[15px] hover:bg-gold-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <Phone size={18} /> {c.hero.secondary}
              </CallLink>
            </div>
            <p className="hero-text-item text-xs text-cream/60 ">{c.hero.meta}</p>
            <div className="hero-text-item w-full glass-card rounded-2xl p-4 text-left border border-gold-primary/20">
              <p className="font-display text-lg text-white font-semibold mb-3">{c.hero.formTitle}</p>
              <LeadForm variant="compact" location="hero_form" />
            </div>
            <ul className="hero-text-item flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-cream/60">
              {c.trust.map((x) => <li key={x}>✦ {x}</li>)}
              {hasRating() && <li>★ {SITE.rating} on Google ({SITE.reviewCount} reviews)</li>}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  /* ─────────────────────── DESKTOP LAYOUT ─────────────────────── */
  return (
    <section
      ref={heroRef}
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-24 overflow-hidden bg-primary-bg"
    >
      {/* Absolute Background Layer */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary-bg/80 via-primary-bg to-primary-bg z-0" />

      {/* Decorative Ornate Frame */}
      <div className="hero-frame-line absolute inset-10 border border-gold-primary/20 rounded-2xl pointer-events-none z-10">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold-primary/60 rounded-tl-xl" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold-primary/60 rounded-tr-xl" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold-primary/60 rounded-bl-xl" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold-primary/60 rounded-br-xl" />
        <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 rotate-45 bg-gold-primary/80 border border-gold-primary/40" />
        <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 rotate-45 bg-gold-primary/80 border border-gold-primary/40" />
      </div>

      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {sparkles.map((sparkle, i) => (
          <div
            key={i}
            className="hero-sparkle absolute w-1 h-1 bg-gold-primary rounded-full opacity-0"
            style={{
              top: sparkle.top,
              left: sparkle.left,
            }}
          />
        ))}
      </div>

      <div ref={containerRef} className="max-w-7xl mx-auto w-full grid grid-cols-12 gap-10 items-center z-10 pt-10 px-16">
        {/* Left: Content */}
        <div className="col-span-6 flex flex-col items-start text-left space-y-4 relative">
          <p className="hero-text-item text-xs uppercase tracking-[0.25em] text-gold-primary/90">{c.hero.eyebrow}</p>
          <h1 className="hero-text-item font-display text-4xl lg:text-[2.7rem] leading-[1.12] font-bold tracking-tight text-white">
            {c.hero.h1}
          </h1>
          <p className="hero-text-item font-body text-[18px] text-cream/80 max-w-xl leading-relaxed">{c.hero.sub}</p>
          <div className="hero-text-item flex flex-col sm:flex-row gap-3 w-full ">
              <WhatsAppLink location="hero" className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#25D366] text-white font-bold text-[15px] shadow-lg hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <MessageCircle size={18} /> {c.hero.primary}
              </WhatsAppLink>
              <CallLink location="hero" className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full border-2 border-gold-primary text-gold-primary font-bold text-[15px] hover:bg-gold-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <Phone size={18} /> {c.hero.secondary}
              </CallLink>
            </div>
            <p className="hero-text-item text-xs text-cream/60 ">{c.hero.meta}</p>
          <div className="hero-text-item glass-card p-5 rounded-2xl max-w-md w-full border-gold-primary/20">
            <p className="font-display text-xl text-white font-semibold mb-3">{c.hero.formTitle}</p>
            <LeadForm variant="compact" location="hero_form" />
          </div>
        </div>

        {/* Right: Visuals */}
        <div className="col-span-6 relative flex justify-center items-center w-full min-h-[550px]">
          <CelestialBackground />

          <div className="hero-astrologer relative w-full h-[550px] flex items-end justify-center z-10 group">
            <Image
              src="/images/manjul-hero.png"
              alt="Manjul Malhotra, Vedic astrologer in Subhash Nagar, Delhi"
              sizes="(max-width: 1280px) 40vw, 520px"
              width={600}
              height={800}
              priority
              className="h-full w-auto object-contain filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)] scale-110 origin-bottom"
            />
          </div>
        </div>
      </div>

      <ul className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 z-20 text-[12px] text-cream/70 font-body">
        {c.trust.map((x) => <li key={x}>✦ {x}</li>)}
        {hasRating() && <li>★ {SITE.rating} on Google ({SITE.reviewCount} reviews)</li>}
      </ul>
    </section>
  );
}
