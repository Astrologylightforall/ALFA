"use client";

import { useState } from "react";
import { Star, Loader2, CheckCircle2 } from "lucide-react";
import { SERVICES_DATA } from "@/lib/data";
import { trackEvent } from "@/lib/tracking";

const SERVICES = [...SERVICES_DATA.map((s) => s.title), "Other / not sure yet"];
const label = "mb-1 block text-xs font-semibold text-cream/80";

export default function ReviewForm() {
  const [f, setF] = useState({ name: "", city: "", service: SERVICES[0], contact: "", text: "", website: "" });
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<{ field?: string; msg: string } | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(null); setBusy(true);
    try {
      const r = await fetch("/api/review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, rating, consent }) });
      const d = await r.json();
      if (d.ok) { setDone(true); trackEvent("cta_click", { location: "review_submitted" }); } else setErr({ field: d.field, msg: d.error || "Something went wrong." });
    } catch { setErr({ msg: "Network problem. Please try again." }); } finally { setBusy(false); }
  };

  if (done) {
    return (
      <div className="card flex flex-col items-center gap-3 p-8 text-center" role="status">
        <CheckCircle2 className="text-success" size={36} />
        <h3 className="font-display text-2xl font-semibold text-white">Thank you for your review</h3>
        <p className="text-sm text-cream/80">It will appear on this page once it has been checked.</p>
      </div>
    );
  }

  const fe = (k: string) => err?.field === k && <p className="mt-1 text-xs text-error">{err.msg}</p>;
  return (
    <form onSubmit={submit} className="card space-y-4 p-6 md:p-8" noValidate>
      <div>
        <span className={label} id="rate-l">Your rating *</span>
        <div className="flex gap-1" role="radiogroup" aria-labelledby="rate-l">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
              onClick={() => setRating(n)} onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)}
              className="flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-110">
              <Star size={28} className={(hover || rating) >= n ? "fill-gold-primary text-gold-primary" : "text-border-accent"} />
            </button>
          ))}
        </div>
        {fe("rating")}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={label} htmlFor="rv-name">Your name *</label><input id="rv-name" className="field" autoComplete="name" value={f.name} onChange={set("name")} />{fe("name")}</div>
        <div><label className={label} htmlFor="rv-city">City (optional)</label><input id="rv-city" className="field" value={f.city} onChange={set("city")} /></div>
      </div>
      <div><label className={label} htmlFor="rv-service">What was your consultation about?</label>
        <select id="rv-service" className="field" value={f.service} onChange={set("service")}>{SERVICES.map((s) => <option key={s}>{s}</option>)}</select></div>
      <div><label className={label} htmlFor="rv-text">Your review *</label>
        <textarea id="rv-text" rows={5} maxLength={700} className="field" value={f.text} onChange={set("text")} placeholder="What was your experience like? Was the guidance clear and honest?" />
        <p className="mt-1 text-right text-[11px] text-muted-text">{f.text.length}/700</p>{fe("text")}</div>
      <div><label className={label} htmlFor="rv-contact">Phone or email (optional, private, never published)</label><input id="rv-contact" className="field" value={f.contact} onChange={set("contact")} /></div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}><label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label></div>
      <label className="flex items-start gap-3 text-xs leading-relaxed text-cream/80">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#8E6A22]" />
        <span>I give permission to publish this review with my name and city on the ALFA website.</span>
      </label>
      {fe("consent")}
      {err && !err.field && <p role="alert" className="text-sm text-error">{err.msg}</p>}
      <button disabled={busy} className="btn btn-gold w-full sm:w-auto">{busy ? <><Loader2 className="animate-spin" size={18} /> Sending</> : "Submit review"}</button>
    </form>
  );
}
