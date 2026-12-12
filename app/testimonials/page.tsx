import { pageMeta } from "@/lib/seo";
import type { Metadata } from 'next';
import Testimonials from '@/components/sections/Testimonials';
import { TESTIMONIALS, MIN_TESTIMONIALS } from '@/data/testimonials';
import { SITE } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: "Client Reviews | Astrologer Manjul Malhotra, Delhi",
  description: "Read what consultation clients say about astrologer Manjul Malhotra at ALFA in Subhash Nagar, Delhi, and book your free initial horoscope analysis.",
  path: "/testimonials",
  // Thin until real reviews exist: keep it out of search results until then.
  noindex: TESTIMONIALS.length < MIN_TESTIMONIALS,
});

export default function TestimonialsPage() {
  const hasAny = TESTIMONIALS.length >= MIN_TESTIMONIALS;
  return (
    <>
      <section className="border-b border-border-accent bg-primary-bg py-14 md:py-20">
        <div className="wrap"><p className="eyebrow">Reviews</p><h1 className="mt-3 font-display text-4xl font-semibold text-white md:text-5xl">Client reviews</h1></div>
      </section>
      {hasAny ? <Testimonials /> : (
        <section className="section bg-secondary-bg"><div className="wrap">
          <p className="lead max-w-xl">Client reviews will appear here.{SITE.googleReviewsUrl && <> You can also <a className="underline text-gold-primary" href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer">read our Google reviews</a>.</>}</p>
        </div></section>
      )}
    </>
  );
}
