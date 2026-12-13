import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { adminEmail, mailProvider, sendMailResult, wrapEmail } from "@/lib/notify";
import { getSettings } from "@/lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Sends a test alert to the address that receives booking and lead notifications. */
export async function POST(req: Request) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const to = (await getSettings()).notifyEmail || adminEmail();
  const r = await sendMailResult({ to, subject: "[ALFA] Test notification", html: wrapEmail("Test notification", "<p>Booking and lead alerts will arrive at this address.</p>") });
  return NextResponse.json({ ok: r.ok, error: r.error, to, provider: mailProvider });
}
