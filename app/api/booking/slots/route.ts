import { NextResponse } from "next/server";
import { availability } from "@/lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public: GET /api/booking/slots?days=21 -> { days: { "2026-12-20": ["10:00", ...] }, modes } */
export async function GET(req: Request) {
  const days = Math.min(Math.max(Number(new URL(req.url).searchParams.get("days")) || 21, 1), 60);
  const { settings, days: map } = await availability(days);
  return NextResponse.json(
    { ok: true, days: map, modes: settings.modes, slotMinutes: settings.slotMinutes },
    { headers: { "Cache-Control": "no-store" } }
  );
}
