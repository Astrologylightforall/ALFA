"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { copy } from "@/lib/copy";
import { trackEvent, getAttribution } from "@/lib/tracking";

const SERVICE_VALUES = ["Kundali reading", "Kundali matching", "Career", "Marriage", "Gemstone consultation", "Other"];
const PHONE_RE = /^[6-9]\d{9}$/;

export function normalizePhone(raw: string) {
  const d = raw.replace(/[\s\-().]/g, "").replace(/^\+?91/, "").replace(/^0/, "");
  return d;
}

interface Props {
  variant?: "compact" | "full";
  defaultService?: string;
  location: string;
  className?: string;
}

export default function LeadForm({ variant = "full", defaultService = "Kundali reading", location, className = "" }: Props) {
  const { language } = useTranslation();
  const c = copy[language].form;
  const router = useRouter();
  const full = variant === "full";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [errs, setErrs] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    const next: Record<string, string> = {};
    if (v("name").length < 2) next.name = c.errName;
    const phone = normalizePhone(v("phone"));
    if (!PHONE_RE.test(phone)) next.phone = c.errPhone;
    if (!f.get("consent")) next.consent = c.errConsent;
    setErrs(next);
    setError("");
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v("name"),
          phone,
          service: v("service"),
          mode: v("mode") || undefined,
          dob: v("dob") || undefined,
          tob: v("tob") || undefined,
          pob: v("pob") || undefined,
          website: v("website"), // honeypot
          source: location,
          page: window.location.pathname,
          language,
          attribution: getAttribution(),
        }),
      });
      if (!res.ok) {
        setError(res.status === 429 ? c.errRate : c.errServer);
        setBusy(false);
        return;
      }
      trackEvent("lead_form_submit", { location, service: v("service") });
      router.push("/thank-you");
    } catch {
      setError(c.errServer);
      setBusy(false);
    }
  }

  const input =
    "w-full min-h-[44px] bg-primary-bg/70 border border-border-accent rounded-lg px-3 py-2.5 text-cream text-sm placeholder:text-cream/40 focus:border-gold-primary focus:outline-none focus:ring-2 focus:ring-gold-primary/40";
  const label = "block text-xs font-semibold text-cream/80 mb-1";
  const id = (n: string) => `${location}-${n}`;

  return (
    <form onSubmit={onSubmit} noValidate className={`space-y-3 ${className}`} aria-label="Lead form">
      {/* honeypot */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor={id("name")} className={label}>{c.name} *</label>
        <input id={id("name")} name="name" autoComplete="name" required className={input} aria-invalid={!!errs.name} />
        {errs.name && <p className="text-red-300 text-xs mt-1">{errs.name}</p>}
      </div>
      <div>
        <label htmlFor={id("phone")} className={label}>{c.phone} *</label>
        <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="98765 43210" className={input} aria-invalid={!!errs.phone} />
        {errs.phone && <p className="text-red-300 text-xs mt-1">{errs.phone}</p>}
      </div>
      <div>
        <label htmlFor={id("service")} className={label}>{c.service}</label>
        <select id={id("service")} name="service" defaultValue={defaultService} className={input}>
          {SERVICE_VALUES.map((s, i) => (
            <option key={s} value={s}>{c.services[i]}</option>
          ))}
        </select>
      </div>

      {full && (
        <>
          <fieldset>
            <legend className={label}>{c.mode}</legend>
            <div className="flex gap-4 text-sm text-cream">
              <label className="flex items-center gap-2 min-h-[44px]"><input type="radio" name="mode" value="Online" defaultChecked /> {c.online}</label>
              <label className="flex items-center gap-2 min-h-[44px]"><input type="radio" name="mode" value="Office visit" /> {c.office}</label>
            </div>
          </fieldset>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div><label htmlFor={id("dob")} className={label}>{c.dob}</label><input id={id("dob")} name="dob" type="date" className={input} /></div>
            <div><label htmlFor={id("tob")} className={label}>{c.tob}</label><input id={id("tob")} name="tob" type="time" className={input} /></div>
            <div><label htmlFor={id("pob")} className={label}>{c.pob}</label><input id={id("pob")} name="pob" autoComplete="off" className={input} /></div>
          </div>
        </>
      )}

      <div>
        <label className="flex items-start gap-2 text-xs text-cream/80 min-h-[44px]">
          <input type="checkbox" name="consent" className="mt-1 h-4 w-4 shrink-0 accent-[#C9A84C]" aria-invalid={!!errs.consent} />
          <span>
            {c.consent}{" "}
            <Link href="/privacy" className="underline text-gold-primary" target="_blank">{c.privacy}</Link>.
          </span>
        </label>
        {errs.consent && <p className="text-red-300 text-xs">{errs.consent}</p>}
      </div>

      {error && <p role="alert" className="text-red-300 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="w-full min-h-[48px] bg-gradient-gold text-primary-bg font-bold rounded-full px-6 py-3 text-[15px] hover:brightness-110 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {busy ? c.submitting : c.submit}
      </button>
    </form>
  );
}
