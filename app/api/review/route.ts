import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { store, storageDurable } from "@/lib/store";
import { clientIp, limited } from "@/lib/ratelimit";
import { adminEmail, emailConfigured, esc, sendMail, wrapEmail } from "@/lib/notify";
import { SITE } from "@/lib/site";
import { SERVICE_OPTIONS } from "@/lib/booking";
import type { Review } from "@/lib/reviews";

export const runtime = "nodejs";
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

/** Public: submit a review. It stays hidden until an admin publishes it. */
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  if (b.website) return NextResponse.json({ ok: true }); // honeypot

  const name = clip(b.name, 60), text = clip(b.text, 700), rating = Number(b.rating);
  const service = SERVICE_OPTIONS.includes(clip(b.service, 80)) ? clip(b.service, 80) : "Other / not sure yet";
  if (name.length < 2) return NextResponse.json({ ok: false, field: "name", error: "Please enter your name." }, { status: 400 });
  if (!(rating >= 1 && rating <= 5)) return NextResponse.json({ ok: false, field: "rating", error: "Please choose a star rating." }, { status: 400 });
  if (text.length < 20) return NextResponse.json({ ok: false, field: "text", error: "Please write at least a couple of sentences (20 characters)." }, { status: 400 });
  if (/https?:\/\/|www\./i.test(text)) return NextResponse.json({ ok: false, field: "text", error: "Please do not include links in your review." }, { status: 400 });
  if (b.consent !== true) return NextResponse.json({ ok: false, field: "consent", error: "Please allow us to publish your review." }, { status: 400 });

  // Only accepted reviews count toward the limit, so honest typos never lock anyone out.
  if (limited(`review:${clientIp(req)}`, 3, 60 * 60 * 1000)) return NextResponse.json({ ok: false, error: "Too many submissions. Please try again later." }, { status: 429 });

  const review: Review = {
    id: `R-${randomBytes(4).toString("hex").toUpperCase()}`,
    name, city: clip(b.city, 60), service, rating: Math.round(rating), text,
    contact: clip(b.contact, 120), status: "Pending", source: "website", createdAt: new Date().toISOString(),
  };
  try {
    await store.put("reviews", review.id, review);
  } catch {
    return NextResponse.json({ ok: false, error: "We could not save your review. Please try again." }, { status: 500 });
  }
  if (!storageDurable) console.warn("Review saved to temporary storage; connect Redis.");
  if (emailConfigured) {
    await sendMail({
      to: adminEmail(),
      subject: `[ALFA review] ${review.rating} stars from ${review.name}`,
      html: wrapEmail("New review awaiting approval", `<p><b>${esc(review.name)}</b>${review.city ? `, ${esc(review.city)}` : ""} · ${review.rating}/5 · ${esc(review.service)}</p><p>${esc(review.text)}</p><p><a href="${SITE.url}/admin/reviews">Review and publish</a></p>`),
    });
  }
  return NextResponse.json({ ok: true });
}
