import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { SITE } from "@/lib/site";
import { store, storageDurable } from "@/lib/store";
import { adminEmail, emailConfigured, esc, sendMail } from "@/lib/notify";
import { clientIp, limited } from "@/lib/ratelimit";
import type { Lead } from "@/lib/leads";

export const runtime = "nodejs";

const clip = (s: unknown, n = 200) => String(s ?? "").slice(0, n);

export async function POST(req: Request) {
  if (limited(`lead:${clientIp(req)}`, 5)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: pretend success so bots do not retry.
  if (body.website) return NextResponse.json({ ok: true });

  const name = clip(body.name, 100).trim();
  const phone = clip(body.phone, 20).replace(/\D/g, "").slice(-10);
  if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const lead = {
    receivedAt: new Date().toISOString(),
    name,
    phone: `+91${phone}`,
    service: clip(body.service, 60),
    mode: clip(body.mode, 30),
    dob: clip(body.dob, 20),
    tob: clip(body.tob, 20),
    pob: clip(body.pob, 100),
    source: clip(body.source, 60),
    page: clip(body.page, 100),
    attribution: Object.fromEntries(
      Object.entries((body.attribution as Record<string, unknown>) || {}).slice(0, 10).map(([k, v]) => [clip(k, 30), clip(v, 200)])
    ),
  };

  const results: boolean[] = [];

  // 1) Persist so the lead shows in the admin panel (Redis in production).
  const stored: Lead = { ...lead, id: `L-${randomBytes(4).toString("hex").toUpperCase()}`, status: "New", adminNotes: "" };
  try {
    await store.put("leads", stored.id, stored);
    // Even temporary storage means the lead reached the server; the admin panel warns when storage is not durable.
    results.push(true);
    if (!storageDurable) console.warn("Lead saved to temporary storage only. Set Upstash Redis env vars so leads survive restarts.");
  } catch (e) {
    console.error("lead store failed", e instanceof Error ? e.message : "unknown");
  }

  // 2) Email notification (Resend or SMTP).
  if (emailConfigured) {
    const rows = Object.entries({ ...lead, ...lead.attribution, attribution: undefined })
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => `<tr><td style="padding:6px 10px;font-weight:bold">${esc(k)}</td><td style="padding:6px 10px">${esc(v)}</td></tr>`)
      .join("");
    results.push(await sendMail({
      to: adminEmail(),
      subject: `[ALFA lead] ${lead.name} - ${lead.service || "Enquiry"} (${lead.source})`,
      html: `<h2>New ALFA lead</h2><table>${rows}</table><p><a href="${SITE.url}/admin/leads">Open in admin panel</a></p>`,
    }));
  }

  // 3) Optional webhook (Google Sheet via Apps Script, Zapier, Make, ...).
  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      const r = await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      results.push(r.ok);
    } catch {
      results.push(false);
    }
  }

  if (results.length === 0) {
    console.warn("No lead delivery channel configured (set SMTP/Resend env vars or LEAD_WEBHOOK_URL).");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }
  if (!results.some(Boolean)) return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });

  return NextResponse.json({ ok: true });
}
