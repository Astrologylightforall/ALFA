import "server-only";
import { store } from "@/lib/store";
import { SITE } from "@/lib/site";
import { adminEmail, esc, sendMail, wrapEmail } from "@/lib/notify";
import {
  Booking, BookingStatus, trackUrl, STATUSES, MODES, MODE_LABEL, getBooking, getSettings, formatWhen, roomUrl, manageUrl,
  timesForDate, isDate, isTime, toStartsAt, type Mode,
} from "@/lib/booking";

const row = (k: string, v: string) => `<tr><td style="padding:4px 12px 4px 0;color:#777">${esc(k)}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`;

function summary(b: Booking) {
  return `<table style="font-size:14px">${row("Track ID", b.id)}${row("Service", b.service)}${row("When", formatWhen(b))}${row("Mode", MODE_LABEL[b.mode])}</table>`;
}

export async function notifyNewBooking(b: Booking) {
  const s = await getSettings();
  const adminTo = s.notifyEmail || adminEmail();
  const adminHtml = wrapEmail(`New booking: ${b.name}`, `
    <table style="font-size:14px">${row("Name", b.name)}${row("Phone", b.phone)}${row("Email", b.email || "-")}
    ${row("Service", b.service)}${row("When", formatWhen(b))}${row("Mode", MODE_LABEL[b.mode])}
    ${row("Birth", [b.dob, b.tob, b.pob].filter(Boolean).join(" · ") || "-")}${row("For", `${b.forWhom} · ${b.language} · ${b.firstTime ? "first consultation" : "returning client"}`)}${row("Notes", b.notes || "-")}${row("Status", b.status)}</table>
    <p><a href="${SITE.url}/admin/appointments">Open in admin panel</a></p>`);
  await sendMail({ to: adminTo, subject: `[ALFA booking] ${b.name} - ${formatWhen(b)}`, html: adminHtml, replyTo: b.email || undefined });

  if (b.email) {
    const confirmed = b.status === "Confirmed";
    await sendMail({
      to: b.email,
      subject: confirmed ? "Your ALFA consultation is confirmed" : "We received your consultation request",
      html: wrapEmail(
        confirmed ? "Your consultation is confirmed" : "Request received",
        `<p>Dear ${esc(b.name)},</p>
         <p>${confirmed ? "Your consultation with Manjul Malhotra is confirmed." : "Thank you. We have received your request and Manjul ji's team will confirm it shortly."}</p>
         ${summary(b)}
         ${confirmed && b.mode === "video" ? `<p><a href="${roomUrl(b)}" style="background:#8E6A22;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none">Join video room</a></p>` : ""}
         <p style="background:#FAF5EA;border:1px dashed #8E6A22;border-radius:10px;padding:12px 16px;font-size:15px">Your Track ID: <b style="font-size:18px;letter-spacing:1px">${esc(b.id)}</b><br/><span style="font-size:12px;color:#777">Use it with your mobile number at <a href="${trackUrl()}">${esc(trackUrl())}</a> to check your status any time.</span></p>
         <p><a href="${manageUrl(b)}">View, reschedule or cancel your booking</a></p>`
      ),
    });
  }
}

export async function notifyStatus(b: Booking, kind: "confirmed" | "cancelled" | "rescheduled") {
  if (!b.email) return;
  const titles = { confirmed: "Your consultation is confirmed", cancelled: "Your consultation was cancelled", rescheduled: "Your consultation was rescheduled" };
  const intro = {
    confirmed: "Manjul ji has confirmed your consultation.",
    cancelled: "Your consultation has been cancelled. You are welcome to book another time.",
    rescheduled: "Your consultation has been moved to a new time.",
  };
  const live = kind !== "cancelled";
  await sendMail({
    to: b.email,
    subject: titles[kind],
    html: wrapEmail(titles[kind], `<p>Dear ${esc(b.name)},</p><p>${intro[kind]}</p>${summary(b)}
      ${live && b.mode === "video" ? `<p><a href="${b.meetingLink || roomUrl(b)}" style="background:#8E6A22;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none">Join video room</a></p>` : ""}
      ${live && b.mode === "office" ? `<p>Address: ${esc(SITE.address.full)}</p>` : ""}
      ${live && (b.mode === "phone" || b.mode === "whatsapp") ? `<p>We will contact you on ${esc(b.phone)} at the scheduled time.</p>` : ""}
      ${live ? `<p><a href="${manageUrl(b)}">View or cancel your booking</a></p>` : `<p><a href="${SITE.url}/book">Book a new time</a></p>`}`),
  });
}

type Patch = { status?: unknown; adminNotes?: unknown; meetingLink?: unknown; date?: unknown; time?: unknown; mode?: unknown };

export async function updateBooking(id: string, patch: Patch): Promise<{ ok: true; booking: Booking } | { ok: false; error: string; code: number }> {
  const b = await getBooking(id);
  if (!b) return { ok: false, error: "Not found", code: 404 };
  const prev = { ...b };
  let notify: "confirmed" | "cancelled" | "rescheduled" | null = null;

  if (patch.adminNotes !== undefined) b.adminNotes = String(patch.adminNotes).slice(0, 1000);
  if (patch.meetingLink !== undefined) {
    const link = String(patch.meetingLink).trim().slice(0, 300);
    if (link && !/^https:\/\//i.test(link)) return { ok: false, error: "Meeting link must start with https://", code: 400 };
    b.meetingLink = link;
  }
  if (patch.mode !== undefined) {
    if (!MODES.includes(patch.mode as Mode)) return { ok: false, error: "Invalid mode", code: 400 };
    b.mode = patch.mode as Mode;
  }

  // Reschedule
  if (patch.date !== undefined || patch.time !== undefined) {
    const date = patch.date ?? b.date, time = patch.time ?? b.time;
    if (!isDate(date) || !isTime(time)) return { ok: false, error: "Invalid date or time", code: 400 };
    if (date !== b.date || time !== b.time) {
      if (!(await store.claim(`${date}T${time}`, b.id))) return { ok: false, error: "That slot is already taken", code: 409 };
      await store.release(`${prev.date}T${prev.time}`);
      b.date = date; b.time = time; b.startsAt = toStartsAt(date, time);
      if (b.status === "Confirmed") notify = "rescheduled";
    }
  }

  if (patch.status !== undefined) {
    if (!STATUSES.includes(patch.status as BookingStatus)) return { ok: false, error: "Invalid status", code: 400 };
    const next = patch.status as BookingStatus;
    if (next !== b.status) {
      // Re-open a cancelled booking only if its slot is still free.
      if (b.status === "Cancelled" && next !== "Cancelled") {
        if (!(await store.claim(`${b.date}T${b.time}`, b.id))) return { ok: false, error: "That slot was taken after cancellation. Reschedule it instead.", code: 409 };
      }
      if (next === "Cancelled") await store.release(`${b.date}T${b.time}`);
      if (next === "Confirmed") notify = "confirmed";
      if (next === "Cancelled") notify = "cancelled";
      b.status = next;
    }
  }

  b.updatedAt = new Date().toISOString();
  await store.put("bookings", id, b);
  if (notify) await notifyStatus(b, notify);
  return { ok: true, booking: b };
}

export async function cancelByClient(id: string, token: string) {
  const b = await getBooking(id);
  if (!b || b.token !== token) return { ok: false as const, error: "Booking not found", code: 404 };
  if (b.status === "Cancelled") return { ok: true as const, booking: b };
  if (b.status === "Completed" || b.status === "No-show") return { ok: false as const, error: "This booking can no longer be cancelled", code: 400 };
  if (new Date(b.startsAt).getTime() < Date.now()) return { ok: false as const, error: "This booking has already started", code: 400 };
  await store.release(`${b.date}T${b.time}`);
  b.status = "Cancelled";
  b.updatedAt = new Date().toISOString();
  await store.put("bookings", id, b);
  const s = await getSettings();
  await sendMail({
    to: s.notifyEmail || adminEmail(),
    subject: `[ALFA booking] Cancelled by client: ${b.name}`,
    html: wrapEmail("Client cancelled a booking", summary(b) + `<p>${esc(b.name)} · ${esc(b.phone)}</p>`),
  });
  return { ok: true as const, booking: b };
}

export async function rescheduleByClient(id: string, token: string, date: unknown, time: unknown) {
  const b = await getBooking(id);
  if (!b || b.token !== token) return { ok: false as const, error: "Booking not found", code: 404 };
  if (b.status !== "Pending" && b.status !== "Confirmed") return { ok: false as const, error: "This booking can no longer be rescheduled", code: 400 };
  if (new Date(b.startsAt).getTime() - Date.now() < 3 * 3600 * 1000) return { ok: false as const, error: "Changes are possible up to 3 hours before the session. Please call us.", code: 400 };
  if (!isDate(date) || !isTime(time)) return { ok: false as const, error: "Invalid date or time", code: 400 };
  if (date === b.date && time === b.time) return { ok: true as const, booking: b };
  const s = await getSettings();
  if (!timesForDate(date, s, await store.claimed()).includes(time)) return { ok: false as const, error: "That time is not available. Please pick another.", code: 409 };
  if (!(await store.claim(`${date}T${time}`, b.id))) return { ok: false as const, error: "That time was just taken. Please pick another.", code: 409 };
  const prev = formatWhen(b);
  await store.release(`${b.date}T${b.time}`);
  b.date = date; b.time = time; b.startsAt = toStartsAt(date, time);
  b.status = "Pending"; // the team re-confirms the new time
  b.updatedAt = new Date().toISOString();
  await store.put("bookings", id, b);
  await sendMail({
    to: s.notifyEmail || adminEmail(),
    subject: `[ALFA booking] Rescheduled by client: ${b.name}`,
    html: wrapEmail("Client rescheduled a booking", `<p>Moved from ${esc(prev)}.</p>` + summary(b) + `<p>${esc(b.name)} · ${esc(b.phone)}</p><p><a href="${SITE.url}/admin/appointments">Open admin panel</a></p>`),
  });
  return { ok: true as const, booking: b };
}

export { timesForDate };
