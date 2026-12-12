import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { googleConfigured } from "@/lib/auth";

export const runtime = "nodejs";

/** Step 1: send the visitor to Google's sign-in screen. */
export async function GET(req: Request) {
  const origin = new URL(req.url).origin;
  if (!googleConfigured) return NextResponse.redirect(`${origin}/admin/login?error=not_configured`);

  const state = randomBytes(24).toString("hex");
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", process.env.GOOGLE_CLIENT_ID!);
  url.searchParams.set("redirect_uri", `${origin}/api/auth/google/callback`);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid email");
  url.searchParams.set("state", state);
  url.searchParams.set("prompt", "select_account");

  const res = NextResponse.redirect(url);
  res.cookies.set({ name: "alfa_oauth_state", value: state, httpOnly: true, path: "/api/auth", maxAge: 600, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  return res;
}
