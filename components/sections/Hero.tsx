"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, Check } from "lucide-react";
import { copy } from "@/lib/copy";
import { SITE, hasRating } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import LeadForm from "@/components/forms/LeadForm";

/** Wheel of 12 houses: pure SVG, rotates slowly behind the content. */
function ChartWheel() {
  const spokes = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className="hero-wheel" viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true">
      <g className="spin-slow" strokeWidth="1">
        <circle cx="200" cy="200" r="190" />
        <circle cx="200" cy="200" r="150" strokeDasharray="2 7" />
        {spokes.map((a) => <line key={a} x1="200" y1="50" x2="200" y2="10" transform={`rotate(${a} 200 200)`} />)}
        {spokes.map((a) => <circle key={`d${a}`} cx="200" cy="30" r="3" fill="currentColor" transform={`rotate(${a + 15} 200 200)`} />)}
      </g>
      <g className="spin-rev" strokeWidth="1">
        <circle cx="200" cy="200" r="110" />
        <rect x="120" y="120" width="160" height="160" transform="rotate(45 200 200)" />
        <rect x="120" y="120" width="160" height="160" />
        <circle cx="200" cy="200" r="6" fill="currentColor" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const c = copy;
  const ref = useRef<HTMLElement>(null);

  // Gentle pointer parallax on the aurora blobs (fine pointers only, throttled with rAF).
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5).toFixed(3)));
        el.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5).toFixed(3)));
      });
    };
    el.addEventListener("pointermove", move);
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  // Highlight the last phrase of the heading ("Free Initial Horoscope Analysis").
  const [lead, key] = c.hero.h1.includes(" – ") ? c.hero.h1.split(" – ") : [c.hero.h1, ""];

  return (
    <section ref={ref} className="hero-mesh relative overflow-hidden border-b border-border-accent bg-primary-bg">
      <div className="hero-aurora" aria-hidden="true">
        <div className="hero-blob b1"><i /></div>
        <div className="hero-blob b2"><i /></div>
        <div className="hero-blob b3"><i /></div>
      </div>
      <ChartWheel />
      <div className="wrap relative z-10 grid items-start gap-10 py-12 md:py-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="eyebrow hero-in">{c.hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-[2.4rem] leading-[1.08] font-semibold text-white md:text-6xl">
            {lead}{key && <> – <span className="text-shine">{key}</span></>}
          </h1>
          <p className="lead hero-in mt-5 max-w-xl" style={{ ["--delay" as string]: ".1s" }}>{c.hero.sub}</p>

          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={{ ["--delay" as string]: ".2s" }}>
            <WhatsAppLink location="hero" className="btn btn-wa btn-sheen"><MessageCircle size={18} /> {c.hero.primary}</WhatsAppLink>
            <CallLink location="hero" className="btn btn-line"><Phone size={18} /> {c.hero.secondary}</CallLink>
          </div>
          <p className="hero-in mt-3 text-sm text-muted-text" style={{ ["--delay" as string]: ".3s" }}>{c.hero.meta}</p>
          <Link href="/book" style={{ ["--delay" as string]: ".35s" }} className="hero-in mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-gold-primary underline underline-offset-4">Or book a time online</Link>

          <ul className="hero-in mt-8 grid gap-2.5 text-sm text-cream/80 sm:grid-cols-2" style={{ ["--delay" as string]: ".45s" }}>
            {c.trust.map((x) => (
              <li key={x} className="flex items-center gap-2"><Check size={16} className="shrink-0 text-gold-primary" /> {x}</li>
            ))}
            {hasRating() && <li className="flex items-center gap-2"><Check size={16} className="text-gold-primary" /> {SITE.rating} on Google ({SITE.reviewCount} reviews)</li>}
          </ul>

          <div className="hero-in mt-10 flex items-center gap-4 border-t border-border-accent pt-6" style={{ ["--delay" as string]: ".55s" }}>
            <Image src="/images/manjul-hero.webp" alt="Manjul Malhotra, Vedic astrologer in Subhash Nagar, Delhi" width={112} height={112} priority sizes="56px" className="h-14 w-14 rounded-full border border-border-accent bg-surface object-cover object-top" />
            <div>
              <p className="font-display text-xl font-semibold text-white">Manjul Malhotra</p>
              <p className="text-sm text-muted-text">{"Vedic astrologer · Subhash Nagar, New Delhi"}</p>
            </div>
          </div>
        </div>

        <div className="hero-in lg:col-span-5" style={{ ["--delay" as string]: ".3s" }}>
          <div className="card card-glow relative p-6 md:p-8 lg:sticky lg:top-28">
            <span className="chip-float absolute -top-3 right-5 inline-flex items-center gap-2 rounded-full border border-border-accent bg-surface px-3 py-1 text-xs font-semibold text-gold-primary shadow-sm">
              <span className="pulse-dot h-2 w-2 rounded-full bg-success" /> Free first look
            </span>
            <h2 className="font-display text-2xl font-semibold text-white">{c.hero.formTitle}</h2>
            <div className="mt-5"><LeadForm variant="compact" location="hero_form" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
