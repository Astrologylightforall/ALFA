/** Signed admin sessions (HMAC-SHA256). Uses Web Crypto so it also runs in the edge middleware. */
export const SESSION_COOKIE = "alfa_admin_session";
const WEEK = 7 * 24 * 60 * 60 * 1000;
const enc = new TextEncoder();

const isProd = process.env.NODE_ENV === "production";
export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "astrologylightforall@gmail.com").trim().toLowerCase();
export const googleConfigured = !!process.env.GOOGLE_CLIENT_ID && !!process.env.GOOGLE_CLIENT_SECRET;
export const adminConfigured = googleConfigured && (!isProd || !!process.env.SESSION_SECRET);

/** True only for the one Google account allowed into the admin panel. */
export function isAdminEmail(email: unknown, verified: unknown) {
  return typeof email === "string" && email.trim().toLowerCase() === ADMIN_EMAIL && verified === true;
}

function secret() {
  return process.env.SESSION_SECRET || "dev-only-secret";
}

function b64url(bytes: Uint8Array) {
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64url(s: string) {
  const b = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}

async function hmac(data: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(data))));
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export async function createSession(user: string) {
  const payload = b64url(enc.encode(JSON.stringify({ u: user, exp: Date.now() + WEEK })));
  return `${payload}.${await hmac(payload)}`;
}

export async function verifySession(token?: string | null): Promise<boolean> {
  if (!token || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  if (!safeEqual(sig, await hmac(payload))) return false;
  try {
    const { exp } = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

export function cookieFrom(header: string | null, name = SESSION_COOKIE) {
  const m = (header || "").split(";").map((s) => s.trim()).find((s) => s.startsWith(`${name}=`));
  return m ? decodeURIComponent(m.slice(name.length + 1)) : null;
}

export async function requireAdmin(req: Request) {
  return verifySession(cookieFrom(req.headers.get("cookie")));
}

export const sessionCookie = {
  name: SESSION_COOKIE,
  httpOnly: true,
  path: "/",
  maxAge: WEEK / 1000,
  secure: isProd,
  sameSite: "lax" as const,
};
