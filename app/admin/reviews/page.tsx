"use client";

import { useEffect, useState } from "react";
import { Star, Trash2, Plus } from "lucide-react";
import { api } from "@/components/admin/api";

type R = { id: string; name: string; city: string; service: string; rating: number; text: string; contact: string; status: string; source: string; createdAt: string };
const FILTERS = ["Pending", "Published", "Hidden", "All"];
const BADGE: Record<string, string> = { Pending: "bg-amber-500/15 text-amber-800", Published: "bg-emerald-500/15 text-emerald-700", Hidden: "bg-zinc-500/20 text-zinc-600" };

export default function ReviewsAdmin() {
  const [rows, setRows] = useState<R[]>([]);
  const [filter, setFilter] = useState("Pending");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const load = () => api<{ reviews: R[] }>("/api/admin/reviews").then((d) => { if (d.ok) setRows(d.reviews); setLoading(false); });
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, []);

  const patch = async (id: string, body: Record<string, unknown>) => {
    const d = await api<{ review: R }>(`/api/admin/reviews/${id}`, { method: "PATCH", body: JSON.stringify(body) });
    if (d.ok) setRows((p) => p.map((r) => (r.id === id ? d.review : r)));
  };
  const remove = async (id: string) => { if (confirm("Delete this review permanently?") && (await api(`/api/admin/reviews/${id}`, { method: "DELETE" })).ok) setRows((p) => p.filter((r) => r.id !== id)); };
  const shown = rows.filter((r) => filter === "All" || r.status === filter);

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="font-display text-3xl font-bold text-white">Reviews</h1><p className="mt-1 text-sm text-cream/60">Only published reviews appear on the website.</p></div>
        <button onClick={() => setAdding(true)} className="btn btn-gold !min-h-[44px]"><Plus size={16} /> Add review</button>
      </div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`min-h-[40px] rounded-full border px-4 text-xs ${filter === s ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent text-cream/80 hover:border-gold-primary"}`}>
            {s} ({s === "All" ? rows.length : rows.filter((r) => r.status === s).length})
          </button>
        ))}
      </div>
      {loading ? <p className="text-sm text-cream/60">Loading</p> : shown.length === 0 ? <p className="card p-6 text-sm text-cream/70">No reviews here.</p> : (
        <ul className="space-y-3">
          {shown.map((r) => (
            <li key={r.id} className="card space-y-3 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <b className="text-white">{r.name}{r.city ? `, ${r.city}` : ""}</b>
                  <p className="flex items-center gap-1 text-xs text-cream/60">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={13} className={i <= r.rating ? "fill-gold-primary text-gold-primary" : "text-border-accent"} />)} <span className="ml-1">{r.service} · {new Date(r.createdAt).toLocaleDateString("en-IN")} · {r.source}</span></p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs ${BADGE[r.status]}`}>{r.status}</span>
              </div>
              <textarea defaultValue={r.text} rows={3} onBlur={(e) => e.target.value !== r.text && patch(r.id, { text: e.target.value })} className="field text-sm" aria-label="Review text (fix typos only)" />
              {r.contact && <p className="text-xs text-cream/50">Private contact: {r.contact}</p>}
              <div className="flex flex-wrap items-center gap-2">
                {r.status !== "Published" && <button onClick={() => patch(r.id, { status: "Published" })} className="min-h-[40px] rounded-full border border-emerald-500/50 px-4 text-xs text-emerald-700">Publish</button>}
                {r.status === "Published" && <button onClick={() => patch(r.id, { status: "Hidden" })} className="min-h-[40px] rounded-full border border-border-accent px-4 text-xs">Hide</button>}
                <button onClick={() => remove(r.id)} aria-label="Delete review" className="ml-auto p-2 text-red-600"><Trash2 size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {adding && <Add onClose={() => setAdding(false)} onAdded={() => { setAdding(false); load(); }} />}
    </div>
  );
}

function Add({ onClose, onAdded }: { onClose: () => void; onAdded: () => void }) {
  const [f, setF] = useState({ name: "", city: "", service: "Kundali Reading", rating: 5, text: "" });
  const [err, setErr] = useState("");
  const save = async (e: React.FormEvent) => { e.preventDefault(); const d = await api("/api/admin/reviews", { method: "POST", body: JSON.stringify(f) }); if (d.ok) onAdded(); else setErr(d.error || "Failed"); };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="card w-full max-w-md space-y-3 p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Add a review</h2>
        <p className="text-xs text-cream/60">Only add a review the client gave you with permission to publish it. Never write one yourself.</p>
        <input className="field" placeholder="Client name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
        <input className="field" placeholder="City (optional)" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} />
        <input className="field" placeholder="Service" value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })} />
        <select className="field" value={f.rating} onChange={(e) => setF({ ...f, rating: Number(e.target.value) })}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}</select>
        <textarea className="field" rows={4} placeholder="Review text, exactly as the client wrote it" value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} required />
        {err && <p className="text-sm text-error">{err}</p>}
        <div className="flex gap-3"><button type="button" onClick={onClose} className="btn btn-line flex-1">Cancel</button><button className="btn btn-gold flex-1">Publish</button></div>
      </form>
    </div>
  );
}
