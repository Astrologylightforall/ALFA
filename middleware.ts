import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authed = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);

  // Admin APIs (and the blog editor API) answer 401 JSON.
  if (pathname.startsWith("/api/")) {
    return authed ? NextResponse.next() : NextResponse.json({ ok: false, success: false, error: "Unauthorized" }, { status: 401 });
  }

  if (pathname === "/admin/login") {
    return authed ? NextResponse.redirect(new URL("/admin", request.url)) : NextResponse.next();
  }
  return authed ? NextResponse.next() : NextResponse.redirect(new URL("/admin/login", request.url));
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/api/blogs/:path*"],
};
