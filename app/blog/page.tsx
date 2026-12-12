import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/sections/PageHero';

export const metadata: Metadata = pageMeta({
  title: "Vedic Astrology Blog | Transits, Vastu, Kundali | ALFA",
  description: "Articles by Vedic astrologer Manjul Malhotra on planetary transits, Vastu tips, kundali basics and practical astrology guidance for everyday decisions.",
  path: "/blog",
});

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function BlogListingPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const currentCategory = (params.category as string) || 'All';

  const blogsDirectory = path.join(process.cwd(), 'content/blog');
  let files: string[] = [];
  try {
    files = fs.readdirSync(blogsDirectory);
  } catch(e) {
    // If no blog dir exists
  }

  const posts = files.map((filename) => {
    const fileContent = fs.readFileSync(path.join(blogsDirectory, filename), 'utf-8');
    const { data } = matter(fileContent);
    const slug = filename.replace('.md', '');
    
    return {
      slug,
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
      category: data.category || 'Astrology',
    };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const categories = ['All', ...Array.from(new Set(posts.map(p => p.category)))];
  
  const filteredPosts = currentCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === currentCategory);

  const featuredPost = filteredPosts.length > 0 ? filteredPosts[0] : null;
  const standardPosts = filteredPosts.length > 1 ? filteredPosts.slice(1) : [];

  return (
    <>
      <PageHero eyebrow="Blog" title="Vedic wisdom blog">Notes on transits, nakshatras and practical guidance.</PageHero>
      <section className="section bg-secondary-bg">
        <div className="wrap space-y-10">
          <div className="flex flex-wrap gap-2" role="list">
            {categories.map((cat) => (
              <Link
                role="listitem"
                href={`/blog${cat === 'All' ? '' : `?category=${encodeURIComponent(cat)}`}`}
                key={cat}
                className={`rounded-md border px-4 py-2 text-sm font-medium ${cat === currentCategory ? "border-gold-primary bg-gold-primary text-primary-bg" : "border-border-accent text-cream/80 hover:border-gold-primary/60"}`}
              >
                {cat}
              </Link>
            ))}
          </div>

          {featuredPost && (
            <article className="card relative p-7 md:p-10 transition-colors hover:border-gold-primary/60">
              <p className="eyebrow">{featuredPost.category} · <span className="text-muted-text normal-case tracking-normal">{featuredPost.date}</span></p>
              <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold leading-tight text-white md:text-4xl">
                <Link href={`/blog/${featuredPost.slug}`} className="before:absolute before:inset-0">{featuredPost.title}</Link>
              </h2>
              <p className="mt-4 max-w-3xl text-cream/75">{featuredPost.excerpt}</p>
              <span className="mt-5 inline-block text-sm font-semibold text-gold-primary">Read article</span>
            </article>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {standardPosts.map((post) => (
              <article key={post.slug} className="card relative flex flex-col p-6 transition-colors hover:border-gold-primary/60">
                <p className="eyebrow">{post.category} · <span className="text-muted-text normal-case tracking-normal">{post.date}</span></p>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-white">
                  <Link href={`/blog/${post.slug}`} className="before:absolute before:inset-0">{post.title}</Link>
                </h3>
                <p className="mt-3 flex-1 text-sm text-cream/70">{post.excerpt}</p>
                <span className="mt-5 text-sm font-semibold text-gold-primary">Read article</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
