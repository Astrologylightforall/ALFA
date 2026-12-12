import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { store } from "@/lib/store";
import { REVIEW_STATUSES, type Review } from "@/lib/reviews";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const r = await store.get<Review>("reviews", id);
  if (!r) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  const p = await req.json().catch(() => ({}));
  if (p.status !== undefined) {
    if (!(REVIEW_STATUSES as readonly string[]).includes(p.status)) return NextResponse.json({ ok: false, error: "Invalid status" }, { status: 400 });
    r.status = p.status;
  }
  if (p.text !== undefined) r.text = String(p.text).trim().slice(0, 700); // light edits (typos) before publishing
  await store.put("reviews", id, r);
  return NextResponse.json({ ok: true, review: r });
}

export async function DELETE(req: Request, { params }: Ctx) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  await store.del("reviews", (await params).id);
  return NextResponse.json({ ok: true });
}
