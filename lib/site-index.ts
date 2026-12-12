import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { SERVICES_DATA } from "@/lib/data";
import { LANDING_PAGES } from "@/lib/landing-pages";

export interface IndexLink { title: string; href: string; description?: string }

export function getBlogPosts(): IndexLink[] {
  const dir = path.join(process.cwd(), "content/blog");
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => {
        const { data } = matter(fs.readFileSync(path.join(dir, f), "utf-8"));
        return { title: String(data.title || f), href: `/blog/${f.replace(/\.md$/, "")}`, description: data.excerpt ? String(data.excerpt) : undefined, date: data.date } as IndexLink & { date?: string };
      })
      .sort((a, b) => new Date((b as { date?: string }).date || 0).getTime() - new Date((a as { date?: string }).date || 0).getTime());
  } catch {
    return [];
  }
}

export const MAIN_PAGES: IndexLink[] = [
  { title: "Home", href: "/", description: "Free initial horoscope analysis with Vedic astrologer Manjul Malhotra." },
  { title: "About Manjul Malhotra", href: "/about", description: "Background and approach." },
  { title: "Services", href: "/services", description: "All consultation types." },
  { title: "Book online consultation", href: "/book", description: "Choose a date and time for a video, phone, WhatsApp or office consultation." },
  { title: "Free horoscope analysis", href: "/free-analysis", description: "Request a free initial analysis." },
  { title: "Client reviews", href: "/testimonials" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact", description: "Address, phone, WhatsApp, hours." },
];

export const LEGAL_PAGES: IndexLink[] = [
  { title: "Privacy Policy", href: "/privacy" },
  { title: "Terms of Service", href: "/terms" },
];

export const serviceLinks = (): IndexLink[] => SERVICES_DATA.map((s) => ({ title: s.title, href: s.href, description: s.description }));
export const landingLinks = (): IndexLink[] => LANDING_PAGES.map((l) => ({ title: l.h1, href: `/lp/${l.slug}`, description: l.description }));
