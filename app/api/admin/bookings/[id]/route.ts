import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { store } from "@/lib/store";
import { getBooking } from "@/lib/booking";
import { updateBooking } from "@/lib/booking-actions";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const patch = await req.json().catch(() => ({}));
  const r = await updateBooking(id, patch);
  if (!r.ok) return NextResponse.json({ ok: false, error: r.error }, { status: r.code });
  return NextResponse.json({ ok: true, booking: r.booking });
}

export async function DELETE(req: Request, { params }: Ctx) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const b = await getBooking(id);
  if (!b) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  if (b.status !== "Cancelled") await store.release(`${b.date}T${b.time}`);
  await store.del("bookings", id);
  return NextResponse.json({ ok: true });
}
