import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { createBooking, listBookings } from "@/lib/booking";
import { notifyNewBooking } from "@/lib/booking-actions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ ok: true, bookings: await listBookings() });
}

/** Admin adds a booking taken over the phone (confirmed immediately, ignores lead time). */
export async function POST(req: Request) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const r = await createBooking({ ...body, source: "admin" }, { admin: true });
  if (!r.ok) return NextResponse.json({ ok: false, error: r.error, field: r.field }, { status: 400 });
  await notifyNewBooking(r.booking);
  return NextResponse.json({ ok: true, booking: r.booking });
}
