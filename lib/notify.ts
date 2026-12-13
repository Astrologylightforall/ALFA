import "server-only";
import nodemailer from "nodemailer";
import { SITE } from "@/lib/site";

export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch] as string));

export const emailConfigured = !!(
  process.env.RESEND_API_KEY ||
  ((process.env.EMAIL_USER || process.env.GMAIL_USER) && (process.env.EMAIL_PASS || process.env.GMAIL_APP_PASSWORD))
);

export const mailProvider = process.env.RESEND_API_KEY ? "Resend" : emailConfigured ? "SMTP (Gmail)" : "none";

/** Sends one email through Resend or SMTP. Never throws; says whether it was accepted and why not. */
export async function sendMailResult(opts: { to: string; subject: string; html: string; replyTo?: string }): Promise<{ ok: boolean; error?: string }> {
  try {
    if (process.env.RESEND_API_KEY) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "ALFA <onboarding@resend.dev>",
          to: [opts.to],
          subject: opts.subject,
          html: opts.html,
          reply_to: opts.replyTo,
        }),
      });
      if (r.ok) return { ok: true };
      const j = (await r.json().catch(() => ({}))) as { message?: string };
      return { ok: false, error: `Resend ${r.status}: ${j.message || "rejected"}` };
    }
    const user = process.env.EMAIL_USER || process.env.GMAIL_USER;
    const pass = process.env.EMAIL_PASS || process.env.GMAIL_APP_PASSWORD;
    if (!user || !pass) return { ok: false, error: "Email is not configured (set RESEND_API_KEY, or EMAIL_USER and EMAIL_PASS)." };
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: { user, pass },
    });
    await transporter.sendMail({ from: `"ALFA" <${user}>`, to: opts.to, subject: opts.subject, html: opts.html, replyTo: opts.replyTo });
    return { ok: true };
  } catch (e) {
    const error = e instanceof Error ? e.message : "unknown";
    console.error("sendMail failed", error);
    return { ok: false, error };
  }
}

export async function sendMail(opts: { to: string; subject: string; html: string; replyTo?: string }): Promise<boolean> {
  return (await sendMailResult(opts)).ok;
}

export const adminEmail = () => process.env.EMAIL_TO || SITE.email;

export const wrapEmail = (title: string, body: string) => `
<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#2a241d">
  <h2 style="color:#8E6A22;margin:0 0 12px">${esc(title)}</h2>${body}
  <hr style="border:none;border-top:1px solid #eee;margin:20px 0"/>
  <p style="font-size:12px;color:#888">${esc(SITE.name)} · ${esc(SITE.address.full)}</p>
</div>`;
