"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Clock, Loader2, Phone, Video, MessageCircle, Building2 } from "lucide-react";
import { SITE } from "@/lib/site";
import { SERVICES_DATA } from "@/lib/data";
import { getAttribution, trackEvent } from "@/lib/tracking";

const SERVICES = [...SERVICES_DATA.map((s) => s.title), "Other / not sure yet"];
const LANGS = ["Hindi", "English", "Hindi & English"];
const WHOM = ["Myself", "Family member", "Both of us (matching)"];
const SAVE_KEY = "alfa_booking_details";

const MODE_INFO: Record<string, { label: string; hint: string; icon: typeof Video }> = {
  video: { label: "Video call", hint: "Secure link by email", icon: Video },
  phone: { label: "Phone call", hint: "We call you", icon: Phone },
  whatsapp: { label: "WhatsApp call", hint: "We call on WhatsApp", icon: MessageCircle },
  office: { label: "Office visit", hint: "Subhash Nagar, Delhi", icon: Building2 },
};

type Days = Record<string, string[]>;

const fmtDay = (d: string) => {
  const dt = new Date(`${d}T00:00:00Z`);
  return {
    wd: dt.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" }),
    dn: dt.getUTCDate(),
    mo: dt.toLocaleDateString("en-IN", { month: "short", timeZone: "UTC" }),
  };
};
const fmtTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

export default function BookingWizard({ defaultService = "" }: { defaultService?: string }) {
  const router = useRouter();
  const [days, setDays] = useState<Days | null>(null);
  const [modes, setModes] = useState<string[]>(["video", "phone", "whatsapp", "office"]);
  const [loadErr, setLoadErr] = useState(false);

  const [service, setService] = useState(SERVICES.includes(defaultService) ? defaultService : SERVICES[0]);
  const [mode, setMode] = useState("video");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [f, setF] = useState({ name: "", phone: "", email: "", dob: "", tob: "", pob: "", notes: "", website: "" });
  const [language, setLanguage] = useState("Hindi & English");
  const [forWhom, setForWhom] = useState("Myself");
  const [firstTime, setFirstTime] = useState(true);
  const [reminder, setReminder] = useState(true);
  const [remember, setRemember] = useState(true);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<{ field?: string; msg: string } | null>(null);
  const started = useRef(false);

  const load = () =>
    fetch("/api/booking/slots?days=21")
      .then((r) => r.json())
      .then((d) => {
        setDays(d.days);
        setModes(d.modes);
        if (!d.modes.includes("video")) setMode(d.modes[0]);
        setLoadErr(false);
      })
      .catch(() => setLoadErr(true));

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, []);

  // Returning visitors get their details filled in (stored only in this browser).
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (s) { setF((p) => ({ ...p, name: s.name || "", phone: s.phone || "", email: s.email || "", dob: s.dob || "", tob: s.tob || "", pob: s.pob || "" })); setFirstTime(false); }
    } catch {}
  }, []);

  const start = () => {
    if (!started.current) { started.current = true; trackEvent("booking_start", { location: "book_page" }); }
  };

  const dateList = useMemo(() => Object.keys(days || {}), [days]);
  const times = days && date ? days[date] || [] : [];
  const firstOpen = useMemo(() => dateList.find((d) => (days?.[d] || []).length > 0) || "", [dateList, days]);
  useEffect(() => { if (!date && firstOpen) setDate(firstOpen); }, [firstOpen, date]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { start(); setF((p) => ({ ...p, [k]: e.target.value })); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!time) return setErr({ field: "time", msg: "Please choose a time." });
    if (f.name.trim().length < 2) return setErr({ field: "name", msg: "Please enter your full name." });
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10))) return setErr({ field: "phone", msg: "Enter a valid 10-digit mobile number." });
    if (!consent) return setErr({ field: "consent", msg: "Please accept the privacy policy to continue." });
    setBusy(true);
    try {
      const r = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, language, forWhom, firstTime, reminder, service, mode, date, time, source: "book_page", page: window.location.pathname, attribution: getAttribution() }),
      });
      const d = await r.json();
      if (d.ok) {
        trackEvent("booking_submit", { service, mode });
        try { if (remember) localStorage.setItem(SAVE_KEY, JSON.stringify({ name: f.name, phone: f.phone, email: f.email, dob: f.dob, tob: f.tob, pob: f.pob })); else localStorage.removeItem(SAVE_KEY); } catch {}
        router.push(`/thank-you?type=booking&ref=${d.id}&t=${d.token}`);
        return;
      }
      setErr({ field: d.field, msg: d.error || "Something went wrong." });
      if (r.status === 409) { setTime(""); load(); }
    } catch {
      setErr({ msg: `Network problem. Please try again or call ${SITE.phone.display}.` });
    } finally {
      setBusy(false);
    }
  };

  const fieldErr = (k: string) => err?.field === k && <p className="mt-1 text-xs text-error">{err.msg}</p>;
  const label = "mb-1 block text-xs font-semibold text-cream/80";

  return (
    <form onSubmit={submit} className="space-y-10" noValidate>
      <ol className="grid grid-cols-3 gap-2 text-center text-xs" aria-label="Progress">
        {[["Topic", !!service], ["Time", !!time], ["Details", f.name.trim().length > 1 && f.phone.replace(/\D/g, "").length >= 10]].map(([l, done], i) => (
          <li key={String(l)} className={`rounded-full border px-2 py-2 font-semibold transition-colors ${done ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent text-muted-text"}`}>{i + 1}. {l as string}</li>
        ))}
      </ol>
      {/* 1. Service and mode */}
      <section>
        <h2 className="h2 !text-2xl md:!text-3xl"><span className="text-gold-primary">1.</span> What would you like guidance on?</h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <button key={s} type="button" onClick={() => { start(); setService(s); }} aria-pressed={service === s}
              className={`min-h-[44px] rounded-full border px-4 text-sm transition-colors ${service === s ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent bg-surface text-cream hover:border-gold-primary"}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {modes.map((m) => {
            const I = MODE_INFO[m].icon;
            return (
              <button key={m} type="button" onClick={() => { start(); setMode(m); }} aria-pressed={mode === m}
                className={`card flex min-h-[84px] flex-col items-start gap-1 p-4 text-left transition-colors ${mode === m ? "!border-gold-primary ring-2 ring-gold-primary/25" : ""}`}>
                <I size={18} className="text-gold-primary" />
                <span className="text-sm font-semibold text-white">{MODE_INFO[m].label}</span>
                <span className="text-xs text-muted-text">{MODE_INFO[m].hint}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Date and time */}
      <section>
        <h2 className="h2 !text-2xl md:!text-3xl"><span className="text-gold-primary">2.</span> Pick a date and time <span className="text-base font-normal text-muted-text">(India time)</span></h2>
        {loadErr && <p className="mt-4 text-sm text-error">Could not load available times. <button type="button" className="underline" onClick={load}>Try again</button> or call {SITE.phone.display}.</p>}
        {!days && !loadErr && <p className="mt-4 flex items-center gap-2 text-sm text-muted-text"><Loader2 className="animate-spin" size={16} /> Loading available times</p>}
        {days && (
          <>
            <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7" role="group" aria-label="Choose a date">
              {dateList.slice(0, 14).map((d) => {
                const n = (days[d] || []).length, x = fmtDay(d);
                return (
                  <button key={d} type="button" disabled={n === 0} onClick={() => { start(); setDate(d); setTime(""); }} aria-pressed={date === d}
                    className={`flex min-h-[64px] flex-col items-center justify-center rounded-xl border text-center transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${date === d ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent bg-surface hover:border-gold-primary"}`}>
                    <span className="text-[11px] uppercase tracking-wide opacity-80">{x.wd}</span>
                    <span className="text-lg font-semibold leading-tight">{x.dn}</span>
                    <span className="text-[11px] opacity-80">{x.mo}</span>
                  </button>
                );
              })}
            </div>
            {firstOpen === "" && <p className="mt-4 text-sm text-cream/80">No open times right now. Please call or WhatsApp us to book.</p>}
            {date && times.length > 0 && (
              <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6" role="group" aria-label="Choose a time">
                {times.map((t) => (
                  <button key={t} type="button" onClick={() => { start(); setTime(t); trackEvent("booking_slot_selected", { time: t }); }} aria-pressed={time === t}
                    className={`min-h-[44px] rounded-lg border text-sm transition-colors ${time === t ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent bg-surface hover:border-gold-primary"}`}>
                    {fmtTime(t)}
                  </button>
                ))}
              </div>
            )}
            {fieldErr("time")}
          </>
        )}
      </section>

      {/* Preferences */}
      <section>
        <h2 className="h2 !text-2xl md:!text-3xl"><span className="text-gold-primary">3.</span> Your preferences</h2>
        <div className="card mt-5 space-y-5 p-5 md:p-6">
          <div><p className={label}>Who is this consultation for?</p><div className="flex flex-wrap gap-2">{WHOM.map((w) => (
            <button key={w} type="button" aria-pressed={forWhom === w} onClick={() => setForWhom(w)} className={`min-h-[44px] rounded-full border px-4 text-sm transition-colors ${forWhom === w ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent bg-surface hover:border-gold-primary"}`}>{w}</button>))}</div></div>
          <div><p className={label}>Preferred language</p><div className="flex flex-wrap gap-2">{LANGS.map((w) => (
            <button key={w} type="button" aria-pressed={language === w} onClick={() => setLanguage(w)} className={`min-h-[44px] rounded-full border px-4 text-sm transition-colors ${language === w ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent bg-surface hover:border-gold-primary"}`}>{w}</button>))}</div></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex items-center gap-3 text-sm text-cream/90"><input type="checkbox" checked={!firstTime} onChange={(e) => setFirstTime(!e.target.checked)} className="h-4 w-4 accent-[#8E6A22]" /> I have consulted before</label>
            <label className="flex items-center gap-3 text-sm text-cream/90"><input type="checkbox" checked={reminder} onChange={(e) => setReminder(e.target.checked)} className="h-4 w-4 accent-[#8E6A22]" /> Email me a reminder on the day</label>
          </div>
        </div>
      </section>

      {/* 4. Details */}
      <section>
        <h2 className="h2 !text-2xl md:!text-3xl"><span className="text-gold-primary">4.</span> Your details</h2>
        <div className="card mt-5 grid gap-4 p-5 md:grid-cols-2 md:p-6">
          <div>
            <label className={label} htmlFor="b-name">Full name *</label>
            <input id="b-name" className="field" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={err?.field === "name"} />
            {fieldErr("name")}
          </div>
          <div>
            <label className={label} htmlFor="b-phone">Mobile number *</label>
            <input id="b-phone" className="field" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" value={f.phone} onChange={set("phone")} aria-invalid={err?.field === "phone"} />
            {fieldErr("phone")}
          </div>
          <div className="md:col-span-2">
            <label className={label} htmlFor="b-email">Email (for your confirmation and video link)</label>
            <input id="b-email" className="field" type="email" autoComplete="email" value={f.email} onChange={set("email")} />
            {fieldErr("email")}
          </div>
          <div className="grid gap-4 sm:grid-cols-3 md:col-span-2">
            <div><label className={label} htmlFor="b-dob">Date of birth</label><input id="b-dob" className="field" type="date" value={f.dob} onChange={set("dob")} /></div>
            <div><label className={label} htmlFor="b-tob">Time of birth</label><input id="b-tob" className="field" type="time" value={f.tob} onChange={set("tob")} /></div>
            <div><label className={label} htmlFor="b-pob">Place of birth</label><input id="b-pob" className="field" value={f.pob} onChange={set("pob")} /></div>
          </div>
          <div className="md:col-span-2">
            <label className={label} htmlFor="b-notes">Anything you want us to know (optional)</label>
            <textarea id="b-notes" rows={3} maxLength={600} className="field" value={f.notes} onChange={set("notes")} />
          </div>
          {/* honeypot */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
            <label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label>
          </div>
          <label className="flex items-center gap-3 text-xs text-cream/80 md:col-span-2"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 shrink-0 accent-[#8E6A22]" /> Remember my details on this device for next time</label>
          <label className="flex items-start gap-3 text-xs leading-relaxed text-cream/80 md:col-span-2">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#8E6A22]" />
            <span>I agree to be contacted about this booking and accept the <a href="/privacy" className="underline text-gold-primary">Privacy Policy</a>.</span>
          </label>
          {fieldErr("consent")}
        </div>
      </section>

      {/* Summary + submit */}
      <section className="card flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:p-6">
        <div className="space-y-1 text-sm">
          <p className="flex items-center gap-2 text-white"><CalendarDays size={16} className="text-gold-primary" /> {date && time ? `${fmtDay(date).wd} ${fmtDay(date).dn} ${fmtDay(date).mo}, ${fmtTime(time)} IST` : "Choose a date and time"}</p>
          <p className="flex items-center gap-2 text-cream/80"><Clock size={16} className="text-gold-primary" /> {service} · {MODE_INFO[mode]?.label}</p>
          <p className="text-xs text-muted-text">Free to request. Manjul ji&apos;s team confirms your slot.</p>
        </div>
        <button type="submit" disabled={busy} className="btn btn-gold w-full md:w-auto md:min-w-[220px]">
          {busy ? <><Loader2 className="animate-spin" size={18} /> Booking</> : "Request this consultation"}
        </button>
      </section>
      {err && !err.field && <p role="alert" className="text-sm text-error">{err.msg}</p>}
      {err?.field === "service" || err?.field === "mode" ? <p role="alert" className="text-sm text-error">{err.msg}</p> : null}
    </form>
  );
}
