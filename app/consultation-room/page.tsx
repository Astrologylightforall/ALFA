"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Video, Lock, CalendarClock, PhoneOff } from "lucide-react";

type View = { id: string; name: string; service: string; modeLabel: string; mode: string; date: string; time: string; startsAt: string; status: string; roomKey?: string; meetingLink?: string };

const EARLY_MS = 15 * 60 * 1000;
const LATE_MS = 3 * 60 * 60 * 1000;

function Room() {
  const q = useSearchParams();
  const id = q.get("room") || "", t = q.get("t") || "";
  const [b, setB] = useState<View | null>(null);
  const [state, setState] = useState<"loading" | "invalid" | "ready">("loading");
  const [inCall, setInCall] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!id || !t) { setState("invalid"); return; }
    fetch(`/api/booking/manage?id=${encodeURIComponent(id)}&t=${encodeURIComponent(t)}`)
      .then((r) => r.json())
      .then((d) => { if (d.ok) { setB(d.booking); setState("ready"); } else setState("invalid"); })
      .catch(() => setState("invalid"));
  }, [id, t]);

  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(i); }, []);

  const start = b ? new Date(b.startsAt).getTime() : 0;
  const open = b?.status === "Confirmed" && now >= start - EARLY_MS && now <= start + LATE_MS;
  const when = b ? new Date(b.startsAt).toLocaleString("en-IN", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }) : "";
  const room = b?.meetingLink ? "" : `https://meet.jit.si/ALFA-${b?.roomKey}#config.prejoinPageEnabled=false&config.disableDeepLinking=true`;

  if (inCall && b) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="card overflow-hidden"><iframe title="Consultation video room" src={room} allow="camera; microphone; fullscreen; display-capture" className="h-[70vh] min-h-[420px] w-full" /></div>
        <button onClick={() => setInCall(false)} className="btn btn-line mx-auto mt-4 flex"><PhoneOff size={18} /> Leave call</button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl px-4 text-center">
      <p className="eyebrow">Consultation room</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-white">Your private room</h1>
      {state === "loading" && <p className="lead mt-6">Checking your booking</p>}
      {state === "invalid" && (
        <div className="card mt-8 space-y-4 p-6">
          <Lock className="mx-auto text-gold-primary" />
          <p className="text-cream/80">This link is not valid. Please use the link from your confirmation email, or book a time.</p>
          <Link href="/book" className="btn btn-gold">Book a consultation</Link>
        </div>
      )}
      {state === "ready" && b && (
        <div className="card mt-8 space-y-4 p-6 text-left">
          <p className="flex items-center gap-2 font-semibold text-white"><CalendarClock size={18} className="text-gold-primary" /> {when} IST</p>
          <p className="text-sm text-cream/80">{b.service} · {b.modeLabel} · Status: <b>{b.status}</b></p>
          {b.status !== "Confirmed" && <p className="text-sm text-cream/80">This booking is {b.status.toLowerCase()}. The room opens once it is confirmed.</p>}
          {b.status === "Confirmed" && b.mode !== "video" && <p className="text-sm text-cream/80">This is a {b.modeLabel.toLowerCase()}, so no video room is needed. We will contact you at the scheduled time.</p>}
          {b.status === "Confirmed" && b.mode === "video" && !open && <p className="text-sm text-cream/80">The room opens 15 minutes before your session.</p>}
          {open && b.mode === "video" && (b.meetingLink
            ? <a href={b.meetingLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full"><Video size={18} /> Join video call</a>
            : <button onClick={() => setInCall(true)} className="btn btn-gold w-full"><Video size={18} /> Join video call</button>)}
        </div>
      )}
    </div>
  );
}

export default function ConsultationRoomPage() {
  return (
    <main className="section">
      <Suspense fallback={null}><Room /></Suspense>
    </main>
  );
}
