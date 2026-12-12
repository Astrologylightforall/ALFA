"use client";

import { useEffect, useState } from "react";
import { Phone, MessageCircle, Trash2 } from "lucide-react";
import { api, STATUS_STYLE } from "@/components/admin/api";

type L = { id: string; receivedAt: string; name: string; phone: string; service: string; mode: string; dob: string; tob: string; pob: string; source: string; page: string; status: string; adminNotes: string; attribution: Record<string, string> };
const STATUSES = ["New", "Contacted", "Booked", "Closed"];

export default function LeadsPage() {
  const [leads, setLeads] = useState<L[]>([]);
  const [filter, setFilter] = useState("New");
  const [loading, setLoading] = useState(true);

  useEffect(() => { api<{ leads: L[] }>("/api/admin/leads").then((d) => { if (d.ok) setLeads(d.leads); setLoading(false); }); }, []);

  const patch = async (id: string, body: Record<string, unknown>) => {
    const d = await api<{ lead: L }>(`/api/admin/leads/${id}`, { method: "PATCH", body: JSON.stringify(body) });
    if (d.ok) setLeads((p) => p.map((l) => (l.id === id ? d.lead : l)));
  };
  const remove = async (id: string) => { if (confirm("Delete this lead?") && (await api(`/api/admin/leads/${id}`, { method: "DELETE" })).ok) setLeads((p) => p.filter((l) => l.id !== id)); };
  const shown = leads.filter((l) => filter === "All" || l.status === filter);

  return (
    <div className="space-y-6 pb-20">
      <div><h1 className="font-display text-3xl font-bold text-white">Leads</h1><p className="mt-1 text-sm text-cream/60">Free-analysis and contact form requests.</p></div>
      <div className="flex flex-wrap gap-2">
        {["All", ...STATUSES].map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`min-h-[40px] rounded-full border px-4 text-xs ${filter === s ? "border-gold-primary bg-gold-primary text-[#FFFDF8]" : "border-border-accent text-cream/80 hover:border-gold-primary"}`}>
            {s}{s !== "All" ? ` (${leads.filter((l) => l.status === s).length})` : ` (${leads.length})`}
          </button>
        ))}
      </div>
      {loading ? <p className="text-sm text-cream/60">Loading</p> : shown.length === 0 ? <p className="card p-6 text-sm text-cream/70">No leads here.</p> : (
        <ul className="space-y-3">
          {shown.map((l) => (
            <li key={l.id} className="card space-y-3 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div><b className="text-white">{l.name}</b><p className="text-sm text-cream/70">{l.phone} · {l.service || "Enquiry"} · {l.mode || "-"}</p>
                  <p className="text-xs text-cream/50">{new Date(l.receivedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} · {l.source}{l.attribution?.gclid ? " · Google Ads" : ""}</p></div>
                <span className={`rounded-full px-2.5 py-1 text-xs ${STATUS_STYLE[l.status]}`}>{l.status}</span>
              </div>
              {(l.dob || l.tob || l.pob) && <p className="text-xs text-cream/70">Birth: {[l.dob, l.tob, l.pob].filter(Boolean).join(" · ")}</p>}
              <div className="flex flex-wrap items-center gap-2">
                <a href={`tel:${l.phone}`} className="btn btn-line !min-h-[40px] !px-4 text-xs"><Phone size={14} /> Call</a>
                <a href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn btn-wa !min-h-[40px] !px-4 text-xs"><MessageCircle size={14} /> WhatsApp</a>
                <select value={l.status} onChange={(e) => patch(l.id, { status: e.target.value })} aria-label="Lead status" className="field !min-h-[40px] !w-auto !py-1 text-xs">{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
                <button onClick={() => remove(l.id)} aria-label="Delete lead" className="ml-auto p-2 text-red-300"><Trash2 size={16} /></button>
              </div>
              <input defaultValue={l.adminNotes} onBlur={(e) => e.target.value !== l.adminNotes && patch(l.id, { adminNotes: e.target.value })} placeholder="Private note (saves when you click away)" className="field text-sm" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
