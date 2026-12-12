"use client";

import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { SITE } from "@/lib/site";

export default function AboutSnippet() {
  const points = ["Vedic astrology (Jyotish Shastra) practitioner", "Kundali, matching, career and gemstone consultation", "Clear, practical suggestions, never fear-based"];
  return (
    <section className="section bg-secondary-bg border-b border-border-accent">
      <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-lg border border-border-accent bg-surface md:max-w-none">
          <Image src="/images/manjul-about.webp" alt={`${SITE.astrologer}, Vedic astrologer in Subhash Nagar, Delhi`} width={700} height={700} sizes="(max-width: 768px) 90vw, 520px" className="h-auto w-full object-cover" />
        </div>
        <div>
          <p className="eyebrow">{"About"}</p>
          <h2 className="h2 mt-3">{"Manjul Malhotra"}</h2>
          <p className="lead mt-4">
            {"Grounded in classical Jyotish Shastra, with consultations that are clear, calm and honest. At Subhash Nagar, New Delhi, or online."}
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-cream/85"><Check size={18} className="mt-1 shrink-0 text-gold-primary" /> {p}</li>
            ))}
          </ul>
          <blockquote className="mt-8 border-l-2 border-gold-primary pl-5 font-display text-xl italic text-white/90">
            {"Jyotish is not about fatalism. It is the light that helps you see your path clearly."}
          </blockquote>
          <Link href="/about" className="btn btn-line mt-8">{"Read full profile"}</Link>
        </div>
      </div>
    </section>
  );
}
