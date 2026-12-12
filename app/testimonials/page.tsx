import type { Metadata } from "next";
import Link from "next/link";
import { Star, ExternalLink } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import ReviewForm from "@/components/reviews/ReviewForm";
import { Breadcrumbs } from "@/components/seo/JsonLd";
import { publishedReviews } from "@/lib/review-store";
import { TESTIMONIALS } from "@/data/testimonials";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Client Reviews | Astrologer Manjul Malhotra, Delhi",
  description: "Read genuine client reviews of astrologer Manjul Malhotra in Subhash Nagar, Delhi, share your own experience, or book your free initial horoscope analysis.",
  path: "/testimonials",
});

const Stars = ({ n }: { n: number }) => (
  <span className="flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={15} className={i <= n ? "fill-gold-primary text-gold-primary" : "text-border-accent"} />)}
  </span>
);

export default async function TestimonialsPage() {
  const live = await publishedReviews();
  const reviews = [
    ...live.map((r) => ({ key: r.id, name: r.name, city: r.city, service: r.service, text: r.text, rating: r.rating, url: undefined as string | undefined, when: r.createdAt })),
    ...TESTIMONIALS.map((t, i) => ({ key: `s${i}`, name: t.name, city: t.city || "", service: t.service, text: t.text, rating: 0, url: t.reviewUrl, when: "" })),
  ];
  const rated = reviews.filter((r) => r.rating > 0);
  const avg = rated.length >= 3 ? rated.reduce((s, r) => s + r.rating, 0) / rated.length : null;

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Reviews", path: "/testimonials" }]} />
      <PageHero eyebrow="Reviews" title="What clients say">
        Honest feedback from people who have consulted Manjul ji. Every review is checked and published as it was written.
      </PageHero>

      <section className="section bg-secondary-bg border-b border-border-accent">
        <div className="wrap">
          {reviews.length > 0 ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                {avg !== null ? (
                  <p className="flex items-center gap-3 text-cream/90"><span className="font-display text-4xl font-semibold text-white">{avg.toFixed(1)}</span><Stars n={Math.round(avg)} /><span className="text-sm text-muted-text">from {rated.length} website reviews</span></p>
                ) : <p className="text-sm text-muted-text">{reviews.length} {reviews.length === 1 ? "review" : "reviews"}</p>}
                {SITE.googleReviewsUrl && <a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-primary underline underline-offset-4">Read our Google reviews <ExternalLink size={14} /></a>}
              </div>
              <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {reviews.map((r) => (
                  <li key={r.key}>
                    <figure className="card card-hover flex h-full flex-col p-6">
                      {r.rating > 0 && <Stars n={r.rating} />}
                      <blockquote className="mt-3 flex-1 whitespace-pre-line text-[15px] leading-relaxed text-cream/90">&ldquo;{r.text}&rdquo;</blockquote>
                      <figcaption className="mt-4 border-t border-border-accent pt-3 text-xs text-muted-text">
                        <span className="font-semibold text-gold-primary">{r.name}</span>{r.city ? `, ${r.city}` : ""} · {r.service}
                        {r.when && <> · {new Date(r.when).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</>}
                        {r.url && <> · <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">Google</a></>}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="card mx-auto max-w-2xl p-8 text-center">
              <Star className="mx-auto text-gold-primary" size={30} />
              <h2 className="mt-4 font-display text-2xl font-semibold text-white">Reviews will be shown here</h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">We only publish real feedback from real clients, so this page grows one review at a time. If you have consulted Manjul ji, you can be the first to share your experience below.</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/book" className="btn btn-gold">Book a consultation</Link>
                {SITE.googleReviewsUrl && <a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">Google reviews</a>}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-primary-bg" id="write-review">
        <div className="wrap grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Share your experience</p>
            <h2 className="h2 mt-3">Write a review</h2>
            <p className="lead mt-3">Your review helps others decide. It is checked before it appears, and your phone or email is never published.</p>
          </div>
          <div className="lg:col-span-8"><ReviewForm /></div>
        </div>
      </section>
    </>
  );
}
