import { NextResponse } from "next/server";
import { checkCredentials, createSession, sessionCookie } from "@/lib/auth";
import { clientIp, limited } from "@/lib/ratelimit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (limited(`login:${clientIp(request)}`, 8)) {
    return NextResponse.json({ success: false, message: "Too many attempts. Try again in a few minutes." }, { status: 429 });
  }
  try {
    const { username, password } = await request.json();
    const r = checkCredentials(String(username ?? ""), String(password ?? ""));
    if (r === "unconfigured") {
      return NextResponse.json({ success: false, message: "Admin password is not set on the server. Add ADMIN_PASS (and SESSION_SECRET) in the hosting environment settings, then redeploy." }, { status: 503 });
    }
    if (r !== "ok") return NextResponse.json({ success: false, message: "Invalid credentials. Access denied." }, { status: 401 });

    const res = NextResponse.json({ success: true });
    res.cookies.set({ ...sessionCookie, value: await createSession(String(username)) });
    return res;
  } catch {
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}
