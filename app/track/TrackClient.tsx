"use client";

import { useEffect, useState } from "react";
import { Loader2, Search } from "lucide-react";
import BookingManage, { type BookingView } from "@/components/booking/BookingManage";

export default function TrackClient() {
  const [id, setId] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState<BookingView | null>(null);
  const [token, setToken] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("id");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (q) setId(q);
  }, []);

  const lookup = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(""); setBusy(true);
    try {
      const r = await fetch("/api/booking/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, phone }) });
      const d = await r.json();
      if (!d.ok) return setErr(d.error || "Not found.");
      const m = await fetch(`/api/booking/manage?id=${encodeURIComponent(d.id)}&t=${encodeURIComponent(d.token)}`).then((x) => x.json());
      if (m.ok) { setToken(d.token); setView(m.booking); } else setErr("Could not load the booking.");
    } catch { setErr("Network problem. Please try again."); } finally { setBusy(false); }
  };

  if (view) return <BookingManage view={view} token={token} onChange={setView} />;
  return (
    <form onSubmit={lookup} className="card space-y-4 p-5 md:p-6" noValidate>
      <div><label className="mb-1 block text-xs font-semibold text-cream/80" htmlFor="t-id">Track ID</label><input id="t-id" className="field font-mono uppercase" placeholder="ALFA-XXXXXX" value={id} onChange={(e) => setId(e.target.value)} autoComplete="off" /></div>
      <div><label className="mb-1 block text-xs font-semibold text-cream/80" htmlFor="t-ph">Mobile number used for booking</label><input id="t-ph" className="field" type="tel" inputMode="numeric" placeholder="98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
      {err && <p role="alert" className="text-sm text-error">{err}</p>}
      <button className="btn btn-gold w-full" disabled={busy || id.length < 6 || phone.replace(/\D/g, "").length < 10}>{busy ? <Loader2 className="animate-spin" size={18} /> : <><Search size={16} /> Track booking</>}</button>
    </form>
  );
}
