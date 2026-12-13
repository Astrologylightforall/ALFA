'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Instagram, Youtube } from 'lucide-react';
import { SERVICES_DATA } from '@/lib/data';
import { SITE } from '@/lib/site';
import { CallLink, WhatsAppLink, EmailLink } from '@/components/ui/ContactLinks';
import Disclaimer from '@/components/sections/Disclaimer';
import { isBareRoute } from '@/lib/route-flags';

export default function Footer() {
  const pathname = usePathname();
  if (isBareRoute(pathname)) return null;
  const h = 'text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-primary mb-4';
  const a = 'inline-block py-2 text-sm text-cream/70 hover:text-white transition-colors [overflow-wrap:anywhere]';

  return (
    <footer className="border-t border-border-accent bg-secondary-bg pt-16 pb-24 md:pb-10">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-3" aria-label="ALFA home">
            <Image src="/images/logo.webp" alt="ALFA logo" width={40} height={40} className="h-10 w-10 rounded-full" />
            <span className="font-display text-xl font-semibold text-white">ALFA</span>
          </Link>
          <p className="text-sm text-cream/70">Ancient wisdom. Honest guidance.</p>
          <div className="flex gap-3">
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-md border border-border-accent text-cream/70 hover:text-gold-primary"><Instagram size={18} /></a>
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-11 w-11 items-center justify-center rounded-md border border-border-accent text-cream/70 hover:text-gold-primary"><Youtube size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className={h}>Services</h4>
          <ul className="space-y-1">
            {SERVICES_DATA.map((s) => <li key={s.slug}><Link href={s.href} className={a}>{s.title}</Link></li>)}
          </ul>
        </div>

        <div>
          <h4 className={h}>Company</h4>
          <ul className="space-y-2.5">
            <li><Link href="/about" className={a}>About Manjul Ji</Link></li>
            <li><Link href="/track" className={a}>Track your booking</Link></li>
            <li><Link href="/testimonials" className={a}>Reviews</Link></li>
            <li><Link href="/blog" className={a}>Blog</Link></li>
            <li><Link href="/contact" className={a}>Contact</Link></li>
            <li><Link href="/privacy" className={a}>Privacy Policy</Link></li>
            <li><Link href="/terms" className={a}>Terms</Link></li>
            <li><Link href="/site-map" className={a}>Sitemap</Link></li>
          </ul>
        </div>

        <div>
          <h4 className={h}>Contact</h4>
          <address className="not-italic space-y-2.5 text-sm text-cream/70">
            <p>{SITE.address.full}</p>
            <p>{SITE.hours.text}</p>
            <p><CallLink location="footer" className={a}>{SITE.phone.display}</CallLink></p>
            <p><WhatsAppLink location="footer" className={a}>WhatsApp</WhatsAppLink></p>
            <p><EmailLink location="footer" className={a}>{SITE.email}</EmailLink></p>
          </address>
        </div>
      </div>

      <div className="wrap mt-12 border-t border-border-accent pt-6 space-y-2">
        <Disclaimer />
        <p className="text-xs text-cream/50">&copy; {new Date().getFullYear()} ALFA. All rights reserved.</p>
      </div>
    </footer>
  );
}
