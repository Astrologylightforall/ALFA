import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { store } from "@/lib/store";
import { LEAD_STATUSES, type Lead } from "@/lib/leads";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const lead = await store.get<Lead>("leads", id);
  if (!lead) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  const p = await req.json().catch(() => ({}));
  if (p.status !== undefined) {
    if (!LEAD_STATUSES.includes(p.status)) return NextResponse.json({ ok: false, error: "Invalid status" }, { status: 400 });
    lead.status = p.status;
  }
  if (p.adminNotes !== undefined) lead.adminNotes = String(p.adminNotes).slice(0, 1000);
  await store.put("leads", id, lead);
  return NextResponse.json({ ok: true, lead });
}

export async function DELETE(req: Request, { params }: Ctx) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  await store.del("leads", (await params).id);
  return NextResponse.json({ ok: true });
}
