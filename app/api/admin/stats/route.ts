import { NextResponse } from "next/server";
import { requireAdmin, adminConfigured } from "@/lib/auth";
import { store, storageMode, storageDurable } from "@/lib/store";
import { emailConfigured } from "@/lib/notify";
import { listBookings, istToday, addDays } from "@/lib/booking";
import type { Lead } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const [bookings, leads] = await Promise.all([listBookings(), store.list<Lead>("leads")]);
  const today = istToday();
  const week = addDays(today, 7);
  const byStatus: Record<string, number> = {};
  bookings.forEach((b) => (byStatus[b.status] = (byStatus[b.status] || 0) + 1));

  const upcoming = bookings.filter((b) => b.date >= today && (b.status === "Confirmed" || b.status === "Pending")).slice(0, 8);
  const trend = Array.from({ length: 14 }, (_, i) => {
    const d = addDays(today, i - 13);
    return { date: d, count: bookings.filter((b) => b.createdAt.slice(0, 10) === d).length };
  });

  return NextResponse.json({
    ok: true,
    totals: { bookings: bookings.length, leads: leads.length },
    byStatus,
    pending: byStatus.Pending || 0,
    today: bookings.filter((b) => b.date === today && b.status !== "Cancelled").length,
    thisWeek: bookings.filter((b) => b.date >= today && b.date <= week && (b.status === "Confirmed" || b.status === "Pending")).length,
    newLeads: leads.filter((l) => l.status === "New").length,
    upcoming,
    trend,
    health: { storage: storageMode, durable: storageDurable, email: emailConfigured, adminPasswordSet: adminConfigured && !!process.env.ADMIN_PASS, sessionSecretSet: !!process.env.SESSION_SECRET },
  });
}
