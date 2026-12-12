import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import LeadForm from "@/components/forms/LeadForm";
import LocationCard from "@/components/sections/LocationCard";
import Disclaimer from "@/components/sections/Disclaimer";
import { CallLink, WhatsAppLink, EmailLink } from "@/components/ui/ContactLinks";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Astrologer Manjul Malhotra | Subhash Nagar, Delhi",
  description: "Call, WhatsApp or send a request to astrologer Manjul Malhotra. Office at Subhash Nagar, New Delhi, open daily 10 AM to 9 PM. Online consultations across India.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to Manjul ji">Call, message on WhatsApp, or send a request and we will get back to you.</PageHero>
      <section className="section bg-secondary-bg border-b border-border-accent">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div className="space-y-7">
            <ul className="space-y-6 text-cream/85">
              <li className="flex gap-4"><MapPin className="mt-1 shrink-0 text-gold-primary" size={20} /><span><b className="block font-display text-xl text-white">Address</b>{SITE.address.full}</span></li>
              <li className="flex gap-4"><Phone className="mt-1 shrink-0 text-gold-primary" size={20} /><span><b className="block font-display text-xl text-white">Phone</b><CallLink location="contact" className="underline underline-offset-4">{SITE.phone.display}</CallLink></span></li>
              <li className="flex gap-4"><Mail className="mt-1 shrink-0 text-gold-primary" size={20} /><span><b className="block font-display text-xl text-white">Email</b><EmailLink location="contact" className="underline underline-offset-4">{SITE.email}</EmailLink></span></li>
              <li className="flex gap-4"><Clock className="mt-1 shrink-0 text-gold-primary" size={20} /><span><b className="block font-display text-xl text-white">Hours</b>{SITE.hours.text}</span></li>
            </ul>
            <WhatsAppLink location="contact" className="btn btn-wa">Message on WhatsApp</WhatsAppLink>
            <Disclaimer />
          </div>
          <div className="card p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold text-white">Send a request</h2>
            <div className="mt-5"><LeadForm variant="full" location="contact_page" defaultService="Other" /></div>
          </div>
        </div>
      </section>
      <LocationCard location="contact_map" />
    </>
  );
}
