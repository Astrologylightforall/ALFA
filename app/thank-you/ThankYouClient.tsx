"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { WhatsAppLink } from "@/components/ui/ContactLinks";
import BookingManage, { type BookingView } from "@/components/booking/BookingManage";
import { fireAdsConversion, trackEvent } from "@/lib/tracking";

export default function ThankYouClient() {
  const [view, setView] = useState<BookingView | null>(null);
  const [token, setToken] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const isBooking = q.get("type") === "booking";
    const id = q.get("ref") || "", t = q.get("t") || "";

    // Conversion fires once per booking/lead per browser session, so a refresh does not double count.
    const key = `alfa_conv_${isBooking ? id : "lead"}`;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      fireAdsConversion("lead");
      trackEvent("generate_lead", { lead_source: isBooking ? "booking" : "form", transaction_id: isBooking ? id : undefined });
    }

    if (isBooking && id && t) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToken(t);
      fetch(`/api/booking/manage?id=${encodeURIComponent(id)}&t=${encodeURIComponent(t)}`).then((r) => r.json()).then((d) => d.ok && setView(d.booking)).catch(() => {});
    }
  }, []);

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-24">
      <div className="w-full max-w-xl space-y-6 text-center">
        <h1 className="font-display text-4xl font-semibold text-white md:text-5xl">{view ? (view.status === "Cancelled" ? "Booking cancelled" : "Request received") : "Thank you!"}</h1>
        {view ? (
          <>
            <p className="text-sm text-cream/80">Save your Track ID. You can check your status, reschedule or cancel with it any time at <Link href="/track" className="underline text-gold-primary">/track</Link>.</p>
            <BookingManage view={view} token={token} onChange={setView} />
          </>
        ) : (
          <p className="text-base leading-relaxed text-cream/80">We have received your request and will contact you shortly. For a faster reply, message us on WhatsApp.</p>
        )}
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppLink location="thank_you" className="btn btn-wa">WhatsApp</WhatsAppLink>
          <Link href="/" className="btn btn-line">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
