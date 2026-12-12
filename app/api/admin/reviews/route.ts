import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { requireAdmin } from "@/lib/auth";
import { store } from "@/lib/store";
import { listReviews } from "@/lib/review-store";
import type { Review } from "@/lib/reviews";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export async function GET(req: Request) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ ok: true, reviews: await listReviews() });
}

/** Admin adds a review the client gave in person or on WhatsApp (with their permission). Published immediately. */
export async function POST(req: Request) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const rating = Number(b.rating), text = clip(b.text, 700), name = clip(b.name, 60);
  if (name.length < 2 || text.length < 10 || !(rating >= 1 && rating <= 5)) return NextResponse.json({ ok: false, error: "Name, rating (1-5) and review text are required." }, { status: 400 });
  const r: Review = { id: `R-${randomBytes(4).toString("hex").toUpperCase()}`, name, city: clip(b.city, 60), service: clip(b.service, 80) || "Other / not sure yet", rating: Math.round(rating), text, contact: "", status: "Published", source: "admin", createdAt: new Date().toISOString() };
  await store.put("reviews", r.id, r);
  return NextResponse.json({ ok: true, review: r });
}
