"use client";

import { useEffect, useState } from "react";
import { api } from "@/components/admin/api";
import DatabaseCard from "@/components/admin/DatabaseCard";

type S = { slotMinutes: number; opens: string; closes: string; closedWeekdays: number[]; leadHours: number; advanceDays: number; blockedDates: string[]; modes: string[]; autoConfirm: boolean; meetingLink: string; notifyEmail: string };
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MODES: [string, string][] = [["video", "Video call"], ["phone", "Phone call"], ["whatsapp", "WhatsApp call"], ["office", "Office visit"]];
const label = "mb-1 block text-xs font-semibold text-cream/70";

export default function SettingsPage() {
  const [s, setS] = useState<S | null>(null);
  const [blocked, setBlocked] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => { api<{ settings: S }>("/api/admin/settings").then((d) => { if (d.ok) { setS(d.settings); setBlocked(d.settings.blockedDates.join("\n")); } }); }, []);
  if (!s) return <p className="text-sm text-cream/60">Loading</p>;
  const up = <K extends keyof S>(k: K, v: S[K]) => setS((p) => (p ? { ...p, [k]: v } : p));
  const toggle = (arr: (string | number)[], v: string | number) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg("");
    const body = { ...s, blockedDates: blocked.split(/[\s,]+/).filter(Boolean) };
    const d = await api<{ settings: S }>("/api/admin/settings", { method: "PUT", body: JSON.stringify(body) });
    setMsg(d.ok ? "Saved. New settings apply to the booking page immediately." : d.error || "Failed");
  };

  return (
    <form onSubmit={save} className="max-w-2xl space-y-8 pb-20">
      <div><h1 className="font-display text-3xl font-bold text-white">Booking settings</h1><p className="mt-1 text-sm text-cream/60">Controls which times clients can book. Times are India time.</p></div>

      <section className="card space-y-4 p-5">
        <h2 className="font-display text-xl font-semibold text-white">Working hours</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div><label className={label}>Opens</label><input type="time" className="field" value={s.opens} onChange={(e) => up("opens", e.target.value)} /></div>
          <div><label className={label}>Closes</label><input type="time" className="field" value={s.closes} onChange={(e) => up("closes", e.target.value)} /></div>
          <div><label className={label}>Session length</label><select className="field" value={s.slotMinutes} onChange={(e) => up("slotMinutes", Number(e.target.value))}>{[15, 20, 30, 45, 60, 90].map((m) => <option key={m} value={m}>{m} min</option>)}</select></div>
          <div><label className={label}>Notice needed</label><select className="field" value={s.leadHours} onChange={(e) => up("leadHours", Number(e.target.value))}>{[0, 1, 2, 4, 12, 24, 48].map((h) => <option key={h} value={h}>{h} hours</option>)}</select></div>
        </div>
        <div><label className={label}>Closed on</label>
          <div className="flex flex-wrap gap-2">{DAYS.map((d, i) => <button key={d} type="button" aria-pressed={s.closedWeekdays.includes(i)} onClick={() => up("closedWeekdays", toggle(s.closedWeekdays, i) as number[])} className={`min-h-[40px] rounded-full border px-4 text-xs ${s.closedWeekdays.includes(i) ? "border-red-400 bg-red-500/20 text-red-200" : "border-border-accent text-cream/80"}`}>{d}</button>)}</div></div>
        <div><label className={label}>Bookable up to (days ahead)</label><input type="number" min={1} max={90} className="field !w-28" value={s.advanceDays} onChange={(e) => up("advanceDays", Number(e.target.value))} /></div>
        <div><label className={label}>Days off (one date per line, YYYY-MM-DD)</label><textarea rows={3} className="field" value={blocked} onChange={(e) => setBlocked(e.target.value)} placeholder="2026-12-25" /></div>
      </section>

      <section className="card space-y-4 p-5">
        <h2 className="font-display text-xl font-semibold text-white">Consultation options</h2>
        <div className="flex flex-wrap gap-2">{MODES.map(([k, l]) => <button key={k} type="button" aria-pressed={s.modes.includes(k)} onClick={() => up("modes", toggle(s.modes, k) as string[])} className={`min-h-[40px] rounded-full border px-4 text-xs ${s.modes.includes(k) ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent text-cream/80"}`}>{l}</button>)}</div>
        <label className="flex items-start gap-3 text-sm text-cream/90"><input type="checkbox" className="mt-1 h-4 w-4 accent-[#C4A265]" checked={s.autoConfirm} onChange={(e) => up("autoConfirm", e.target.checked)} /> Confirm bookings automatically (otherwise each one waits for you to confirm)</label>
        <div><label className={label}>Default video link (optional). Empty uses the built-in private room.</label><input className="field" value={s.meetingLink} onChange={(e) => up("meetingLink", e.target.value)} placeholder="https://meet.google.com/..." /></div>
        <div><label className={label}>Send booking alerts to (optional, default is the site email)</label><input type="email" className="field" value={s.notifyEmail} onChange={(e) => up("notifyEmail", e.target.value)} /></div>
      </section>

      <DatabaseCard />

      <div className="flex items-center gap-4"><button className="btn btn-gold">Save settings</button>{msg && <p role="status" className="text-sm text-cream/80">{msg}</p>}</div>
      <p className="text-xs text-cream/50">Admin sign-in is Google only. The allowed account is set in the hosting environment (ADMIN_EMAIL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, SESSION_SECRET).</p>
    </form>
  );
}
