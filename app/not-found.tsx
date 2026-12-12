import Link from "next/link";
import type { Metadata } from "next";
import { Phone, MessageCircle } from "lucide-react";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import { SERVICES_DATA } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found (404) | ALFA Astrology" },
  description: "This page could not be found. Browse our astrology services, read the blog or contact Manjul Malhotra directly.",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

const POPULAR = [
  { href: "/free-analysis", label: "Free horoscope analysis" },
  ...SERVICES_DATA.slice(0, 4).map((s) => ({ href: s.href, label: s.title })),
  { href: "/blog", label: "Astrology blog" },
  { href: "/about", label: "About Manjul ji" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap max-w-2xl text-center">
        <p className="font-display text-7xl font-semibold leading-none text-gold-primary sm:text-8xl" aria-hidden="true">404</p>
        <h1 className="mt-5 font-display text-3xl font-semibold text-white sm:text-4xl">This page has moved or does not exist</h1>
        <p className="lead mx-auto mt-4">The link may be old or mistyped. Try one of these pages, or talk to us directly.</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className="btn btn-gold">Back to home</Link>
          <Link href="/services" className="btn btn-line">View services</Link>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
          {POPULAR.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="card block px-4 py-3 text-cream hover:text-gold-light">{l.label}</Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 border-t border-border-accent pt-8 sm:flex-row sm:justify-center">
          <CallLink location="404" className="btn btn-line"><Phone size={18} /> Call Manjul Ji</CallLink>
          <WhatsAppLink location="404" className="btn btn-wa"><MessageCircle size={18} /> WhatsApp</WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
