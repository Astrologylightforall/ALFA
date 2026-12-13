import "server-only";
import fs from "fs";
import path from "path";

/**
 * Tiny persistence layer. Collections are maps of id -> JSON document.
 *  - Production: Upstash Redis over its REST API (works with the Vercel "Upstash Redis" / KV integration).
 *    Env: UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (or KV_REST_API_URL + KV_REST_API_TOKEN).
 *  - No Redis configured: JSON files in ./.data (local development). On Vercel the disk is temporary, so this
 *    is reported as "not durable" and the admin dashboard warns about it.
 */
// The Vercel integration can prefix the variable names (for example STORAGE_KV_REST_API_URL), so look for any matching pair.
function findEnv(suffixes: string[]) {
  for (const k of Object.keys(process.env)) if (suffixes.some((s) => k === s || k.endsWith(`_${s}`)) && process.env[k]) return process.env[k];
  return undefined;
}
const URL_ = process.env.UPSTASH_REDIS_REST_URL || findEnv(["KV_REST_API_URL", "UPSTASH_REDIS_REST_URL"]);
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || findEnv(["KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_TOKEN"]);
/** Only a TCP Redis URL was provided (REDIS_URL): it cannot be used from serverless functions here. */
export const redisUrlOnly = !(URL_ && TOKEN) && !!process.env.REDIS_URL;

export const storageMode: "redis" | "file" = URL_ && TOKEN ? "redis" : "file";
export const storageDurable = storageMode === "redis" || !process.env.VERCEL;

const PREFIX = "alfa:";

async function redis(args: (string | number)[]): Promise<unknown> {
  const r = await fetch(URL_!, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  const j = (await r.json()) as { result?: unknown; error?: string };
  if (!r.ok || j.error) throw new Error(j.error || `redis ${r.status}`);
  return j.result;
}

/* ---------- file fallback ---------- */
const DIR = process.env.VERCEL ? "/tmp/alfa-data" : path.join(process.cwd(), ".data");
let chain: Promise<unknown> = Promise.resolve();
function locked<T>(fn: () => T | Promise<T>): Promise<T> {
  const next = chain.then(fn, fn);
  chain = next.catch(() => undefined);
  return next;
}
function readFile(col: string): Record<string, string> {
  try {
    return JSON.parse(fs.readFileSync(path.join(DIR, `${col}.json`), "utf8"));
  } catch {
    return {};
  }
}
function writeFile(col: string, data: Record<string, string>) {
  fs.mkdirSync(DIR, { recursive: true });
  const f = path.join(DIR, `${col}.json`);
  fs.writeFileSync(`${f}.tmp`, JSON.stringify(data));
  fs.renameSync(`${f}.tmp`, f);
}

/** Every collection the site uses. Redis hashes are created on first write; this list drives status, backup and setup. */
export const COLLECTIONS = ["bookings", "leads", "reviews", "settings", "slots", "meta"] as const;
export const SCHEMA_VERSION = 1;

export const store = {
  async list<T>(col: string): Promise<T[]> {
    let raw: string[];
    if (storageMode === "redis") {
      const flat = (await redis(["HGETALL", PREFIX + col])) as string[] | null;
      raw = [];
      for (let i = 1; i < (flat?.length || 0); i += 2) raw.push(flat![i]);
    } else {
      raw = Object.values(readFile(col));
    }
    return raw.map((s) => JSON.parse(s) as T);
  },

  async get<T>(col: string, id: string): Promise<T | null> {
    if (storageMode === "redis") {
      const v = (await redis(["HGET", PREFIX + col, id])) as string | null;
      return v ? (JSON.parse(v) as T) : null;
    }
    const v = readFile(col)[id];
    return v ? (JSON.parse(v) as T) : null;
  },

  async put(col: string, id: string, doc: unknown): Promise<void> {
    const s = JSON.stringify(doc);
    if (storageMode === "redis") {
      await redis(["HSET", PREFIX + col, id, s]);
      return;
    }
    await locked(() => {
      const d = readFile(col);
      d[id] = s;
      writeFile(col, d);
    });
  },

  async del(col: string, id: string): Promise<void> {
    if (storageMode === "redis") {
      await redis(["HDEL", PREFIX + col, id]);
      return;
    }
    await locked(() => {
      const d = readFile(col);
      delete d[id];
      writeFile(col, d);
    });
  },

  /** Atomic "first one wins" lock used to stop two people booking the same slot. */
  async claim(key: string, owner: string): Promise<boolean> {
    if (storageMode === "redis") return Number(await redis(["HSETNX", PREFIX + "slots", key, owner])) === 1;
    return locked(() => {
      const d = readFile("slots");
      if (d[key]) return false;
      d[key] = owner;
      writeFile("slots", d);
      return true;
    });
  },

  async release(key: string): Promise<void> {
    await store.del("slots", key);
  },

  async claimed(): Promise<Set<string>> {
    if (storageMode === "redis") {
      const flat = (await redis(["HGETALL", PREFIX + "slots"])) as string[] | null;
      const s = new Set<string>();
      for (let i = 0; i < (flat?.length || 0); i += 2) s.add(flat![i]);
      return s;
    }
    return new Set(Object.keys(readFile("slots")));
  },

  /** Round-trip test: write, read and delete a probe value. Returns milliseconds or throws. */
  async ping(): Promise<number> {
    const t = Date.now();
    await store.put("meta", "_ping", { t });
    const back = await store.get<{ t: number }>("meta", "_ping");
    if (!back || back.t !== t) throw new Error("read-back mismatch");
    await store.del("meta", "_ping");
    return Date.now() - t;
  },

  async counts(): Promise<Record<string, number>> {
    const out: Record<string, number> = {};
    for (const c of COLLECTIONS) {
      if (storageMode === "redis") out[c] = Number(await redis(["HLEN", PREFIX + c]));
      else out[c] = Object.keys(readFile(c)).length;
    }
    return out;
  },

  /** Full copy of every collection (for backups). */
  async dump(): Promise<Record<string, Record<string, unknown>>> {
    const out: Record<string, Record<string, unknown>> = {};
    for (const c of COLLECTIONS) {
      const raw: Record<string, string> = {};
      if (storageMode === "redis") {
        const flat = ((await redis(["HGETALL", PREFIX + c])) as string[] | null) || [];
        for (let i = 0; i + 1 < flat.length; i += 2) raw[flat[i]] = flat[i + 1];
      } else Object.assign(raw, readFile(c));
      out[c] = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, JSON.parse(v)]));
    }
    return out;
  },
};
