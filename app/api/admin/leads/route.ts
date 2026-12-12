import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { store } from "@/lib/store";
import type { Lead } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await requireAdmin(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const leads = (await store.list<Lead>("leads")).sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
  return NextResponse.json({ ok: true, leads });
}
