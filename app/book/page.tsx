import { Suspense } from "react";
import BookingWizard from "@/components/booking/BookingWizard";
import PageHero from "@/components/sections/PageHero";
import Disclaimer from "@/components/sections/Disclaimer";
import { Breadcrumbs } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";
import { CallLink, WhatsAppLink } from "@/components/ui/ContactLinks";

export default function BookPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Book a consultation", path: "/book" }]} />
      <PageHero eyebrow="Book online" title="Book your consultation">
        Choose a service, pick a time that suits you and share a few details. Video, phone, WhatsApp or an office visit in Subhash Nagar.
      </PageHero>
      <section className="section bg-secondary-bg">
        <div className="wrap max-w-4xl">
          <Suspense fallback={null}><BookingWizard /></Suspense>
          <div className="mt-10 border-t border-border-accent pt-6 text-sm text-cream/80">
            Prefer to talk first? <CallLink location="book_page" className="underline text-gold-primary">{SITE.phone.display}</CallLink> or <WhatsAppLink location="book_page" className="underline text-gold-primary">WhatsApp us</WhatsAppLink>.
          </div>
          <div className="mt-6"><Disclaimer /></div>
        </div>
      </section>
    </>
  );
}
