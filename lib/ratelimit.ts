import "server-only";

const buckets = new Map<string, number[]>();

/** Simple in-memory limiter (per server instance). Returns true when the caller is over the limit. */
export function limited(key: string, max: number, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 5000) buckets.clear();
  return recent.length > max;
}

export const clientIp = (req: Request) => (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
