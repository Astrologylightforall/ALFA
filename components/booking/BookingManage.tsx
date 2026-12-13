"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarCheck, CalendarPlus, Check, Copy, Loader2, RefreshCw } from "lucide-react";
import { SITE } from "@/lib/site";
import { WhatsAppLink } from "@/components/ui/ContactLinks";
import { trackEvent } from "@/lib/tracking";

export type BookingView = { id: string; name: string; service: string; modeLabel: string; mode: string; date: string; time: string; status: string; language?: string; forWhom?: string; startsAt: string };
type Days = Record<string, string[]>;

const STEPS = ["Requested", "Confirmed", "Completed"];
const fmtTime = (t: string) => { const [h, m] = t.split(":").map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
const fmtDay = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

function icsFile(v: BookingView) {
  const z = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const start = new Date(v.startsAt), end = new Date(start.getTime() + 30 * 60000);
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ALFA//Booking//EN", "BEGIN:VEVENT", `UID:${v.id}@alfa`, `DTSTAMP:${z(new Date().toISOString())}`,
    `DTSTART:${z(start.toISOString())}`, `DTEND:${z(end.toISOString())}`, `SUMMARY:Consultation with ${SITE.astrologer}`, `DESCRIPTION:${v.service} (${v.modeLabel}). Track ID ${v.id}`,
    "BEGIN:VALARM", "TRIGGER:-PT30M", "ACTION:DISPLAY", "DESCRIPTION:Consultation in 30 minutes", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
  a.download = `alfa-consultation-${v.id}.ics`;
  a.click();
  URL.revokeObjectURL(a.href);
}

export default function BookingManage({ view, token, onChange }: { view: BookingView; token: string; onChange: (v: BookingView) => void }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [picker, setPicker] = useState<Days | null>(null);
  const [pDate, setPDate] = useState("");
  const [pTime, setPTime] = useState("");

  const live = view.status === "Pending" || view.status === "Confirmed";
  const cancelled = view.status === "Cancelled";
  const step = view.status === "Completed" ? 2 : view.status === "Confirmed" ? 1 : 0;
  const when = new Date(`${view.date}T${view.time}:00+05:30`).toLocaleString("en-IN", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });

  const copy = async () => { try { await navigator.clipboard.writeText(view.id); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} };
  const post = async (body: Record<string, unknown>) => {
    setBusy(true); setMsg("");
    try {
      const r = await fetch("/api/booking/manage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: view.id, t: token, ...body }) });
      const d = await r.json();
      if (d.ok) { onChange(d.booking); return true; }
      setMsg(d.error || "Something went wrong. Please call us.");
    } catch { setMsg("Network problem. Please try again."); } finally { setBusy(false); }
    return false;
  };
  const cancel = async () => { if (confirm("Cancel this consultation?") && (await post({ action: "cancel" }))) trackEvent("cta_click", { location: "booking_cancelled" }); };
  const openPicker = () => fetch("/api/booking/slots?days=21").then((r) => r.json()).then((d) => { setPicker(d.days); setPDate(Object.keys(d.days).find((k) => d.days[k].length) || ""); });
  const reschedule = async () => { if (await post({ action: "reschedule", date: pDate, time: pTime })) { setPicker(null); setPTime(""); setMsg("Rescheduled. The team will re-confirm your new time."); } };
  const share = `https://wa.me/?text=${encodeURIComponent(`My ALFA consultation: ${when} IST. Track ID ${view.id}. Track at ${SITE.url}/track`)}`;

  return (
    <div className="card space-y-5 p-5 text-left md:p-6">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-gold-primary/60 bg-gold-primary/5 p-4">
        <div><p className="text-[11px] font-semibold uppercase tracking-widest text-muted-text">Your Track ID</p><p className="font-mono text-2xl font-bold tracking-wider text-white">{view.id}</p></div>
        <button type="button" onClick={copy} className="btn btn-line !min-h-[44px] !px-4 text-sm">{copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy</>}</button>
      </div>

      {!cancelled ? (
        <ol className="flex items-center" aria-label="Booking progress">
          {STEPS.map((s, i) => (
            <li key={s} className="flex flex-1 items-center last:flex-none">
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${i <= step ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent text-muted-text"}`}>{i < step ? <Check size={15} /> : i + 1}</span>
              <span className={`ml-2 text-xs ${i <= step ? "font-semibold text-white" : "text-muted-text"}`}>{s}</span>
              {i < STEPS.length - 1 && <span className={`mx-2 h-px flex-1 ${i < step ? "bg-gold-primary" : "bg-border-accent"}`} />}
            </li>
          ))}
        </ol>
      ) : <p className="rounded-lg bg-red-500/10 p-3 text-sm text-error">This booking is cancelled. You are welcome to book another time.</p>}

      <div className="space-y-1">
        <p className="flex items-center gap-2 font-semibold text-white"><CalendarCheck size={18} className="text-gold-primary" /> {when} IST</p>
        <p className="text-sm text-cream/80">{view.service} · {view.modeLabel}</p>
        {view.language && <p className="text-sm text-cream/80">{view.forWhom} · {view.language}</p>}
        <p className="text-sm text-cream/80">Status: <b>{view.status}</b></p>
        {view.status === "Pending" && <p className="text-xs text-muted-text">Manjul ji&apos;s team will confirm your slot shortly.</p>}
      </div>

      {live && (
        <div className="flex flex-wrap gap-2">
          {view.status === "Confirmed" && view.mode === "video" && <Link className="btn btn-gold !min-h-[44px]" href={`/consultation-room?room=${view.id}&t=${token}`}>Open video room</Link>}
          <button type="button" onClick={() => icsFile(view)} className="btn btn-line !min-h-[44px] text-sm"><CalendarPlus size={16} /> Add to calendar</button>
          <a href={share} target="_blank" rel="noopener noreferrer" className="btn btn-line !min-h-[44px] text-sm">Share on WhatsApp</a>
          <button type="button" onClick={openPicker} className="btn btn-line !min-h-[44px] text-sm"><RefreshCw size={16} /> Reschedule</button>
          <button type="button" onClick={cancel} disabled={busy} className="px-3 text-sm underline text-cream/70 hover:text-white">Cancel booking</button>
        </div>
      )}

      {picker && (
        <div className="space-y-3 rounded-xl border border-border-accent p-4">
          <p className="text-sm font-semibold text-white">Pick a new time (India time)</p>
          <div className="flex gap-2 overflow-x-auto pb-1">{Object.keys(picker).filter((d) => picker[d].length).slice(0, 14).map((d) => (
            <button key={d} type="button" onClick={() => { setPDate(d); setPTime(""); }} aria-pressed={pDate === d} className={`min-h-[44px] shrink-0 rounded-lg border px-3 text-sm ${pDate === d ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent"}`}>{fmtDay(d)}</button>))}</div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">{(picker[pDate] || []).map((t) => (
            <button key={t} type="button" onClick={() => setPTime(t)} aria-pressed={pTime === t} className={`min-h-[44px] rounded-lg border text-sm ${pTime === t ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent"}`}>{fmtTime(t)}</button>))}</div>
          <div className="flex gap-2"><button type="button" disabled={!pTime || busy} onClick={reschedule} className="btn btn-gold !min-h-[44px] disabled:opacity-50">{busy ? <Loader2 className="animate-spin" size={16} /> : "Confirm new time"}</button><button type="button" onClick={() => setPicker(null)} className="px-3 text-sm underline text-cream/70">Close</button></div>
        </div>
      )}
      {msg && <p role="status" className="text-sm text-cream/80">{msg}</p>}
      <p className="text-xs text-muted-text">Need help? <WhatsAppLink location="booking_manage" className="underline text-gold-primary">WhatsApp us</WhatsAppLink> with your Track ID.</p>
    </div>
  );
}
