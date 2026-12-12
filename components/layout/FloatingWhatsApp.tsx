'use client';

import { MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { WhatsAppLink } from '@/components/ui/ContactLinks';

/** Desktop-only floating chat button (mobile uses the sticky bar). */
export default function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return (
    <WhatsAppLink
      location="floating_button"
      aria-label="Chat with Manjul Ji on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#128C4A] text-[#fff] shadow-lg hover:bg-[#0f7a40] md:flex"
    >
      <MessageCircle size={24} />
    </WhatsAppLink>
  );
}
