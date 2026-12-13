"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/components/admin/api";

type Status = { mode: "redis" | "file"; durable: boolean; latencyMs: number; counts: Record<string, number>; redisUrlOnly: boolean; email: boolean; mailProvider: string; schema: number | null; initialisedAt: string | null; currentSchema: number };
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

  const [mail, setMail] = useState("");
  const testMail = async () => {
    setMail("Sending");
    const d = await api<{ to: string; provider: string }>("/api/admin/notify-test", { method: "POST" });
    setMail(d.ok ? `Test email sent to ${d.to} via ${d.provider}. Check the inbox and spam.` : `Not sent: ${d.error}`);
  };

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
          {st.mode === "file" && <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">Redis is NOT connected to this deployment, so bookings are kept on temporary disk and will not appear reliably here. {st.redisUrlOnly ? "Only REDIS_URL was found; this site needs the REST pair (KV_REST_API_URL and KV_REST_API_TOKEN, or UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN)." : "Add the Upstash REST URL and token in Vercel, then redeploy."}</p>}
          <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-5">
            {Object.entries(NAMES).map(([k, n]) => <li key={k} className="rounded-lg border border-border-accent p-3"><span className="block text-2xl font-semibold text-white">{st.counts[k] ?? 0}</span><span className="text-xs text-cream/60">{n}</span></li>)}
          </ul>
          <div className="flex flex-wrap items-center gap-3">
            {st.schema === null && <button type="button" onClick={init} disabled={busy} className="btn btn-gold">{busy ? "Setting up" : "Set up database"}</button>}
            {st.schema !== null && <span className="text-xs text-cream/60">Set up (schema v{st.schema}){st.initialisedAt ? ` on ${st.initialisedAt.slice(0, 10)}` : ""}</span>}
            <a href="/api/admin/database?download=1" className="btn btn-line">Download backup (JSON)</a>
          </div>
          <div className="space-y-2 border-t border-border-accent pt-4">
            <p className="text-sm text-cream/80">Email alerts: {st.email ? `on (${st.mailProvider})` : "OFF. Set RESEND_API_KEY, or EMAIL_USER and EMAIL_PASS, in Vercel and redeploy."}</p>
            <button type="button" onClick={testMail} className="btn btn-line">Send test email</button>
            {mail && <p role="status" className="text-sm text-cream/80">{mail}</p>}
          </div>
        </>
      )}
    </section>
  );
}
