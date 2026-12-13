import { NextResponse } from "next/server";
import { getBooking, publicView } from "@/lib/booking";
import { cancelByClient, rescheduleByClient } from "@/lib/booking-actions";
import { clientIp, limited } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Client self-service: GET ?id=&t= to view, POST {id,t,action:"cancel"} to cancel. The token in the email link is the credential. */
export async function GET(req: Request) {
  if (limited(`manage:${clientIp(req)}`, 60)) return NextResponse.json({ ok: false }, { status: 429 });
  const q = new URL(req.url).searchParams;
  const b = await getBooking(q.get("id") || "");
  if (!b || b.token !== q.get("t")) return NextResponse.json({ ok: false, error: "Booking not found" }, { status: 404 });
  return NextResponse.json({ ok: true, booking: publicView(b) });
}

export async function POST(req: Request) {
  if (limited(`manage:${clientIp(req)}`, 60)) return NextResponse.json({ ok: false }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  if (body.action === "reschedule") {
    const r = await rescheduleByClient(String(body.id || ""), String(body.t || ""), body.date, body.time);
    if (!r.ok) return NextResponse.json({ ok: false, error: r.error }, { status: r.code });
    return NextResponse.json({ ok: true, booking: publicView(r.booking) });
  }
  if (body.action !== "cancel") return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
  const r = await cancelByClient(String(body.id || ""), String(body.t || ""));
  if (!r.ok) return NextResponse.json({ ok: false, error: r.error }, { status: r.code });
  return NextResponse.json({ ok: true, booking: publicView(r.booking) });
}
