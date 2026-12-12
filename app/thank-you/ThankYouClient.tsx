"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { WhatsAppLink } from "@/components/ui/ContactLinks";
import { fireAdsConversion, trackEvent } from "@/lib/tracking";

type View = { id: string; name: string; service: string; modeLabel: string; date: string; time: string; status: string; mode: string };

export default function ThankYouClient() {
  const [view, setView] = useState<View | null>(null);
  const [ref, setRef] = useState<{ id: string; t: string } | null>(null);
  const [state, setState] = useState<"idle" | "cancelling" | "cancelled" | "error">("idle");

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
      setRef({ id, t });
      fetch(`/api/booking/manage?id=${encodeURIComponent(id)}&t=${encodeURIComponent(t)}`).then((r) => r.json()).then((d) => d.ok && setView(d.booking)).catch(() => {});
    }
  }, []);

  const cancel = async () => {
    if (!ref || !confirm("Cancel this consultation?")) return;
    setState("cancelling");
    const r = await fetch("/api/booking/manage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: ref.id, t: ref.t, action: "cancel" }) });
    const d = await r.json();
    if (d.ok) { setView(d.booking); setState("cancelled"); trackEvent("cta_click", { location: "booking_cancelled" }); } else setState("error");
  };

  const when = view ? new Date(`${view.date}T${view.time}:00+05:30`).toLocaleString("en-IN", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }) : "";

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-24">
      <div className="max-w-xl space-y-6 text-center">
        <h1 className="font-display text-4xl font-semibold text-white md:text-5xl">{view ? (view.status === "Cancelled" ? "Booking cancelled" : "Request received") : "Thank you!"}</h1>
        {view ? (
          <div className="card space-y-2 p-6 text-left">
            <p className="flex items-center gap-2 font-semibold text-white"><CalendarCheck size={18} className="text-gold-primary" /> {when} IST</p>
            <p className="text-sm text-cream/80">{view.service} · {view.modeLabel}</p>
            <p className="text-sm text-cream/80">Reference <b>{view.id}</b> · Status <b>{view.status}</b></p>
            {view.status === "Pending" && <p className="text-xs text-muted-text">Manjul ji&apos;s team will confirm your slot shortly. If you gave an email, the confirmation will arrive there.</p>}
            {view.status === "Confirmed" && view.mode === "video" && ref && <Link className="btn btn-gold mt-2 w-full" href={`/consultation-room?room=${ref.id}&t=${ref.t}`}>Open video room</Link>}
            {(view.status === "Pending" || view.status === "Confirmed") && state !== "cancelled" && (
              <button onClick={cancel} disabled={state === "cancelling"} className="text-sm underline text-cream/70 hover:text-white">{state === "cancelling" ? "Cancelling" : "Cancel this booking"}</button>
            )}
            {state === "error" && <p className="text-sm text-error">Could not cancel. Please call us.</p>}
          </div>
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
