'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { CallLink, WhatsAppLink } from '@/components/ui/ContactLinks';
import { useTranslation } from '@/components/providers/LanguageProvider';

/** Mobile sticky bar: Call + WhatsApp. On desktop the floating WhatsApp button is shown instead (they never overlap). */
export default function StickyMobileBar() {
  const pathname = usePathname();
  const { language } = useTranslation();
  const hi = language === 'hi';
  if (pathname?.startsWith('/admin')) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full h-[60px] bg-primary-bg/95 backdrop-blur-xl border-t border-gold-primary/20 z-50 flex md:hidden shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <CallLink location="sticky_bar" className="flex-1 flex items-center justify-center gap-2 text-primary-bg font-bold text-sm border-r border-white/10 active:opacity-80 bg-gradient-gold">
        <Phone size={18} /> {hi ? 'कॉल करें' : 'Call Now'}
      </CallLink>
      <WhatsAppLink location="sticky_bar" className="flex-1 flex items-center justify-center gap-2 bg-[#128C4A] text-white font-bold text-sm active:opacity-80">
        <MessageCircle size={18} /> WhatsApp
      </WhatsAppLink>
    </div>
  );
}
