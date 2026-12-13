import { NextResponse } from "next/server";
import { cleanTrackId, getBooking, normalisePhone } from "@/lib/booking";
import { clientIp, limited } from "@/lib/ratelimit";

export const runtime = "nodejs";

/** Look up a booking with its Track ID and the mobile number used to book it. */
export async function POST(req: Request) {
  if (limited(`track:${clientIp(req)}`, 10)) return NextResponse.json({ ok: false, error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  const b = await getBooking(cleanTrackId(body.id));
  const phone = normalisePhone(body.phone);
  if (!b || phone.length !== 10 || b.phone.slice(-10) !== phone) {
    return NextResponse.json({ ok: false, error: "We could not find a booking with that Track ID and mobile number. Please check both." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, id: b.id, token: b.token });
}
