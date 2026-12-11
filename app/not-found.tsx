import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center px-4 py-24 text-center">
      <div className="space-y-5">
        <h1 className="font-display text-5xl font-bold text-white">Page not found</h1>
        <p className="text-cream/70">The page you are looking for does not exist or has moved.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="inline-flex items-center min-h-[48px] px-8 rounded-full bg-gradient-gold text-primary-bg font-bold">Back to home</Link>
          <Link href="/services" className="inline-flex items-center min-h-[48px] px-8 rounded-full border border-gold-primary/50 text-gold-primary font-bold">Our services</Link>
        </div>
      </div>
    </section>
  );
}
