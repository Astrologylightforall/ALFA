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
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition duration-300 hidden md:flex items-center justify-center border-2 border-gold-primary group"
    >
      <MessageCircle size={24} />
      <span className="absolute right-14 bg-white text-gray-800 text-xs font-semibold px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition duration-300 whitespace-nowrap">
        Chat with Manjul Ji
      </span>
    </WhatsAppLink>
  );
}
