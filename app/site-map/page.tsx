import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { MAIN_PAGES, LEGAL_PAGES, serviceLinks, landingLinks, getBlogPosts, type IndexLink } from "@/lib/site-index";

export const metadata: Metadata = pageMeta({
  title: "Sitemap | All Pages | ALFA Astrology",
  description: "Browse every page on the Astrology Light For All (ALFA) website: services, landing pages, blog articles, contact details and legal pages in one place.",
  path: "/site-map",
});

function Group({ title, links }: { title: string; links: IndexLink[] }) {
  if (links.length === 0) return null;
  return (
    <section>
      <h2 className="font-display text-2xl font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-3 border-t border-border-accent pt-4">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-cream hover:text-gold-light underline-offset-4 hover:underline">{l.title}</Link>
            {l.description && <p className="text-sm text-muted-text">{l.description}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function SitemapPage() {
  return (
    <>
      <PageHero eyebrow="Sitemap" title="All pages" />
      <section className="section bg-secondary-bg">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <Group title="Main pages" links={MAIN_PAGES} />
          <Group title="Services" links={serviceLinks()} />
          <Group title="Consultation pages" links={landingLinks()} />
          <Group title="Blog" links={getBlogPosts()} />
          <Group title="Legal" links={LEGAL_PAGES} />
        </div>
        <p className="wrap mt-12 text-sm text-muted-text">
          Machine-readable versions: <a className="underline" href="/sitemap.xml">sitemap.xml</a>, <a className="underline" href="/llms.txt">llms.txt</a>.
        </p>
      </section>
    </>
  );
}
