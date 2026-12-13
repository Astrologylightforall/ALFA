"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Phone, MessageCircle, Mail, Search, X, Plus, Trash2 } from "lucide-react";
import { api, fmtWhen, STATUS_STYLE } from "@/components/admin/api";

type B = {
  id: string; name: string; phone: string; email: string; service: string; mode: string; date: string; time: string; status: string;
  language?: string; forWhom?: string; firstTime?: boolean; reminder?: boolean; dob: string; tob: string; pob: string; notes: string; adminNotes: string; meetingLink: string; source: string; createdAt: string;
  attribution: Record<string, string>;
};
const FILTERS = ["upcoming", "today", "Pending", "Confirmed", "Completed", "Cancelled", "No-show", "all"];
const todayIst = () => new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
const label = "mb-1 block text-xs font-semibold text-cream/70";

function Page() {
  const q = useSearchParams();
  const [all, setAll] = useState<B[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(q.get("f") || "upcoming");
  const [search, setSearch] = useState("");
  const [sel, setSel] = useState<B | null>(null);
  const [adding, setAdding] = useState(false);

  const load = useCallback(async () => {
    const d = await api<{ bookings: B[] }>("/api/admin/bookings");
    if (d.ok) { setAll(d.bookings); const id = q.get("id"); if (id) setSel(d.bookings.find((b) => b.id === id) || null); }
    setLoading(false);
  }, [q]);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, [load]);

  const rows = useMemo(() => {
    const t = todayIst();
    const s = search.trim().toLowerCase();
    return all
      .filter((b) => {
        if (filter === "upcoming") return b.date >= t && (b.status === "Pending" || b.status === "Confirmed");
        if (filter === "today") return b.date === t && b.status !== "Cancelled";
        if (filter !== "all") return b.status === filter;
        return true;
      })
      .filter((b) => !s || `${b.name} ${b.phone} ${b.email} ${b.id}`.toLowerCase().includes(s))
      .sort((a, b) => (filter === "all" || filter === "Completed" || filter === "Cancelled" ? b.date.localeCompare(a.date) || b.time.localeCompare(a.time) : a.date.localeCompare(b.date) || a.time.localeCompare(b.time)));
  }, [all, filter, search]);

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="font-display text-3xl font-bold text-white">Consultations</h1><p className="mt-1 text-sm text-cream/60">Online bookings from the website.</p></div>
        <button onClick={() => setAdding(true)} className="btn btn-gold !min-h-[44px]"><Plus size={16} /> Add booking</button>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`min-h-[40px] rounded-full border px-4 text-xs capitalize ${filter === f ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent text-cream/80 hover:border-gold-primary"}`}>
            {f}{f === "Pending" && all.filter((b) => b.status === "Pending").length ? ` (${all.filter((b) => b.status === "Pending").length})` : ""}
          </button>
        ))}
      </div>
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/50" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, phone, reference" className="field !pl-9" />
      </div>

      {loading ? <p className="text-sm text-cream/60">Loading</p> : rows.length === 0 ? <p className="card p-6 text-sm text-cream/70">No bookings in this view.</p> : (
        <ul className="space-y-3">
          {rows.map((b) => (
            <li key={b.id}>
              <button onClick={() => setSel(b)} className="card card-hover flex w-full flex-col gap-2 p-4 text-left sm:flex-row sm:items-center sm:justify-between">
                <span className="min-w-0">
                  <b className="block truncate text-white">{b.name} <span className="font-normal text-cream/50">· {b.id}</span></b>
                  <span className="text-sm text-cream/70">{b.service} · {b.mode}</span>
                </span>
                <span className="flex items-center gap-3 text-sm text-cream/80"><span>{fmtWhen(b.date, b.time)}</span><span className={`rounded-full px-2.5 py-1 text-xs ${STATUS_STYLE[b.status]}`}>{b.status}</span></span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {sel && <Detail b={sel} onClose={() => setSel(null)} onChanged={(nb) => { setSel(nb); setAll((p) => p.map((x) => (x.id === nb.id ? nb : x))); }} onDeleted={() => { setAll((p) => p.filter((x) => x.id !== sel.id)); setSel(null); }} />}
      {adding && <AddBooking onClose={() => setAdding(false)} onAdded={() => { setAdding(false); load(); }} />}
    </div>
  );
}

function Detail({ b, onClose, onChanged, onDeleted }: { b: B; onClose: () => void; onChanged: (b: B) => void; onDeleted: () => void }) {
  const [notes, setNotes] = useState(b.adminNotes);
  const [link, setLink] = useState(b.meetingLink);
  const [date, setDate] = useState(b.date);
  const [time, setTime] = useState(b.time);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const patch = async (body: Record<string, unknown>, ok = "Saved") => {
    setBusy(true); setMsg("");
    const d = await api<{ booking: B }>(`/api/admin/bookings/${b.id}`, { method: "PATCH", body: JSON.stringify(body) });
    setBusy(false);
    if (d.ok) { onChanged(d.booking); setMsg(ok); } else setMsg(d.error || "Failed");
  };
  const remove = async () => {
    if (!confirm("Delete this booking permanently?")) return;
    const d = await api(`/api/admin/bookings/${b.id}`, { method: "DELETE" });
    if (d.ok) onDeleted();
  };
  const digits = b.phone.replace(/\D/g, "");
  const act = "min-h-[40px] rounded-full border border-border-accent px-4 text-xs hover:border-gold-primary disabled:opacity-50";

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={onClose}>
      <aside onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto border-l border-border-accent bg-primary-bg p-6">
        <div className="flex items-start justify-between">
          <div><h2 className="font-display text-2xl font-semibold text-white">{b.name}</h2><p className="text-xs text-cream/50">{b.id} · created {new Date(b.createdAt).toLocaleDateString("en-IN")}</p></div>
          <button onClick={onClose} aria-label="Close" className="p-2 text-cream/70"><X size={20} /></button>
        </div>
        <span className={`mt-3 inline-block rounded-full px-2.5 py-1 text-xs ${STATUS_STYLE[b.status]}`}>{b.status}</span>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <a href={`tel:${b.phone}`} className="btn btn-line !min-h-[44px] !px-2 text-xs"><Phone size={14} /> Call</a>
          <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer" className="btn btn-wa !min-h-[44px] !px-2 text-xs"><MessageCircle size={14} /> WhatsApp</a>
          {b.email ? <a href={`mailto:${b.email}`} className="btn btn-line !min-h-[44px] !px-2 text-xs"><Mail size={14} /> Email</a> : <span />}
        </div>

        <dl className="mt-6 space-y-2 text-sm">
          {([["When", fmtWhen(b.date, b.time) + " IST"], ["Service", b.service], ["Mode", b.mode], ["Phone", b.phone], ["Email", b.email || "-"], ["Birth", [b.dob, b.tob, b.pob].filter(Boolean).join(" · ") || "-"], ["For", `${b.forWhom || "-"} · ${b.language || "-"} · ${b.firstTime === false ? "returning client" : "first consultation"}${b.reminder ? " · wants reminder" : ""}`], ["Client notes", b.notes || "-"], ["Source", [b.source, b.attribution?.utm_source, b.attribution?.gclid ? "Google Ads" : ""].filter(Boolean).join(" · ") || "-"]] as [string, string][]).map(([k, v]) => (
            <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 text-cream/50">{k}</dt><dd className="min-w-0 break-words text-cream">{v}</dd></div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {b.status !== "Confirmed" && b.status !== "Completed" && <button disabled={busy} onClick={() => patch({ status: "Confirmed" }, "Confirmed. Client emailed if an address was given.")} className={`${act} !border-emerald-500/50 text-emerald-700`}>Confirm</button>}
          {b.status === "Confirmed" && <button disabled={busy} onClick={() => patch({ status: "Completed" })} className={act}>Mark completed</button>}
          {b.status === "Confirmed" && <button disabled={busy} onClick={() => patch({ status: "No-show" })} className={act}>No-show</button>}
          {b.status !== "Cancelled" && <button disabled={busy} onClick={() => confirm("Cancel this booking? The client is emailed.") && patch({ status: "Cancelled" })} className={`${act} !border-red-500/50 text-red-600`}>Cancel</button>}
          {b.status === "Cancelled" && <button disabled={busy} onClick={() => patch({ status: "Pending" })} className={act}>Reopen</button>}
        </div>

        <div className="mt-6 space-y-4 border-t border-border-accent pt-5">
          <div className="grid grid-cols-2 gap-3">
            <div><label className={label}>Date</label><input type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} /></div>
            <div><label className={label}>Time (IST)</label><input type="time" className="field" value={time} onChange={(e) => setTime(e.target.value)} /></div>
          </div>
          <button disabled={busy || (date === b.date && time === b.time)} onClick={() => patch({ date, time }, "Rescheduled")} className={act}>Reschedule</button>
          <div><label className={label}>Meeting link (Google Meet, Zoom). Empty uses the built-in room.</label><input className="field" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://meet.google.com/..." /></div>
          <div><label className={label}>Private notes</label><textarea className="field" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} /></div>
          <button disabled={busy} onClick={() => patch({ adminNotes: notes, meetingLink: link })} className="btn btn-gold !min-h-[44px] w-full">Save notes and link</button>
          {msg && <p role="status" className="text-sm text-cream/80">{msg}</p>}
        </div>
        <button onClick={remove} className="mt-6 flex items-center gap-2 text-xs text-red-600"><Trash2 size={14} /> Delete booking</button>
      </aside>
    </div>
  );
}

const SERVICE_FALLBACK = ["Kundali Reading", "Kundali Matching", "Career Astrology", "Marriage Astrology", "Gemstone Consultation", "Vastu Guidance", "2027 Horoscope", "Other / not sure yet"];

function AddBooking({ onClose, onAdded }: { onClose: () => void; onAdded: () => void }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", service: SERVICE_FALLBACK[0], mode: "phone", date: todayIst(), time: "11:00" });
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((p) => ({ ...p, [k]: e.target.value }));
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setErr("");
    const d = await api("/api/admin/bookings", { method: "POST", body: JSON.stringify(f) });
    if (d.ok) onAdded(); else setErr(d.error || "Failed");
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="card w-full max-w-md space-y-3 p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Add booking</h2>
        <input className="field" placeholder="Full name" value={f.name} onChange={set("name")} required />
        <input className="field" placeholder="Mobile (10 digits)" value={f.phone} onChange={set("phone")} required />
        <input className="field" type="email" placeholder="Email (optional)" value={f.email} onChange={set("email")} />
        <select className="field" value={f.service} onChange={set("service")}>{SERVICE_FALLBACK.map((s) => <option key={s}>{s}</option>)}</select>
        <select className="field" value={f.mode} onChange={set("mode")}><option value="video">Video call</option><option value="phone">Phone call</option><option value="whatsapp">WhatsApp call</option><option value="office">Office visit</option></select>
        <div className="grid grid-cols-2 gap-3"><input className="field" type="date" value={f.date} onChange={set("date")} /><input className="field" type="time" value={f.time} onChange={set("time")} /></div>
        {err && <p className="text-sm text-error">{err}</p>}
        <div className="flex gap-3"><button type="button" onClick={onClose} className="btn btn-line flex-1">Cancel</button><button className="btn btn-gold flex-1">Add</button></div>
      </form>
    </div>
  );
}

export default function AppointmentsPage() { return <Suspense fallback={null}><Page /></Suspense>; }
