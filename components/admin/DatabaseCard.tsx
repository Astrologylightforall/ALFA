"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/components/admin/api";

type Status = { mode: "redis" | "file"; durable: boolean; latencyMs: number; counts: Record<string, number>; schema: number | null; initialisedAt: string | null; currentSchema: number };
const NAMES: Record<string, string> = { bookings: "Bookings", leads: "Leads", reviews: "Reviews", settings: "Settings", slots: "Booked slots" };

export default function DatabaseCard() {
  const [st, setSt] = useState<Status | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const d = await api<Status>("/api/admin/database");
    if (d.ok) { setSt(d); setErr(""); } else setErr(d.error || "Could not reach the database");
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, [load]);

  const init = async () => {
    setBusy(true);
    const d = await api("/api/admin/database", { method: "POST" });
    setBusy(false);
    if (!d.ok) setErr(d.error || "Setup failed"); else load();
  };

  return (
    <section className="card space-y-4 p-5">
      <h2 className="font-display text-xl font-semibold text-white">Database</h2>
      {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
      {st && (
        <>
          <p className="text-sm text-cream/80">
            {st.mode === "redis" ? "Connected to Upstash Redis" : "Using local files"} · {st.durable ? "data is stored permanently" : "temporary storage, data can be lost"} · {st.latencyMs} ms
          </p>
          <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-5">
            {Object.entries(NAMES).map(([k, n]) => <li key={k} className="rounded-lg border border-border-accent p-3"><span className="block text-2xl font-semibold text-white">{st.counts[k] ?? 0}</span><span className="text-xs text-cream/60">{n}</span></li>)}
          </ul>
          <div className="flex flex-wrap items-center gap-3">
            {st.schema === null && <button type="button" onClick={init} disabled={busy} className="btn btn-gold">{busy ? "Setting up" : "Set up database"}</button>}
            {st.schema !== null && <span className="text-xs text-cream/60">Set up (schema v{st.schema}){st.initialisedAt ? ` on ${st.initialisedAt.slice(0, 10)}` : ""}</span>}
            <a href="/api/admin/database?download=1" className="btn btn-line">Download backup (JSON)</a>
          </div>
        </>
      )}
    </section>
  );
}
