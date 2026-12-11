"use client";

import Link from "next/link";
import { WhatsAppLink } from "@/components/ui/ContactLinks";

export default function ServiceCardActions({ slug, message }: { slug: string; message: string }) {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <Link href={`/services/${slug}`} className="btn btn-line flex-1">View details</Link>
      <WhatsAppLink location={`services_list_${slug}`} message={message} className="btn btn-gold flex-1">Book on WhatsApp</WhatsAppLink>
    </div>
  );
}
