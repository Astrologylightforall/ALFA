import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { store, storageMode, storageDurable, redisUrlOnly, SCHEMA_VERSION } from "@/lib/store";
import { emailConfigured, mailProvider } from "@/lib/notify";
import { DEFAULT_SETTINGS } from "@/lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const deny = () => NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

/** Status, or a full JSON backup with ?download=1. */
export async function GET(req: Request) {
  if (!(await requireAdmin(req))) return deny();
  try {
    if (new URL(req.url).searchParams.get("download")) {
      const data = await store.dump();
      return new NextResponse(JSON.stringify({ exportedAt: new Date().toISOString(), schema: SCHEMA_VERSION, data }, null, 2), {
        headers: { "Content-Type": "application/json", "Content-Disposition": `attachment; filename="alfa-backup-${new Date().toISOString().slice(0, 10)}.json"` },
      });
    }
    const [latencyMs, counts, meta] = await Promise.all([store.ping(), store.counts(), store.get<{ schema: number; initialisedAt: string }>("meta", "schema")]);
    return NextResponse.json({ ok: true, mode: storageMode, durable: storageDurable, latencyMs, counts, schema: meta?.schema ?? null, initialisedAt: meta?.initialisedAt ?? null, currentSchema: SCHEMA_VERSION, redisUrlOnly, email: emailConfigured, mailProvider });
  } catch (e) {
    return NextResponse.json({ ok: false, error: `Database connection failed: ${e instanceof Error ? e.message : "unknown"}` }, { status: 502 });
  }
}

/** One-click setup: writes the schema marker and default booking settings if they are missing. Never overwrites existing data. */
export async function POST(req: Request) {
  if (!(await requireAdmin(req))) return deny();
  try {
    await store.ping();
    if (!(await store.get("settings", "main"))) await store.put("settings", "main", DEFAULT_SETTINGS);
    const meta = await store.get<{ initialisedAt: string }>("meta", "schema");
    await store.put("meta", "schema", { schema: SCHEMA_VERSION, initialisedAt: meta?.initialisedAt || new Date().toISOString() });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: `Database setup failed: ${e instanceof Error ? e.message : "unknown"}` }, { status: 502 });
  }
}
