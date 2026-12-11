'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { CallLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { useTranslation } from '@/components/providers/LanguageProvider';

/** Mobile sticky bar: Call + WhatsApp. Desktop uses the floating WhatsApp button instead. */
export default function StickyMobileBar() {
  const pathname = usePathname();
  const { language } = useTranslation();
  const hi = language === 'hi';
  if (pathname?.startsWith('/admin')) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-[60px] border-t border-border-accent bg-primary-bg md:hidden">
      <CallLink location="sticky_bar" className="flex flex-1 items-center justify-center gap-2 bg-gold-primary text-sm font-semibold text-primary-bg">
        <Phone size={18} /> {hi ? 'कॉल करें' : 'Call'}
      </CallLink>
      <WhatsAppLink location="sticky_bar" className="flex flex-1 items-center justify-center gap-2 bg-[#128C4A] text-sm font-semibold text-white">
        <MessageCircle size={18} /> WhatsApp
      </WhatsAppLink>
    </div>
  );
}
