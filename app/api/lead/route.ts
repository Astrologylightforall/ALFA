import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

// Basic in-memory rate limit (per server instance): 5 requests / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch] as string));
const clip = (s: unknown, n = 200) => String(s ?? "").slice(0, n);

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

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
    language: clip(body.language, 5),
    attribution: Object.fromEntries(
      Object.entries((body.attribution as Record<string, unknown>) || {}).slice(0, 10).map(([k, v]) => [clip(k, 30), clip(v, 200)])
    ),
  };

  const results: boolean[] = [];

  // 1) Email: Resend (RESEND_API_KEY) or SMTP (EMAIL_USER/EMAIL_PASS or GMAIL_USER/GMAIL_APP_PASSWORD).
  const to = process.env.EMAIL_TO || SITE.email;
  const rows = Object.entries({ ...lead, ...lead.attribution, attribution: undefined })
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `<tr><td style="padding:6px 10px;font-weight:bold">${esc(k)}</td><td style="padding:6px 10px">${esc(v)}</td></tr>`)
    .join("");
  const html = `<h2>New ALFA lead</h2><table>${rows}</table>`;
  const subject = `[ALFA lead] ${lead.name} – ${lead.service || "Enquiry"} (${lead.source})`;

  if (process.env.RESEND_API_KEY) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: process.env.RESEND_FROM || "ALFA Website <onboarding@resend.dev>", to: [to], subject, html }),
      });
      results.push(r.ok);
    } catch {
      results.push(false);
    }
  } else {
    const user = process.env.EMAIL_USER || process.env.GMAIL_USER;
    const pass = process.env.EMAIL_PASS || process.env.GMAIL_APP_PASSWORD;
    if (user && pass) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: Number(process.env.SMTP_PORT) || 465,
          secure: true,
          auth: { user, pass },
        });
        await transporter.sendMail({ from: `"ALFA Website" <${user}>`, to, subject, html });
        results.push(true);
      } catch (e) {
        console.error("lead email failed", e instanceof Error ? e.message : "unknown");
        results.push(false);
      }
    }
  }

  // 2) Optional webhook (Google Sheet via Apps Script, Zapier, Make, ...).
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
