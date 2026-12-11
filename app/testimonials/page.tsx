import type { Metadata } from 'next';
import Testimonials from '@/components/sections/Testimonials';
import { TESTIMONIALS, MIN_TESTIMONIALS } from '@/data/testimonials';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Client Reviews', description: 'Reviews from ALFA consultation clients.' };

export default function TestimonialsPage() {
  const hasAny = TESTIMONIALS.length >= MIN_TESTIMONIALS;
  return (
    <>
      <section className="px-4 py-16 text-center bg-primary-bg mt-[-6rem] pt-32">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white">Client Reviews</h1>
      </section>
      {hasAny ? (
        <Testimonials />
      ) : (
        <section className="px-4 py-16 text-center bg-secondary-bg border-t border-border-accent">
          <p className="text-cream/80 max-w-xl mx-auto">
            Client reviews will appear here.
            {SITE.googleReviewsUrl && (
              <> You can also <a className="underline text-gold-primary" href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer">read our Google reviews</a>.</>
            )}
          </p>
        </section>
      )}
    </>
  );
}
