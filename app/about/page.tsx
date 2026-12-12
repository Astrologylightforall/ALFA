import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { SITE } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import Disclaimer from "@/components/sections/Disclaimer";

export const metadata: Metadata = pageMeta({
  title: "About Manjul Malhotra | Vedic Astrologer in Delhi",
  description: "Meet Manjul Malhotra, a Vedic astrologer in Subhash Nagar, New Delhi. Classical Jyotish, clear and honest guidance, online across India in Hindi and English.",
  path: "/about",
});

const expertise = ["Janam Kundali analysis", "Ashtakoota Milan", "Mangal Dosha", "Nadi Dosha", "Vivah Muhurat", "Career and business astrology", "Gemstone consultation", "Vastu Shastra"];
const values = [
  ["Clarity", "The goal is not to mystify. It is to give you clear, practical guidance."],
  ["Empathy", "Consultations are private, non-judgmental and delivered with care."],
  ["Integrity", "No exaggeration and no fear. Honest readings, honest remedies."],
  ["Method", "Rooted in precise chart calculation and classical Vedic interpretation."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Manjul Malhotra">Vedic astrologer and Jyotish practitioner at Subhash Nagar, New Delhi.</PageHero>

      <section className="section bg-secondary-bg border-b border-border-accent">
        <div className="wrap grid items-start gap-10 md:grid-cols-5 md:gap-14">
          <div className="md:col-span-2 overflow-hidden rounded-lg border border-border-accent bg-surface">
            <Image src="/images/manjul-about.webp" alt="Manjul Malhotra, Vedic astrologer in Subhash Nagar, Delhi" width={700} height={700} priority sizes="(max-width: 768px) 90vw, 400px" className="h-auto w-full" />
          </div>
          <div className="space-y-5 md:col-span-3 lead">
            <p>With deep roots in classical Jyotish Shastra, my journey into Vedic astrology began with a commitment to understanding the patterns of human life. Astrology is not merely a tool for prediction, but a science of awareness that helps people navigate their decisions with insight.</p>
            <p>I specialise in interpreting full Janam Kundali charts, reading planetary Dashas (periods), and Ashtakoota Milan for couples preparing for marriage.</p>
            <blockquote className="border-l-2 border-gold-primary pl-5 font-display text-2xl italic text-white/90">
              &ldquo;Remedies should be practical, straightforward and rooted in personal growth rather than fear. Every chart is unique, and so are the solutions.&rdquo;
            </blockquote>
            {SITE.qualifications.length > 0 && (
              <ul className="list-disc pl-5 text-base">{SITE.qualifications.map((q) => <li key={q}>{q}</li>)}</ul>
            )}
          </div>
        </div>
      </section>

      <section className="section bg-primary-bg border-b border-border-accent">
        <div className="wrap">
          <h2 className="h2">Areas of practice</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {expertise.map((e) => <li key={e} className="rounded-md border border-border-accent px-4 py-2 text-sm text-cream/85">{e}</li>)}
          </ul>
        </div>
      </section>

      <section className="section bg-secondary-bg border-b border-border-accent">
        <div className="wrap">
          <h2 className="h2">How we work</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([t, d]) => (
              <div key={t} className="border-t border-gold-primary/50 pt-4">
                <h3 className="font-display text-2xl font-semibold text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-primary-bg">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="h2">Begin with a free initial analysis</h2>
            <Disclaimer className="mt-3 max-w-xl" />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CallLink location="about" className="btn btn-gold">Call</CallLink>
            <WhatsAppLink location="about" className="btn btn-wa">WhatsApp</WhatsAppLink>
            <Link href="/#free-analysis" className="btn btn-line">Request analysis</Link>
          </div>
        </div>
      </section>
    </>
  );
}
