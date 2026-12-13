import "server-only";
import { randomBytes } from "crypto";
import { store } from "@/lib/store";
import { SITE } from "@/lib/site";
import { SERVICES_DATA } from "@/lib/data";

/* ---------------- types ---------------- */
export const STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled", "No-show"] as const;
export type BookingStatus = (typeof STATUSES)[number];
export const MODES = ["video", "phone", "whatsapp", "office"] as const;
export type Mode = (typeof MODES)[number];
export const MODE_LABEL: Record<Mode, string> = {
  video: "Video call",
  phone: "Phone call",
  whatsapp: "WhatsApp call",
  office: "Office visit (Subhash Nagar)",
};

export const LANGUAGES = ["Hindi", "English", "Hindi & English"];
export const FOR_WHOM = ["Myself", "Family member", "Both of us (matching)"];

export const SERVICE_OPTIONS = [...SERVICES_DATA.map((s) => s.title), "Other / not sure yet"];

export type Booking = {
  id: string;
  token: string; // lets the client view or cancel their own booking
  roomKey: string; // unguessable video room name
  name: string;
  phone: string;
  email: string;
  service: string;
  mode: Mode;
  date: string; // YYYY-MM-DD, India time
  time: string; // HH:mm, India time
  startsAt: string; // ISO
  dob: string;
  tob: string;
  pob: string;
  notes: string;
  language: string; // preferred language for the session
  forWhom: string; // who the consultation is for
  firstTime: boolean;
  reminder: boolean; // wants a reminder before the session
  status: BookingStatus;
  adminNotes: string;
  meetingLink: string;
  source: string;
  page: string;
  attribution: Record<string, string>;
  createdAt: string;
  updatedAt: string;
};

export type Settings = {
  slotMinutes: number;
  opens: string;
  closes: string;
  closedWeekdays: number[]; // 0 = Sunday
  leadHours: number;
  advanceDays: number;
  blockedDates: string[];
  modes: Mode[];
  autoConfirm: boolean;
  meetingLink: string; // default video link (Google Meet etc.); empty = built-in Jitsi room
  notifyEmail: string;
};

export const DEFAULT_SETTINGS: Settings = {
  slotMinutes: 30,
  opens: SITE.hours.opens,
  closes: SITE.hours.closes,
  closedWeekdays: [],
  leadHours: 2,
  advanceDays: 30,
  blockedDates: [],
  modes: [...MODES],
  autoConfirm: false,
  meetingLink: "",
  notifyEmail: "",
};

export async function getSettings(): Promise<Settings> {
  const saved = await store.get<Partial<Settings>>("settings", "main");
  return { ...DEFAULT_SETTINGS, ...(saved || {}) };
}

/* ---------------- India-time helpers ---------------- */
const IST_MS = 330 * 60 * 1000;
export const istToday = () => new Date(Date.now() + IST_MS).toISOString().slice(0, 10);
export function addDays(date: string, n: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();
export const toStartsAt = (date: string, time: string) => new Date(`${date}T${time}:00+05:30`).toISOString();
const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
export const isDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(`${s}T00:00:00Z`).getTime());
export const isTime = (s: unknown): s is string => typeof s === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);

/* ---------------- availability ---------------- */
/** All bookable times for one date (already excludes past, lead-time, closed days and taken slots). */
export function timesForDate(date: string, s: Settings, taken: Set<string>): string[] {
  const today = istToday();
  if (date < today || date > addDays(today, s.advanceDays)) return [];
  if (s.closedWeekdays.includes(weekday(date)) || s.blockedDates.includes(date)) return [];
  const out: string[] = [];
  const earliest = Date.now() + s.leadHours * 3600 * 1000;
  for (let m = mins(s.opens); m + s.slotMinutes <= mins(s.closes); m += s.slotMinutes) {
    const t = hhmm(m);
    if (new Date(toStartsAt(date, t)).getTime() < earliest) continue;
    if (taken.has(`${date}T${t}`)) continue;
    out.push(t);
  }
  return out;
}

export async function availability(days: number) {
  const [s, taken] = await Promise.all([getSettings(), store.claimed()]);
  const today = istToday();
  const result: Record<string, string[]> = {};
  for (let i = 0; i < Math.min(days, s.advanceDays + 1); i++) {
    const d = addDays(today, i);
    result[d] = timesForDate(d, s, taken);
  }
  return { settings: s, days: result };
}

/* ---------------- create / update ---------------- */
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
/** Track ID shown to the client: ALFA- plus 6 characters, with look-alikes (0/O, 1/I) left out. */
const TRACK_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const newId = () => `ALFA-${Array.from(randomBytes(6), (b) => TRACK_CHARS[b % TRACK_CHARS.length]).join("")}`;
export const cleanTrackId = (v: unknown) => String(v ?? "").trim().toUpperCase().replace(/\s+/g, "");

export type BookingInput = Record<string, unknown>;

export function normalisePhone(v: unknown) {
  return String(v ?? "").replace(/\D/g, "").slice(-10);
}

export async function createBooking(
  input: BookingInput,
  opts: { admin?: boolean } = {}
): Promise<{ ok: true; booking: Booking } | { ok: false; error: string; field?: string }> {
  const s = await getSettings();
  const name = clip(input.name, 100);
  const phone = normalisePhone(input.phone);
  const email = clip(input.email, 120).toLowerCase();
  const service = clip(input.service, 80);
  const mode = clip(input.mode, 20) as Mode;
  const date = input.date;
  const time = input.time;

  if (name.length < 2) return { ok: false, error: "Please enter your full name.", field: "name" };
  if (!/^[6-9]\d{9}$/.test(phone)) return { ok: false, error: "Enter a valid 10-digit Indian mobile number.", field: "phone" };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: "Enter a valid email address.", field: "email" };
  if (!SERVICE_OPTIONS.includes(service)) return { ok: false, error: "Please choose a service.", field: "service" };
  if (!s.modes.includes(mode)) return { ok: false, error: "Please choose how you want to consult.", field: "mode" };
  if (!isDate(date) || !isTime(time)) return { ok: false, error: "Please pick a date and time.", field: "time" };

  const taken = await store.claimed();
  if (!opts.admin && !timesForDate(date, s, taken).includes(time)) {
    return { ok: false, error: "That time is no longer available. Please pick another.", field: "time" };
  }

  const id = newId();
  if (!(await store.claim(`${date}T${time}`, id))) {
    return { ok: false, error: "That time was just booked by someone else. Please pick another.", field: "time" };
  }

  const now = new Date().toISOString();
  const booking: Booking = {
    id,
    token: randomBytes(12).toString("hex"),
    roomKey: randomBytes(8).toString("hex"),
    name,
    phone: `+91${phone}`,
    email,
    service,
    mode,
    date,
    time,
    startsAt: toStartsAt(date, time),
    dob: clip(input.dob, 20),
    tob: clip(input.tob, 20),
    pob: clip(input.pob, 100),
    notes: clip(input.notes, 600),
    language: LANGUAGES.includes(String(input.language)) ? String(input.language) : "Hindi & English",
    forWhom: FOR_WHOM.includes(String(input.forWhom)) ? String(input.forWhom) : "Myself",
    firstTime: input.firstTime !== false,
    reminder: input.reminder !== false,
    status: opts.admin ? "Confirmed" : s.autoConfirm ? "Confirmed" : "Pending",
    adminNotes: "",
    meetingLink: s.meetingLink,
    source: clip(input.source, 60),
    page: clip(input.page, 100),
    attribution: Object.fromEntries(
      Object.entries((input.attribution as Record<string, unknown>) || {}).slice(0, 10).map(([k, v]) => [clip(k, 30), clip(v, 200)])
    ),
    createdAt: now,
    updatedAt: now,
  };
  try {
    await store.put("bookings", id, booking);
  } catch (e) {
    await store.release(`${date}T${time}`);
    throw e;
  }
  return { ok: true, booking };
}

export const listBookings = async () =>
  (await store.list<Booking>("bookings")).sort((a, b) => a.startsAt.localeCompare(b.startsAt));

export const getBooking = (id: string) => store.get<Booking>("bookings", cleanTrackId(id));

/** What a client may see about their own booking. */
export function publicView(b: Booking) {
  const live = b.status === "Confirmed";
  return {
    id: b.id,
    name: b.name,
    language: b.language,
    forWhom: b.forWhom,
    service: b.service,
    mode: b.mode,
    modeLabel: MODE_LABEL[b.mode],
    date: b.date,
    time: b.time,
    startsAt: b.startsAt,
    status: b.status,
    roomKey: live ? b.roomKey : undefined,
    meetingLink: live ? b.meetingLink : undefined,
  };
}

export const formatWhen = (b: { date: string; time: string }) => {
  const d = new Date(`${b.date}T${b.time}:00+05:30`);
  const day = d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  const t = d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
  return `${day}, ${t} IST`;
};

export const roomUrl = (b: Booking) => `${SITE.url}/consultation-room?room=${b.id}&t=${b.token}`;
export const trackUrl = () => `${SITE.url}/track`;
export const manageUrl = (b: Booking) => `${SITE.url}/thank-you?type=booking&ref=${b.id}&t=${b.token}`;
