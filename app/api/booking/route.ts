import { NextResponse } from "next/server";
import { createBooking } from "@/lib/booking";
import { notifyNewBooking } from "@/lib/booking-actions";
import { clientIp, limited } from "@/lib/ratelimit";

export const runtime = "nodejs";

/** Public: create a booking. */
export async function POST(req: Request) {
  if (limited(`book:${clientIp(req)}`, 6)) return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true, id: "ALFA-000000", token: "x" }); // honeypot

  try {
    const r = await createBooking(body);
    if (!r.ok) return NextResponse.json({ ok: false, error: r.error, field: r.field }, { status: r.error.includes("booked") || r.error.includes("available") ? 409 : 400 });
    // The booking is already saved; a mail problem must never turn it into an error for the client.
    await notifyNewBooking(r.booking).catch((e) => console.error("notify failed", e instanceof Error ? e.message : "unknown"));
    const b = r.booking;
    return NextResponse.json({ ok: true, id: b.id, token: b.token, status: b.status, date: b.date, time: b.time });
  } catch (e) {
    console.error("booking failed", e instanceof Error ? e.message : "unknown");
    return NextResponse.json({ ok: false, error: "We could not save your booking. Please call or WhatsApp us." }, { status: 500 });
  }
}
