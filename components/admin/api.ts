"use client";

/** fetch wrapper for the admin API: sends JSON and bounces to the login page on 401. */
export async function api<T = Record<string, unknown>>(url: string, init: RequestInit = {}): Promise<T & { ok?: boolean; error?: string }> {
  const r = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...(init.headers || {}) }, cache: "no-store" });
  if (r.status === 401) {
    window.location.href = "/admin/login";
    throw new Error("unauthorized");
  }
  return r.json();
}

export const fmtWhen = (date: string, time: string) =>
  new Date(`${date}T${time}:00+05:30`).toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });

export const STATUS_STYLE: Record<string, string> = {
  Pending: "bg-amber-500/15 text-amber-300",
  Confirmed: "bg-emerald-500/15 text-emerald-300",
  Completed: "bg-sky-500/15 text-sky-300",
  Cancelled: "bg-red-500/15 text-red-300",
  "No-show": "bg-zinc-500/20 text-zinc-300",
  New: "bg-amber-500/15 text-amber-300",
  Contacted: "bg-sky-500/15 text-sky-300",
  Booked: "bg-emerald-500/15 text-emerald-300",
  Closed: "bg-zinc-500/20 text-zinc-300",
};
