import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { Booking, MODE_LABEL, formatWhen, istToday, listBookings, manageUrl, roomUrl } from "@/lib/booking";
import { esc, sendMail, wrapEmail } from "@/lib/notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Runs daily (see vercel.json): emails a reminder for today's confirmed sessions. Vercel sends `Authorization: Bearer $CRON_SECRET`. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const today = istToday();
  let sent = 0;
  for (const b of await listBookings()) {
    if (b.date !== today || b.status !== "Confirmed" || !b.reminder || !b.email || (b as Booking & { reminded?: boolean }).reminded) continue;
    const ok = await sendMail({
      to: b.email,
      subject: `Reminder: your ALFA consultation today`,
      html: wrapEmail("Your consultation is today", `<p>Dear ${esc(b.name)},</p><p>This is a reminder of your consultation with Manjul Malhotra: <b>${esc(formatWhen(b))}</b> (${esc(MODE_LABEL[b.mode])}).</p>
        ${b.mode === "video" ? `<p><a href="${b.meetingLink || roomUrl(b)}" style="background:#8E6A22;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none">Join video room</a></p>` : ""}
        <p>Track ID: <b>${esc(b.id)}</b> · <a href="${manageUrl(b)}">View or reschedule</a></p>`),
    });
    if (ok) { await store.put("bookings", b.id, { ...b, reminded: true }); sent++; }
  }
  return NextResponse.json({ ok: true, sent });
}
