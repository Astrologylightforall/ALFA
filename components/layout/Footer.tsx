'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslation } from '@/components/providers/LanguageProvider';
import { SERVICES_DATA } from '@/lib/data';
import { SITE } from '@/lib/site';
import { CallLink, WhatsAppLink, EmailLink } from '@/components/ui/ContactLinks';
import Disclaimer from '@/components/sections/Disclaimer';
import { isBareRoute } from '@/lib/route-flags';
import { Phone, MessageCircle, Mail, MapPin, Instagram, Youtube } from 'lucide-react';

import { usePathname } from 'next/navigation';

export default function Footer() {
  const { t } = useTranslation();
  const pathname = usePathname();

  if (isBareRoute(pathname)) return null;

  return (
    <footer className="bg-primary-bg border-t border-border-accent text-cream pt-16 md:pt-24 pb-20 md:pb-8 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Column 1: Logo & Socials */}
        <div className="space-y-4 flex flex-col items-center md:items-start text-center md:text-left">
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/images/logo.png"
              alt="ALFA Logo"
              width={40}
              height={40}
              className="w-10 h-10 object-contain rounded-full border border-gold-primary/30 bg-surface/50 p-0.5 group-hover:border-gold-primary transition-colors"
            />
            <div className="flex flex-col">
              <span
                className="font-display text-xl md:text-2xl font-bold bg-clip-text text-transparent tracking-tight bg-gradient-gold"
              >
                ALFA
              </span>
              <span className="text-[9px] text-cream/40 uppercase tracking-[0.2em]">
                Astrology Light For All
              </span>
            </div>
          </Link>
          <p className="text-sm text-muted-text">
            Ancient wisdom. Honest guidance.
          </p>
          <div className="flex items-center gap-4 text-gold-primary">
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:scale-110 transition"><Instagram size={20} /></a>
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:scale-110 transition"><Youtube size={20} /></a>
            <a href={SITE.googleMapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Google Maps" className="hover:scale-110 transition"><MapPin size={20} /></a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-display text-lg text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-text">
            <li><Link href="/" className="hover:text-gold-primary transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-gold-primary transition">About Manjul Ji</Link></li>
            <li><Link href="/services" className="hover:text-gold-primary transition">Services</Link></li>
            <li><Link href="/blog" className="hover:text-gold-primary transition">Blog</Link></li>
            <li><Link href="/testimonials" className="hover:text-gold-primary transition">Testimonials</Link></li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-display text-lg text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-muted-text">
            {SERVICES_DATA.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className="hover:text-gold-primary transition">{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="font-display text-lg text-white font-semibold mb-4">Contact Info</h4>
          <ul className="space-y-3 text-sm text-muted-text">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-gold-primary mt-0.5 shrink-0" />
              <span>{SITE.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-gold-primary shrink-0" />
              <CallLink location="footer" className="hover:text-gold-primary">{SITE.phone.display}</CallLink>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="text-gold-primary shrink-0" />
              <WhatsAppLink location="footer" className="hover:text-gold-primary">WhatsApp Us</WhatsAppLink>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-gold-primary shrink-0" />
              <EmailLink location="footer" className="hover:text-gold-primary">{SITE.email}</EmailLink>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="border-t border-border-accent mt-12 pt-6 text-center text-xs text-muted-text px-4 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto">
        <div className="space-y-2 md:max-w-xl text-center md:text-left">
          <Disclaimer />
          <p>&copy; {new Date().getFullYear()} ALFA. All rights reserved.</p>
        </div>
        <div className="flex gap-4 mt-2 md:mt-0">
          <Link href="/privacy" className="hover:text-gold-primary">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-gold-primary">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
