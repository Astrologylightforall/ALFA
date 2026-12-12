import { NextResponse } from "next/server";
import { createSession, cookieFrom, googleConfigured, isAdminEmail, sessionCookie } from "@/lib/auth";
import { clientIp, limited } from "@/lib/ratelimit";

export const runtime = "nodejs";

/** Step 2: Google sends the visitor back here with a one-time code. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = url.origin;
  const fail = (code: string) => {
    const r = NextResponse.redirect(`${origin}/admin/login?error=${code}`);
    r.cookies.delete({ name: "alfa_oauth_state", path: "/api/auth" });
    return r;
  };

  if (!googleConfigured) return fail("not_configured");
  if (limited(`gauth:${clientIp(req)}`, 10)) return fail("rate_limited");

  const state = url.searchParams.get("state");
  const code = url.searchParams.get("code");
  const saved = cookieFrom(req.headers.get("cookie"), "alfa_oauth_state");
  if (url.searchParams.get("error") || !code || !state || !saved || state !== saved) return fail("cancelled");

  let email: unknown, verified: unknown, aud: unknown;
  try {
    // The ID token comes straight from Google over TLS in exchange for our secret, so it can be trusted without re-verifying its signature.
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: `${origin}/api/auth/google/callback`,
        grant_type: "authorization_code",
      }),
    });
    if (!tokenRes.ok) return fail("google_failed");
    const { id_token } = await tokenRes.json();
    const claims = JSON.parse(Buffer.from(String(id_token).split(".")[1], "base64url").toString("utf8"));
    ({ email, email_verified: verified, aud } = claims);
  } catch {
    return fail("google_failed");
  }

  if (aud !== process.env.GOOGLE_CLIENT_ID || !isAdminEmail(email, verified)) return fail("not_allowed");

  const res = NextResponse.redirect(`${origin}/admin`);
  res.cookies.set({ ...sessionCookie, value: await createSession(String(email).toLowerCase()) });
  res.cookies.delete({ name: "alfa_oauth_state", path: "/api/auth" });
  return res;
}
