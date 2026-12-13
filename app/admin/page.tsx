"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarClock, Users, Clock, CalendarDays, RefreshCw, AlertTriangle, CheckCircle2 } from "lucide-react";
import { api, fmtWhen, STATUS_STYLE } from "@/components/admin/api";

type Stats = {
  pending: number; today: number; thisWeek: number; newLeads: number;
  totals: { bookings: number; leads: number };
  upcoming: { id: string; name: string; service: string; date: string; time: string; status: string; mode: string }[];
  trend: { date: string; count: number }[];
  health: { storage: string; durable: boolean; email: boolean; adminPasswordSet: boolean; sessionSecretSet: boolean };
};

export default function AdminDashboard() {
  const [s, setS] = useState<Stats | null>(null);
  const [busy, setBusy] = useState(false);
  const load = async () => { setBusy(true); try { const d = await api<{ } & Stats>("/api/admin/stats"); if (d.ok) setS(d); } finally { setBusy(false); } };
  useEffect(() => { load(); }, []);

  const cards = s ? [
    { label: "Awaiting confirmation", value: s.pending, icon: Clock, href: "/admin/appointments?f=Pending" },
    { label: "Sessions today", value: s.today, icon: CalendarClock, href: "/admin/appointments?f=today" },
    { label: "Next 7 days", value: s.thisWeek, icon: CalendarDays, href: "/admin/appointments?f=upcoming" },
    { label: "New leads", value: s.newLeads, icon: Users, href: "/admin/leads" },
  ] : [];
  const max = Math.max(1, ...(s?.trend.map((t) => t.count) || [1]));

  const warnings = s ? [
    !s.health.durable && "Data is stored on temporary disk. Connect Upstash Redis (Vercel Marketplace) so bookings are not lost.",
    !s.health.email && "Email is not configured, so no booking emails are sent. Set RESEND_API_KEY or EMAIL_USER and EMAIL_PASS.",
    !s.health.adminPasswordSet && "Google sign-in is not fully set up (GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, SESSION_SECRET).",
    !s.health.sessionSecretSet && "SESSION_SECRET is not set. Add a long random value.",
  ].filter(Boolean) as string[] : [];

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Dashboard</h1>
          <p className="mt-1 text-sm text-cream/60">Bookings and leads from the website.</p>
        </div>
        <button onClick={load} className="btn btn-line !min-h-[40px] !px-4 text-sm"><RefreshCw size={15} className={busy ? "animate-spin" : ""} /> Refresh</button>
      </div>

      {warnings.length > 0 && (
        <div className="space-y-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800">
          {warnings.map((w) => <p key={w} className="flex gap-2"><AlertTriangle size={16} className="mt-0.5 shrink-0" /> {w}</p>)}
        </div>
      )}
      {s && warnings.length === 0 && <p className="flex items-center gap-2 text-sm text-emerald-700"><CheckCircle2 size={16} /> Storage, email and admin security are configured.</p>}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="card card-hover p-5">
            <c.icon size={20} className="text-gold-primary" />
            <p className="mt-3 text-3xl font-semibold text-white">{c.value}</p>
            <p className="text-xs text-cream/60">{c.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="card p-5 lg:col-span-3">
          <h2 className="font-display text-xl font-semibold text-white">Upcoming sessions</h2>
          {s && s.upcoming.length === 0 && <p className="mt-4 text-sm text-cream/60">No upcoming sessions.</p>}
          <ul className="mt-4 divide-y divide-border-accent">
            {s?.upcoming.map((b) => (
              <li key={b.id}>
                <Link href={`/admin/appointments?id=${b.id}`} className="flex items-center justify-between gap-3 py-3 hover:opacity-80">
                  <span className="min-w-0"><b className="block truncate text-white">{b.name}</b><span className="text-xs text-cream/60">{b.service} · {fmtWhen(b.date, b.time)}</span></span>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${STATUS_STYLE[b.status]}`}>{b.status}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-5 lg:col-span-2">
          <h2 className="font-display text-xl font-semibold text-white">Bookings, last 14 days</h2>
          <div className="mt-6 flex h-32 items-end gap-1.5" role="img" aria-label="Bookings per day for the last 14 days">
            {s?.trend.map((t) => (
              <div key={t.date} className="flex-1 rounded-t bg-gold-primary/80" style={{ height: `${Math.max(4, (t.count / max) * 100)}%` }} title={`${t.date}: ${t.count}`} />
            ))}
          </div>
          <p className="mt-3 text-xs text-cream/60">{s?.totals.bookings ?? 0} bookings and {s?.totals.leads ?? 0} leads in total.</p>
        </div>
      </div>
    </div>
  );
}
