import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import { SITE } from '@/lib/site';
import { SERVICES_DATA } from '@/lib/data';
import { TESTIMONIALS, MIN_TESTIMONIALS } from '@/data/testimonials';
import { LANDING_PAGES } from '@/lib/landing-pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date();

  const staticRoutes = ['', '/about', '/services', '/blog', '/contact', '/book', '/free-analysis', '/site-map', '/privacy', '/terms'];
  let blogSlugs: string[] = [];
  try {
    blogSlugs = fs.readdirSync(path.join(process.cwd(), 'content/blog')).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''));
  } catch {}

  if (TESTIMONIALS.length >= MIN_TESTIMONIALS) staticRoutes.push('/testimonials');
  const entries = [
    ...staticRoutes.map((r) => ({ url: `${base}${r}`, priority: r === '' ? 1 : 0.7 })),
    ...SERVICES_DATA.map((s) => ({ url: `${base}${s.href}`, priority: 0.8 })),
    ...LANDING_PAGES.map((l) => ({ url: `${base}/lp/${l.slug}`, priority: 0.9 })),
    ...blogSlugs.map((s) => ({ url: `${base}/blog/${s}`, priority: 0.5 })),
  ];
  // /thank-you and /admin are intentionally excluded.
  return entries.map((e) => ({ ...e, lastModified: now, changeFrequency: 'weekly' as const }));
}
