import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { store } from "@/lib/store";
import { DEFAULT_SETTINGS, MODES, getSettings, isDate, isTime, type Settings } from "@/lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ ok: true, settings: await getSettings() });
}

export async function PUT(req: Request) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const cur = await getSettings();
  const next: Settings = { ...cur };

  if (b.slotMinutes !== undefined) {
    if (![15, 20, 30, 45, 60, 90].includes(Number(b.slotMinutes))) return NextResponse.json({ ok: false, error: "Slot length must be 15, 20, 30, 45, 60 or 90 minutes" }, { status: 400 });
    next.slotMinutes = Number(b.slotMinutes);
  }
  for (const k of ["opens", "closes"] as const) {
    if (b[k] !== undefined) {
      if (!isTime(b[k])) return NextResponse.json({ ok: false, error: `Invalid ${k} time` }, { status: 400 });
      next[k] = b[k];
    }
  }
  if (next.opens >= next.closes) return NextResponse.json({ ok: false, error: "Opening time must be before closing time" }, { status: 400 });
  if (b.closedWeekdays !== undefined) next.closedWeekdays = (Array.isArray(b.closedWeekdays) ? b.closedWeekdays : []).map(Number).filter((n: number) => n >= 0 && n <= 6);
  if (b.leadHours !== undefined) next.leadHours = Math.min(Math.max(Number(b.leadHours) || 0, 0), 72);
  if (b.advanceDays !== undefined) next.advanceDays = Math.min(Math.max(Number(b.advanceDays) || 1, 1), 90);
  if (b.blockedDates !== undefined) next.blockedDates = (Array.isArray(b.blockedDates) ? b.blockedDates : []).filter(isDate).slice(0, 200);
  if (b.modes !== undefined) {
    const m = (Array.isArray(b.modes) ? b.modes : []).filter((x: string) => (MODES as readonly string[]).includes(x));
    if (m.length === 0) return NextResponse.json({ ok: false, error: "Enable at least one consultation mode" }, { status: 400 });
    next.modes = m;
  }
  if (b.autoConfirm !== undefined) next.autoConfirm = !!b.autoConfirm;
  if (b.meetingLink !== undefined) {
    const l = String(b.meetingLink).trim();
    if (l && !/^https:\/\//i.test(l)) return NextResponse.json({ ok: false, error: "Meeting link must start with https://" }, { status: 400 });
    next.meetingLink = l.slice(0, 300);
  }
  if (b.notifyEmail !== undefined) {
    const e = String(b.notifyEmail).trim();
    if (e && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return NextResponse.json({ ok: false, error: "Invalid notification email" }, { status: 400 });
    next.notifyEmail = e;
  }
  await store.put("settings", "main", { ...DEFAULT_SETTINGS, ...next });
  return NextResponse.json({ ok: true, settings: next });
}
