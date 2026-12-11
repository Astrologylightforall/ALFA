import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export function generateStaticParams() {
  const blogsDirectory = path.join(process.cwd(), 'content/blog');
  let files: string[] = [];
  try {
    files = fs.readdirSync(blogsDirectory);
  } catch(e) {}

  return files.map((filename) => ({
    slug: filename.replace('.md', '')
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blogsDirectory = path.join(process.cwd(), 'content/blog');
  const filePath = path.join(blogsDirectory, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return { title: 'Not Found' };
  }

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data } = matter(fileContent);

  return {
    title: `${data.title} | ALFA Blog`,
    description: data.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blogsDirectory = path.join(process.cwd(), 'content/blog');
  const filePath = path.join(blogsDirectory, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContent);

  return (
    <article className="section bg-secondary-bg">
      <div className="wrap max-w-3xl">
        <p className="eyebrow">{data.category || 'Astrology'} · <span className="text-muted-text normal-case tracking-normal">{data.date}</span></p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-white md:text-5xl">{data.title}</h1>
        {data.author && <p className="mt-3 text-sm text-muted-text">By {data.author}</p>}
        <div className="post mt-10 border-t border-border-accent pt-10">
          <MDXRemote source={content} />
        </div>
      </div>
    </article>
  );
}
